export type GemType = 'diamond' | 'ruby' | 'emerald' | 'sapphire' | 'gold' | 'amethyst';

export interface Tile {
  id: string;
  type: GemType;
  row: number;
  col: number;
  isMatched: boolean;
  isFalling: boolean;
}

export interface Position {
  row: number;
  col: number;
}

export interface GameState {
  grid: Tile[][];
  score: number;
  combo: number;
  selectedTile: Position | null;
  isProcessing: boolean;
  gameOver: boolean;
  movesLeft: number;
}
