import { useState } from 'react';
import { useStore } from '../Store';
import { ScreenWrapper } from './ScreenWrapper';
import { motion, AnimatePresence } from 'framer-motion';
import { playSelectSound } from '../utils/sounds';

export const ThisOrThatScreen = () => {
  const { nextScreen, setThisOrThatChoice } = useStore();
  const [selected, setSelected] = useState(null);
  
  const handleSelect = (choice) => {
    if (selected) return;
    playSelectSound();
    setSelected(choice);
    setThisOrThatChoice(choice);
    setTimeout(() => {
      nextScreen();
    }, 600); // wait for animation
  };

  return (
    <ScreenWrapper>
      <h2 className="text-3xl font-extrabold mb-10 text-center text-on-surface">This or That?</h2>
      <div className="flex flex-col gap-6 w-full max-w-sm h-[60vh] relative">
        <AnimatePresence>
          {(!selected || selected === 'Beach') && (
            <motion.button 
              key="beach"
              layout
              initial={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -100 }}
              animate={selected === 'Beach' ? { height: '100%', flex: 'none' } : { flex: 1 }}
              onClick={() => !selected && handleSelect('Beach')}
              className="w-full bg-surface-container-lowest rounded-[2rem] shadow-[0_10px_30px_rgba(255,133,161,0.15)] flex flex-col items-center justify-center text-secondary border border-surface-container-high overflow-hidden relative"
            >
              <span className="text-6xl mb-2 z-10">🏖️</span>
              <span className="text-2xl font-bold z-10">Beach</span>
              {selected === 'Beach' && (
                <motion.div 
                  layoutId="overlay" 
                  className="absolute inset-0 bg-secondary/10 z-0" 
                  initial={{ opacity: 0 }} 
                  animate={{ opacity: 1 }}
                />
              )}
            </motion.button>
          )}

          {!selected && (
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 bg-surface-container-lowest rounded-full w-12 h-12 flex items-center justify-center font-black text-sm text-on-surface shadow-lg border border-outline-variant">
              OR
            </div>
          )}

          {(!selected || selected === 'Mountain') && (
            <motion.button 
              key="mountain"
              layout
              initial={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 100 }}
              animate={selected === 'Mountain' ? { height: '100%', flex: 'none' } : { flex: 1 }}
              onClick={() => !selected && handleSelect('Mountain')}
              className="w-full bg-surface-container-lowest rounded-[2rem] shadow-[0_10px_30px_rgba(255,133,161,0.15)] flex flex-col items-center justify-center text-tertiary border border-surface-container-high overflow-hidden relative"
            >
              <span className="text-6xl mb-2 z-10">⛰️</span>
              <span className="text-2xl font-bold z-10">Mountain</span>
              {selected === 'Mountain' && (
                <motion.div 
                  layoutId="overlay" 
                  className="absolute inset-0 bg-tertiary/10 z-0" 
                  initial={{ opacity: 0 }} 
                  animate={{ opacity: 1 }}
                />
              )}
            </motion.button>
          )}
        </AnimatePresence>
      </div>
    </ScreenWrapper>
  );
};
