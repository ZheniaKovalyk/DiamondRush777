import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Flame } from 'lucide-react';

interface ComboNotificationProps {
  combo: number;
  show: boolean;
}

export const ComboNotification = ({ combo, show }: ComboNotificationProps) => {
  return (
    <AnimatePresence>
      {show && combo > 1 && (
        <motion.div
          initial={{ opacity: 0, y: -50, scale: 0.5 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 50, scale: 0.5 }}
          transition={{ duration: 0.4, type: 'spring' }}
          className="fixed top-32 left-1/2 -translate-x-1/2 z-40 bg-gradient-to-r from-yellow-500 via-amber-400 to-yellow-500 text-amber-950 px-12 py-6 rounded-full shadow-2xl border-4 border-yellow-300"
        >
          <div className="flex items-center gap-4">
            <Flame className="w-10 h-10 text-red-600" strokeWidth={2.5} />
            <span className="text-4xl font-black uppercase tracking-wider">
              Комбо ×{combo}!
            </span>
            <Sparkles className="w-10 h-10 text-yellow-600" strokeWidth={2.5} />
          </div>
          <motion.div
            className="absolute inset-0 rounded-full border-4 border-white/50"
            animate={{ scale: [1, 1.1, 1], opacity: [0.5, 0, 0.5] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
};
