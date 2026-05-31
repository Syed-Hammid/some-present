import { useState } from 'react';
import { useStore } from '../Store';
import { ScreenWrapper } from './ScreenWrapper';
import { motion } from 'framer-motion';
import { playSelectSound } from '../utils/sounds';

export const MoodSelectorScreen = () => {
  const { nextScreen, setSelectedMood } = useStore();
  const [localSelected, setLocalSelected] = useState(null);

  const moods = [
    { emoji: '🥳', label: 'Chaotic', bg: 'bg-primary-container', text: 'text-on-primary-container' },
    { emoji: '😌', label: 'Zen', bg: 'bg-tertiary-container', text: 'text-on-tertiary-container' },
    { emoji: '👑', label: 'Main Character', bg: 'bg-secondary-container', text: 'text-on-secondary-container' },
    { emoji: '🔥', label: 'Iconic', bg: 'bg-primary', text: 'text-on-primary' }
  ];
  
  const handleProceed = () => {
    if (localSelected) {
      setSelectedMood(localSelected.emoji);
      nextScreen();
    }
  };

  return (
    <ScreenWrapper>
      <h2 className="text-3xl font-extrabold mb-10 text-center text-on-surface">
        First things first... what's your vibe today? ✨
      </h2>
      
      <div className="grid grid-cols-2 gap-6 w-full max-w-sm mb-12">
        {moods.map((mood, idx) => {
          const isSelected = localSelected?.label === mood.label;
          return (
            <motion.button 
              key={mood.label}
              whileHover={{ scale: isSelected ? 1.05 : 1.02 }}
              whileTap={{ scale: 0.95 }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0, scale: isSelected ? 1.05 : 1 }}
              transition={{ delay: idx * 0.1 }}
              onClick={() => {
                playSelectSound();
                setLocalSelected(mood);
              }}
              className={`aspect-square ${mood.bg} ${mood.text} rounded-3xl flex flex-col items-center justify-center gap-2 border border-surface-container-high transition-shadow ${isSelected ? 'ring-4 ring-primary shadow-xl z-10' : 'shadow-sm'}`}
            >
              <span className="text-6xl">{mood.emoji}</span>
              <span className="font-bold text-sm">{mood.label}</span>
            </motion.button>
          )
        })}
      </div>

      <motion.button 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: localSelected ? 1 : 0.5, y: 0 }}
        disabled={!localSelected}
        onClick={handleProceed}
        className="w-full max-w-xs py-5 rounded-full bg-gradient-to-r from-secondary-container to-primary text-on-primary font-bold text-xl shadow-[0_10px_30px_rgba(255,133,161,0.25)] hover:scale-105 active:scale-95 transition-all"
      >
        That's me! &rarr;
      </motion.button>
    </ScreenWrapper>
  );
};
