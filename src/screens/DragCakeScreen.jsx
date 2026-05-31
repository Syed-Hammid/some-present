import { useState, useEffect } from 'react';
import { useStore } from '../Store';
import { ScreenWrapper } from './ScreenWrapper';
import { motion } from 'framer-motion';
import { playSkipSound, playSelectSound } from '../utils/sounds';

export const DragCakeScreen = () => {
  const { nextScreen } = useStore();
  const [isServed, setIsServed] = useState(false);

  const handleDragEnd = (event, info) => {
    // Require BOTH significant distance AND downward velocity
    // to distinguish a real drag from an accidental tap or flick
    const didDrag = info.offset.y > 160 && info.velocity.y > 20;
    if (didDrag) {
      playSelectSound();
      setIsServed(true);
    }
  };

  useEffect(() => {
    if (isServed) {
      const t = setTimeout(() => nextScreen(), 1200);
      return () => clearTimeout(t);
    }
  }, [isServed, nextScreen]);

  return (
    <ScreenWrapper className="pt-24 pb-8">
      <div className="flex-1 flex flex-col items-center w-full">
        <h2 className="text-3xl font-extrabold mb-2 text-center text-on-surface">Serve the Cake!</h2>
        <p className="text-on-surface-variant text-center mb-8 font-light">Drag the cake onto the plate</p>

        <div className="relative flex flex-col items-center justify-between flex-1 w-full max-w-xs mb-8">
          <motion.div
            drag={!isServed}
            dragConstraints={{ top: -10, left: -40, right: 40, bottom: 180 }}
            dragElastic={0.2}
            onDragEnd={handleDragEnd}
            animate={isServed ? { y: 160, scale: 0.8 } : { y: 0 }}
            className="text-9xl z-20 cursor-grab active:cursor-grabbing drop-shadow-2xl"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            🎂
          </motion.div>

          <div className="w-48 h-16 bg-surface-container-high rounded-[100%] shadow-inner border-b-4 border-surface-container-highest mt-auto mb-20 flex items-center justify-center relative z-10">
            <span className="text-on-surface-variant/30 text-sm font-bold">Plate</span>
          </div>
          
          {isServed && (
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="text-4xl mt-4 text-center absolute bottom-0"
            >
              ✨ Served!
            </motion.div>
          )}
        </div>
      </div>

      <div className="w-full max-w-xs mt-auto pt-4">
        <button 
          onClick={() => {
            playSkipSound();
            nextScreen();
          }}
          className="w-full py-4 rounded-full border-2 border-primary text-primary font-bold"
        >
          Skip
        </button>
      </div>
    </ScreenWrapper>
  );
};
