import { useState, useEffect } from 'react';
import { useStore } from '../Store';
import { ScreenWrapper } from './ScreenWrapper';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { playBalloonPopSound, playSkipSound } from '../utils/sounds';

export const PopBalloonsScreen = () => {
  const { nextScreen } = useStore();
  const [balloons, setBalloons] = useState([
    { id: 1, color: 'bg-primary-container', x: '10%', y: '20%' },
    { id: 2, color: 'bg-tertiary-container', x: '60%', y: '10%' },
    { id: 3, color: 'bg-secondary-container', x: '30%', y: '50%' },
    { id: 4, color: 'bg-primary', x: '70%', y: '60%' },
    { id: 5, color: 'bg-tertiary', x: '20%', y: '75%' },
    { id: 6, color: 'bg-secondary', x: '45%', y: '35%' },
    { id: 7, color: 'bg-primary-container', x: '80%', y: '25%' },
    { id: 8, color: 'bg-tertiary-container', x: '5%', y: '55%' },
    { id: 9, color: 'bg-secondary-container', x: '55%', y: '70%' }
  ]);

  const popBalloon = (id, e) => {
    playBalloonPopSound();
    const rect = e.target.getBoundingClientRect();
    const x = (rect.left + rect.width / 2) / window.innerWidth;
    const y = (rect.top + rect.height / 2) / window.innerHeight;

    confetti({
      particleCount: 30,
      spread: 60,
      origin: { x, y },
      colors: ['#ff85a1', '#b5a3cd', '#feb289']
    });

    setBalloons(prev => prev.filter(b => b.id !== id));
  };

  useEffect(() => {
    if (balloons.length === 0) {
      const t = setTimeout(nextScreen, 800);
      return () => clearTimeout(t);
    }
  }, [balloons, nextScreen]);

  return (
    <motion.div
      initial={{ opacity: 0, x: 100 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -100 }}
      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
      className="absolute inset-0 w-full h-full overflow-hidden"
      style={{ background: 'linear-gradient(135deg, #ffdbca 0%, #eddcff 100%)' }}
    >
      {/* Header */}
      <div className="relative z-10 flex flex-col items-center pt-16 pb-4">
        <h2 className="text-3xl font-extrabold text-center text-on-surface mb-2">
          Pop the Balloons!
        </h2>
        <span className="bg-surface-container-highest/80 backdrop-blur-md px-4 py-1 rounded-full text-sm font-bold text-on-surface border border-outline/20 shadow-sm">
          {balloons.length} 🎈 left
        </span>
      </div>

      {/* Balloons — now inside a container that fills remaining space */}
      <div className="absolute inset-0 top-32">
        <AnimatePresence>
          {balloons.map((b) => (
            <motion.button
              key={b.id}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              onClick={(e) => popBalloon(b.id, e)}
              className={`absolute w-20 h-24 rounded-[50%] ${b.color} shadow-[0_10px_20px_rgba(0,0,0,0.15)] flex flex-col items-center justify-center`}
              style={{ 
                left: b.x, 
                top: b.y,
                animation: `balloon-float ${2 + (b.id * 0.3)}s ease-in-out infinite`
              }}
            >
              <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 w-[2px] h-8 bg-on-surface opacity-30 rounded-full pointer-events-none" />
            </motion.button>
          ))}
        </AnimatePresence>
      </div>

      {balloons.length > 0 && (
        <div className="absolute bottom-6 left-0 w-full px-6 z-10">
          <button 
            onClick={() => {
              playSkipSound();
              nextScreen();
            }}
            className="w-full py-4 rounded-full bg-gradient-to-r from-secondary-container to-primary text-on-primary font-bold shadow-[0_10px_30px_rgba(255,133,161,0.25)] hover:scale-105 active:scale-95 transition-all"
          >
            Skip
          </button>
        </div>
      )}
    </motion.div>
  );
};
