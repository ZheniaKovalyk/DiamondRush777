import { Button } from '@/components/ui/button';
import { RotateCcw } from 'lucide-react';

interface BottomControlsProps {
  onRestart: () => void;
}

export const BottomControls = ({ onRestart }: BottomControlsProps) => {
  return (
    <div className="w-full max-w-2xl mx-auto flex justify-center px-8 py-4">
      <Button
        onClick={onRestart}
        className="bg-gradient-to-r from-yellow-600 via-amber-500 to-yellow-600 text-amber-950 hover:from-yellow-500 hover:via-amber-400 hover:to-yellow-500 font-bold px-10 py-7 text-lg transition-all duration-200 ease-in-out rounded-full border-4 border-yellow-400/60 shadow-xl uppercase tracking-wide"
        aria-label="Перезапустити гру"
      >
        <RotateCcw className="w-6 h-6 mr-2" strokeWidth={2.5} />
        Нова гра
      </Button>
    </div>
  );
};
