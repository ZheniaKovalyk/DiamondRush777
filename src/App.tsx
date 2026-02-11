import { GameGrid } from './components/GameGrid';
import { HUDTop } from './components/HUDTop';
import { HUDRight } from './components/HUDRight';
import { BottomControls } from './components/BottomControls';
import { GameOverModal } from './components/GameOverModal';
import { ComboNotification } from './components/ComboNotification';
import { useGameState } from './hooks/useGameState';

function App() {
  const { gameState, handleTileClick, restartGame, showCombo } = useGameState();

  return (
    <div 
      className="min-h-screen bg-gradient-to-br from-amber-950 via-yellow-950 to-amber-900 flex items-center justify-center p-4 lg:p-8 relative overflow-hidden"
    >
      {/* Animated background elements */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-10 left-10 w-32 h-32 bg-yellow-400 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-20 w-40 h-40 bg-amber-500 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 left-1/3 w-24 h-24 bg-yellow-300 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }} />
      </div>

      <div className="w-full max-w-7xl relative z-10">
        <div className="flex flex-col lg:flex-row gap-6 items-start justify-center">
          {/* Main game area */}
          <div className="flex-1 w-full flex flex-col gap-6">
            <HUDTop score={gameState.score} movesLeft={gameState.movesLeft} />
            <GameGrid
              grid={gameState.grid}
              selectedTile={gameState.selectedTile}
              onTileClick={handleTileClick}
            />
            <BottomControls onRestart={restartGame} />
          </div>

          {/* Right sidebar - desktop only */}
          <HUDRight combo={gameState.combo} />
        </div>
      </div>

      {/* Combo notification */}
      <ComboNotification combo={gameState.combo} show={showCombo} />

      {/* Game over modal */}
      <GameOverModal
        isOpen={gameState.gameOver}
        score={gameState.score}
        onRestart={restartGame}
      />
    </div>
  );
}

export default App;
