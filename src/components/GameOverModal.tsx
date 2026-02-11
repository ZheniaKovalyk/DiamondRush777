import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Trophy, RotateCcw, DollarSign } from 'lucide-react';

interface GameOverModalProps {
  isOpen: boolean;
  score: number;
  onRestart: () => void;
}

export const GameOverModal = ({ isOpen, score, onRestart }: GameOverModalProps) => {
  if (!isOpen) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md"
      onClick={onRestart}
    >
      <motion.div
        initial={{ scale: 0.5, opacity: 0, rotateY: -180 }}
        animate={{ scale: 1, opacity: 1, rotateY: 0 }}
        transition={{ delay: 0.1, type: 'spring', duration: 0.8 }}
        className="bg-gradient-to-br from-amber-900 via-yellow-800 to-amber-950 p-12 rounded-3xl border-4 border-yellow-500/80 shadow-2xl max-w-md w-full mx-4 relative overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Animated background */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-br from-yellow-400/20 via-transparent to-amber-600/20"
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
        />
        
        <div className="relative flex flex-col items-center gap-6 text-center">
          <motion.div
            animate={{ rotate: [0, 10, -10, 0], scale: [1, 1.1, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <Trophy className="w-28 h-28 text-yellow-400 drop-shadow-2xl" strokeWidth={1.5} />
          </motion.div>
          
          <h2 className="text-5xl font-black text-yellow-400 uppercase tracking-wider drop-shadow-lg">
            Гру закінчено!
          </h2>
          
          <div className="flex flex-col gap-3 bg-black/30 px-8 py-6 rounded-2xl border-2 border-yellow-500/50">
            <div className="flex items-center justify-center gap-2">
              <DollarSign className="w-8 h-8 text-yellow-300" strokeWidth={3} />
              <span className="text-xl text-yellow-300 font-bold uppercase">Ваш виграш</span>
            </div>
            <motion.span
              className="text-6xl font-black text-yellow-400 font-mono drop-shadow-lg"
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 1, repeat: Infinity }}
            >
              ${score.toLocaleString('uk-UA')}
            </motion.span>
          </div>
          
          <Button
            onClick={onRestart}
            className="bg-gradient-to-r from-yellow-500 via-amber-400 to-yellow-500 text-amber-950 hover:from-yellow-400 hover:via-amber-300 hover:to-yellow-400 font-black px-10 py-7 text-xl transition-all duration-200 ease-in-out mt-4 rounded-full border-4 border-yellow-300 shadow-2xl uppercase tracking-wider"
            aria-label="Почати нову гру"
          >
            <RotateCcw className="w-7 h-7 mr-3" strokeWidth={3} />
            Грати знову
          </Button>
        </div>
      </motion.div>
    </motion.div>
  );
};
