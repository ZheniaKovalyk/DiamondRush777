import { motion } from 'framer-motion';
import { Tile as TileType } from '../types/game';

interface TileProps {
  tile: TileType;
  isSelected: boolean;
  onClick: () => void;
}

const GEM_IMAGES: Record<string, string> = {
  diamond: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=200&h=200&fit=crop',
  ruby: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=200&h=200&fit=crop',
  emerald: 'https://images.unsplash.com/photo-1583937443569-f14b3f2f6e7c?w=200&h=200&fit=crop',
  sapphire: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=200&h=200&fit=crop',
  gold: 'https://images.unsplash.com/photo-1610375461246-83df859d849d?w=200&h=200&fit=crop',
  amethyst: 'https://images.unsplash.com/photo-1602173574767-37ac01994b2a?w=200&h=200&fit=crop',
};

const GEM_COLORS: Record<string, string> = {
  diamond: 'from-cyan-400 via-blue-300 to-cyan-500',
  ruby: 'from-red-500 via-rose-400 to-red-600',
  emerald: 'from-emerald-500 via-green-400 to-emerald-600',
  sapphire: 'from-blue-500 via-indigo-400 to-blue-600',
  gold: 'from-yellow-400 via-amber-300 to-yellow-500',
  amethyst: 'from-purple-500 via-violet-400 to-purple-600',
};

const GEM_EMOJIS: Record<string, string> = {
  diamond: '💎',
  ruby: '🔴',
  emerald: '🟢',
  sapphire: '🔵',
  gold: '🟡',
  amethyst: '🟣',
};

export const Tile = ({ tile, isSelected, onClick }: TileProps) => {
  return (
    <motion.button
      onClick={onClick}
      className={`
        relative w-full h-full rounded-lg overflow-hidden
        transition-all duration-200 ease-in-out
        focus:outline-none focus:ring-2 focus:ring-yellow-400
        ${isSelected ? 'ring-4 ring-yellow-400 shadow-2xl shadow-yellow-400/50' : 'ring-1 ring-yellow-600/30'}
        ${tile.isMatched ? 'opacity-0' : 'opacity-100'}
      `}
      initial={tile.isFalling ? { y: -100, opacity: 0 } : false}
      animate={
        tile.isMatched
          ? { scale: 0, opacity: 0, rotate: 180 }
          : tile.isFalling
          ? { y: 0, opacity: 1 }
          : { scale: 1, opacity: 1 }
      }
      transition={{
        duration: tile.isMatched ? 0.5 : 0.4,
        ease: tile.isMatched ? 'easeIn' : 'easeOut',
      }}
      whileHover={{ scale: 1.08, rotate: 5 }}
      whileTap={{ scale: 0.92 }}
      aria-label={`Камінь ${tile.type} на позиції рядок ${tile.row + 1}, колонка ${tile.col + 1}`}
    >
      <div className={`
        w-full h-full bg-gradient-to-br ${GEM_COLORS[tile.type]}
        p-1 rounded-lg shadow-lg relative
        border-2 border-yellow-400/40
      `}>
        <div className="absolute inset-0 bg-gradient-to-br from-white/30 via-transparent to-black/20 rounded-lg" />
        <div className="relative w-full h-full flex items-center justify-center">
          <span className="text-4xl md:text-5xl drop-shadow-2xl filter brightness-110">
            {GEM_EMOJIS[tile.type]}
          </span>
        </div>
        {isSelected && (
          <motion.div
            className="absolute inset-0 border-4 border-yellow-300 rounded-lg"
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 1, repeat: Infinity }}
          />
        )}
      </div>
    </motion.button>
  );
};
