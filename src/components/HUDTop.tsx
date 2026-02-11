import { motion } from 'framer-motion';
import { Trophy, Zap } from 'lucide-react';

interface HUDTopProps {
  score: number;
  movesLeft: number;
}

export const HUDTop = ({ score, movesLeft }: HUDTopProps) => {
  return (
    <div className="w-full max-w-2xl mx-auto flex justify-between items-center px-8 py-6 bg-gradient-to-r from-amber-900/95 via-yellow-800/90 to-amber-900/95 rounded-2xl border-4 border-yellow-600/60 shadow-2xl">
      <motion.div
        key={score}
        initial={{ scale: 1 }}
        animate={{ scale: [1, 1.15, 1] }}
        transition={{ duration: 0.3 }}
        className="flex flex-col items-center gap-2"
      >
        <div className="flex items-center gap-2">
          <Trophy className="w-6 h-6 text-yellow-400" strokeWidth={2.5} />
          <span className="text-sm font-bold text-yellow-300 uppercase tracking-wider">Виграш</span>
        </div>
        <span className="text-4xl font-bold text-yellow-400 font-mono drop-shadow-lg">
          ${score.toLocaleString('uk-UA')}
        </span>
      </motion.div>
      
      <div className="flex flex-col items-center gap-2">
        <div className="flex items-center gap-2">
          <Zap className="w-6 h-6 text-yellow-400" strokeWidth={2.5} />
          <span className="text-sm font-bold text-yellow-300 uppercase tracking-wider">Спроби</span>
        </div>
        <span className={`text-4xl font-bold font-mono drop-shadow-lg ${movesLeft <= 5 ? 'text-red-400 animate-pulse' : 'text-yellow-400'}`}>
          {movesLeft}
        </span>
      </div>
    </div>
  );
};
