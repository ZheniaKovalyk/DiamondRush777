import { useState, useCallback, useEffect } from 'react';
import { GameState, Position } from '../types/game';
import {
  initializeGrid,
  isAdjacent,
  swapTiles,
  findAllMatches,
  markMatches,
  applyGravity,
  checkPossibleMoves,
  calculateScore,
} from '../utils/gameLogic';

const INITIAL_MOVES = 30;

export const useGameState = () => {
  const [gameState, setGameState] = useState<GameState>({
    grid: initializeGrid(),
    score: 0,
    combo: 0,
    selectedTile: null,
    isProcessing: false,
    gameOver: false,
    movesLeft: INITIAL_MOVES,
  });

  const [showCombo, setShowCombo] = useState(false);

  const processMatches = useCallback(async (grid: typeof gameState.grid, currentCombo: number = 0): Promise<{ grid: typeof gameState.grid; score: number; combo: number }> => {
    const matches = findAllMatches(grid);
    
    if (matches.length === 0) {
      return { grid, score: 0, combo: currentCombo };
    }

    const newCombo = currentCombo + 1;
    const scoreGained = calculateScore(matches.length, newCombo);

    // Mark matches
    let newGrid = markMatches(grid, matches);
    
    // Wait for match animation
    await new Promise(resolve => setTimeout(resolve, 400));
    
    // Apply gravity
    newGrid = applyGravity(newGrid);
    
    // Wait for fall animation
    await new Promise(resolve => setTimeout(resolve, 400));
    
    // Clear falling flags
    newGrid = newGrid.map(row => 
      row.map(tile => ({ ...tile, isFalling: false }))
    );
    
    // Check for new matches (cascade)
    const cascadeResult = await processMatches(newGrid, newCombo);
    
    return {
      grid: cascadeResult.grid,
      score: scoreGained + cascadeResult.score,
      combo: cascadeResult.combo,
    };
  }, []);

  const handleTileClick = useCallback(async (row: number, col: number) => {
    if (gameState.isProcessing || gameState.gameOver) return;

    const clickedPos: Position = { row, col };

    // First click - select tile
    if (!gameState.selectedTile) {
      setGameState(prev => ({ ...prev, selectedTile: clickedPos }));
      return;
    }

    // Same tile clicked - deselect
    if (gameState.selectedTile.row === row && gameState.selectedTile.col === col) {
      setGameState(prev => ({ ...prev, selectedTile: null }));
      return;
    }

    // Check if adjacent
    if (!isAdjacent(gameState.selectedTile, clickedPos)) {
      setGameState(prev => ({ ...prev, selectedTile: clickedPos }));
      return;
    }

    // Attempt swap
    setGameState(prev => ({ ...prev, isProcessing: true }));

    let swappedGrid = swapTiles(gameState.grid, gameState.selectedTile, clickedPos);
    const matches = findAllMatches(swappedGrid);

    // Invalid move - swap back
    if (matches.length === 0) {
      await new Promise(resolve => setTimeout(resolve, 200));
      setGameState(prev => ({
        ...prev,
        selectedTile: null,
        isProcessing: false,
      }));
      return;
    }

    // Valid move - process matches
    const result = await processMatches(swappedGrid, 0);
    
    if (result.combo > 1) {
      setShowCombo(true);
      setTimeout(() => setShowCombo(false), 2000);
    }

    const newMovesLeft = gameState.movesLeft - 1;
    const isGameOver = newMovesLeft <= 0 || !checkPossibleMoves(result.grid);

    setGameState(prev => ({
      ...prev,
      grid: result.grid,
      score: prev.score + result.score,
      combo: result.combo,
      selectedTile: null,
      isProcessing: false,
      movesLeft: newMovesLeft,
      gameOver: isGameOver,
    }));
  }, [gameState, processMatches]);

  const restartGame = useCallback(() => {
    setGameState({
      grid: initializeGrid(),
      score: 0,
      combo: 0,
      selectedTile: null,
      isProcessing: false,
      gameOver: false,
      movesLeft: INITIAL_MOVES,
    });
    setShowCombo(false);
  }, []);

  // Check for possible moves on grid change
  useEffect(() => {
    if (!gameState.isProcessing && !gameState.gameOver && gameState.movesLeft > 0) {
      const hasMoves = checkPossibleMoves(gameState.grid);
      if (!hasMoves) {
        setGameState(prev => ({ ...prev, gameOver: true }));
      }
    }
  }, [gameState.grid, gameState.isProcessing, gameState.gameOver, gameState.movesLeft]);

  return {
    gameState,
    handleTileClick,
    restartGame,
    showCombo,
  };
};