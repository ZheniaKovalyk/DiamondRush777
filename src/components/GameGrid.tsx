import { Tile } from './Tile';
import { Tile as TileType, Position } from '../types/game';

interface GameGridProps {
  grid: TileType[][];
  selectedTile: Position | null;
  onTileClick: (row: number, col: number) => void;
}

export const GameGrid = ({ grid, selectedTile, onTileClick }: GameGridProps) => {
  return (
    <div className="w-full max-w-2xl mx-auto aspect-square">
      <div className="relative grid grid-cols-8 gap-2 w-full h-full p-6 bg-gradient-to-br from-amber-900/90 via-yellow-900/80 to-amber-950/90 rounded-2xl border-4 border-yellow-600/60 shadow-2xl">
        {/* Decorative corners */}
        <div className="absolute top-0 left-0 w-16 h-16 border-t-4 border-l-4 border-yellow-400/80 rounded-tl-2xl" />
        <div className="absolute top-0 right-0 w-16 h-16 border-t-4 border-r-4 border-yellow-400/80 rounded-tr-2xl" />
        <div className="absolute bottom-0 left-0 w-16 h-16 border-b-4 border-l-4 border-yellow-400/80 rounded-bl-2xl" />
        <div className="absolute bottom-0 right-0 w-16 h-16 border-b-4 border-r-4 border-yellow-400/80 rounded-br-2xl" />
        
        {/* Glow effect */}
        <div className="absolute inset-0 bg-gradient-to-br from-yellow-400/10 via-transparent to-amber-600/10 rounded-2xl pointer-events-none" />
        
        {grid.map((row, rowIndex) =>
          row.map((tile, colIndex) => (
            <Tile
              key={tile.id}
              tile={tile}
              isSelected={
                selectedTile?.row === rowIndex && selectedTile?.col === colIndex
              }
              onClick={() => onTileClick(rowIndex, colIndex)}
            />
          ))
        )}
      </div>
    </div>
  );
};
