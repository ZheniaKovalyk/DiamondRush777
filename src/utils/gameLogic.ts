import { Tile, GemType, Position } from '../types/game';

const GEM_TYPES: GemType[] = ['diamond', 'ruby', 'emerald', 'sapphire', 'gold', 'amethyst'];

export const createTile = (row: number, col: number): Tile => {
  const type = GEM_TYPES[Math.floor(Math.random() * GEM_TYPES.length)];
  return {
    id: `${row}-${col}-${Date.now()}-${Math.random()}`,
    type,
    row,
    col,
    isMatched: false,
    isFalling: false,
  };
};

export const initializeGrid = (size: number = 8): Tile[][] => {
  const grid: Tile[][] = [];
  for (let row = 0; row < size; row++) {
    grid[row] = [];
    for (let col = 0; col < size; col++) {
      grid[row][col] = createTile(row, col);
    }
  }
  
  // Ensure no initial matches
  let hasMatches = true;
  let attempts = 0;
  while (hasMatches && attempts < 100) {
    hasMatches = false;
    for (let row = 0; row < size; row++) {
      for (let col = 0; col < size; col++) {
        if (checkMatchAtPosition(grid, row, col).length > 0) {
          grid[row][col] = createTile(row, col);
          hasMatches = true;
        }
      }
    }
    attempts++;
  }
  
  return grid;
};

export const isAdjacent = (pos1: Position, pos2: Position): boolean => {
  const rowDiff = Math.abs(pos1.row - pos2.row);
  const colDiff = Math.abs(pos1.col - pos2.col);
  return (rowDiff === 1 && colDiff === 0) || (rowDiff === 0 && colDiff === 1);
};

export const swapTiles = (grid: Tile[][], pos1: Position, pos2: Position): Tile[][] => {
  const newGrid = grid.map(row => [...row]);
  const temp = newGrid[pos1.row][pos1.col];
  newGrid[pos1.row][pos1.col] = newGrid[pos2.row][pos2.col];
  newGrid[pos2.row][pos2.col] = temp;
  
  // Update positions
  newGrid[pos1.row][pos1.col].row = pos1.row;
  newGrid[pos1.row][pos1.col].col = pos1.col;
  newGrid[pos2.row][pos2.col].row = pos2.row;
  newGrid[pos2.row][pos2.col].col = pos2.col;
  
  return newGrid;
};

const checkMatchAtPosition = (grid: Tile[][], row: number, col: number): Position[] => {
  const tile = grid[row][col];
  const matches: Position[] = [];
  
  // Check horizontal
  const horizontalMatches: Position[] = [{ row, col }];
  
  // Check left
  let left = col - 1;
  while (left >= 0 && grid[row][left].type === tile.type) {
    horizontalMatches.push({ row, col: left });
    left--;
  }
  
  // Check right
  let right = col + 1;
  while (right < grid[row].length && grid[row][right].type === tile.type) {
    horizontalMatches.push({ row, col: right });
    right++;
  }
  
  if (horizontalMatches.length >= 3) {
    matches.push(...horizontalMatches);
  }
  
  // Check vertical
  const verticalMatches: Position[] = [{ row, col }];
  
  // Check up
  let up = row - 1;
  while (up >= 0 && grid[up][col].type === tile.type) {
    verticalMatches.push({ row: up, col });
    up--;
  }
  
  // Check down
  let down = row + 1;
  while (down < grid.length && grid[down][col].type === tile.type) {
    verticalMatches.push({ row: down, col });
    down++;
  }
  
  if (verticalMatches.length >= 3) {
    matches.push(...verticalMatches);
  }
  
  // Remove duplicates
  const uniqueMatches = matches.filter((match, index, self) =>
    index === self.findIndex(m => m.row === match.row && m.col === match.col)
  );
  
  return uniqueMatches;
};

export const findAllMatches = (grid: Tile[][]): Position[] => {
  const allMatches: Position[] = [];
  
  for (let row = 0; row < grid.length; row++) {
    for (let col = 0; col < grid[row].length; col++) {
      const matches = checkMatchAtPosition(grid, row, col);
      matches.forEach(match => {
        if (!allMatches.some(m => m.row === match.row && m.col === match.col)) {
          allMatches.push(match);
        }
      });
    }
  }
  
  return allMatches;
};

export const markMatches = (grid: Tile[][], matches: Position[]): Tile[][] => {
  const newGrid = grid.map(row => row.map(tile => ({ ...tile })));
  
  matches.forEach(({ row, col }) => {
    newGrid[row][col].isMatched = true;
  });
  
  return newGrid;
};

export const removeMatches = (grid: Tile[][]): Tile[][] => {
  return grid.map(row => row.filter(tile => !tile.isMatched));
};

export const applyGravity = (grid: Tile[][]): Tile[][] => {
  const newGrid: Tile[][] = Array(grid.length).fill(null).map(() => []);
  
  for (let col = 0; col < grid[0].length; col++) {
    const column: Tile[] = [];
    
    for (let row = grid.length - 1; row >= 0; row--) {
      if (grid[row][col] && !grid[row][col].isMatched) {
        column.unshift(grid[row][col]);
      }
    }
    
    // Fill empty spaces at top
    const emptySpaces = grid.length - column.length;
    for (let i = 0; i < emptySpaces; i++) {
      column.unshift(createTile(i, col));
    }
    
    // Update positions and mark as falling
    column.forEach((tile, row) => {
      tile.row = row;
      tile.col = col;
      tile.isFalling = row < emptySpaces;
      newGrid[row][col] = tile;
    });
  }
  
  return newGrid;
};

export const checkPossibleMoves = (grid: Tile[][]): boolean => {
  for (let row = 0; row < grid.length; row++) {
    for (let col = 0; col < grid[row].length; col++) {
      // Check right swap
      if (col < grid[row].length - 1) {
        const testGrid = swapTiles(grid, { row, col }, { row, col: col + 1 });
        if (findAllMatches(testGrid).length > 0) {
          return true;
        }
      }
      
      // Check down swap
      if (row < grid.length - 1) {
        const testGrid = swapTiles(grid, { row, col }, { row: row + 1, col });
        if (findAllMatches(testGrid).length > 0) {
          return true;
        }
      }
    }
  }
  
  return false;
};

export const calculateScore = (matchCount: number, combo: number): number => {
  const baseScore = matchCount * 10;
  const comboMultiplier = Math.max(1, combo);
  return baseScore * comboMultiplier;
};