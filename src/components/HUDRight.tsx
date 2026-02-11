import { motion } from 'framer-motion';
import { Flame } from 'lucide-react';

interface HUDRightProps {
  combo: number;
}

export const HUDRight = ({ combo }: HUDRightProps) => {
  const comboPercentage = Math.min((combo / 10) * 100, 100);
  
  return (
    <div className="hidden lg:flex flex-col items-center gap-4 p-6 bg-gradient-to-b from-amber-900/95 via-yellow-900/90 to-amber-950/95 rounded-2xl border-4 border-yellow-600/60 min-h-[400px] shadow-2xl">
      <div className="flex items-center gap-2">
        <Flame className="w-6 h-6 text-orange-400" strokeWidth={2.5} />
        <span className="text-sm font-bold text-yellow-300 text-center uppercase tracking-wider">
          Множник
        </span>
      </div>
      
      <div className="relative w-16 flex-1 bg-gradient-to-t from-amber-950 to-amber-900 rounded-full overflow-hidden border-4 border-yellow-600/40 shadow-inner">
        <motion.div
          className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-yellow-500 via-amber-400 to-yellow-300 rounded-full shadow-lg"
          initial={{ height: '0%' }}
          animate={{ height: `${comboPercentage}%` }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
        />
        {combo > 0 && (
          <motion.div
            className="absolute inset-0 bg-gradient-to-t from-yellow-400/50 to-transparent rounded-full"
            animate={{ opacity: [0.3, 0.7, 0.3] }}
            transition={{ duration: 1, repeat: Infinity }}
          />
        )}
      </div>
      
      {combo > 0 && (
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="text-3xl font-black text-yellow-400 drop-shadow-lg"
        >
          ×{combo}
        </motion.div>
      )}
    </div>
  );
};
