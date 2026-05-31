import { useEffect, useState } from 'react';
import { useStore } from '../Store';
import { ScreenWrapper } from './ScreenWrapper';
import { motion } from 'framer-motion';
import { playSparkleSound, playSkipSound, playSelectSound } from '../utils/sounds';

export const ShakeGiftScreen = () => {
  const { nextScreen } = useStore();
  const [shakes, setShakes] = useState(0);
  const [motionPermission, setMotionPermission] = useState('idle');
  const requiredShakes = 5;

  const gifts = [
    { emoji: '🍦', name: 'Ice Cream' },
    { emoji: '🍰', name: 'Cake Piece' },
    { emoji: '🍭', name: 'Lollipop' },
    { emoji: '🍩', name: 'Donut' },
    { emoji: '🧁', name: 'Cupcake' }
  ];
  const [gift] = useState(() => gifts[Math.floor(Math.random() * gifts.length)]);

  const startMotionDetection = () => {
    let lastTime = Date.now();

    const handleMotion = (event) => {
      const accel = event.accelerationIncludingGravity;
      if (!accel) return;
      const x = accel.x ?? 0;
      const y = accel.y ?? 0;
      const z = accel.z ?? 0;
      // Calculate total magnitude of the vector (includes gravity, which is ~9.8 on Earth)
      const totalMagnitude = Math.sqrt(x * x + y * y + z * z);
      // Subtract gravity to get the true physical movement acceleration
      const trueAcceleration = Math.abs(totalMagnitude - 9.8);

      if (trueAcceleration > 8) {
        const now = Date.now();
        if (now - lastTime > 400) {
          lastTime = now;
          setShakes(prev => {
            const next = prev + 1;
            if (next === requiredShakes) playSparkleSound();
            return next;
          });
        }
      }
    };

    window.addEventListener('devicemotion', handleMotion);
    // Store cleanup ref
    window._shakeCleanup = () => window.removeEventListener('devicemotion', handleMotion);
  };

  const requestMotionPermission = async () => {
    setMotionPermission('requesting');

    if (
      typeof DeviceMotionEvent !== 'undefined' &&
      typeof DeviceMotionEvent.requestPermission === 'function'
    ) {
      // iOS 13+
      try {
        const state = await DeviceMotionEvent.requestPermission();
        if (state === 'granted') {
          setMotionPermission('granted');
          startMotionDetection();
        } else {
          setMotionPermission('denied');
        }
      } catch (err) {
        setMotionPermission('denied');
        console.error(err);
      }
    } else if (typeof DeviceMotionEvent !== 'undefined') {
      // Android — no permission needed, just start
      setMotionPermission('granted');
      startMotionDetection();
    } else {
      // Desktop or unsupported
      setMotionPermission('unsupported');
    }
  };

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (window._shakeCleanup) {
        window._shakeCleanup();
        delete window._shakeCleanup;
      }
    };
  }, []);

  useEffect(() => {
    if (shakes >= requiredShakes) {
      const t = setTimeout(() => nextScreen(), 2000);
      return () => clearTimeout(t);
    }
  }, [shakes]); // Remove nextScreen from deps intentionally

  const sparkles = [
    { id: 1, className: "absolute -top-6 -left-4", delay: 0 },
    { id: 2, className: "absolute -top-4 -right-2", delay: 0.5 },
    { id: 3, className: "absolute top-1/2 -left-8", delay: 1 },
    { id: 4, className: "absolute top-1/2 -right-8", delay: 1.5 },
    { id: 5, className: "absolute -bottom-4 left-2", delay: 0.2 },
    { id: 6, className: "absolute -bottom-2 right-0", delay: 0.8 },
  ];

  const idleVariant = {
    rotate: [-3, 3, -3],
    transition: {
      duration: 2,
      repeat: Infinity,
      ease: "easeInOut"
    }
  };

  const shakeVariant = {
    rotate: [-15, 15, -12, 12, -8, 8, 0],
    transition: { duration: 0.5 }
  };

  return (
    <ScreenWrapper className="pt-24 pb-8">
      <div className="flex-1 flex flex-col items-center justify-center w-full">
        <h2 className="text-3xl font-extrabold mb-2 text-center text-on-surface">
          {shakes >= requiredShakes ? `You got a ${gift.name}!` : "Shake the Gift!"}
        </h2>
        <p className="text-on-surface-variant text-center mb-8 font-light">
          {shakes >= requiredShakes 
            ? "Opening... ✨" 
            : motionPermission === 'granted'
            ? `${requiredShakes - shakes} shakes to go!`
            : "Allow access to shake your phone!"}
        </p>

        <div className="relative w-48 h-48 flex items-center justify-center mb-12">
          <motion.div
            key={shakes}
            animate={shakes >= requiredShakes ? { scale: [0.8, 1.2, 1], rotate: 0 } : (shakes > 0 ? shakeVariant : idleVariant)}
            className="text-9xl drop-shadow-2xl z-10 relative select-none"
          >
            {shakes >= requiredShakes ? gift.emoji : '🎁'}
          </motion.div>

          {/* Sparkles around gift */}
          {sparkles.map(s => (
            <motion.div
              key={s.id}
              className={`text-2xl z-0 ${s.className}`}
              animate={{ opacity: [0.2, 1, 0.2], y: [0, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity, delay: s.delay }}
            >
              ✨
            </motion.div>
          ))}
        </div>

        {motionPermission === 'idle' && (
          <motion.button
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            onClick={requestMotionPermission}
            className="mb-6 w-full max-w-xs py-4 rounded-full bg-gradient-to-r from-secondary-container to-primary text-on-primary font-bold text-lg shadow-[0_10px_30px_rgba(255,133,161,0.25)] hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-2"
          >
            📳 Allow Shake Access
          </motion.button>
        )}

        {motionPermission === 'requesting' && (
          <p className="mb-6 text-on-surface-variant font-light animate-pulse">
            Waiting for permission...
          </p>
        )}

        {motionPermission === 'granted' && (
          <div className="mb-6 flex items-center gap-2 bg-surface-container-low px-4 py-2 rounded-full">
            <span className="text-green-500 font-bold text-sm">✓</span>
            <p className="text-on-surface-variant font-light text-sm">
              Shake detection active
            </p>
            {/* Progress dots showing shake count */}
            <div className="flex gap-1 ml-2">
              {[...Array(requiredShakes)].map((_, i) => (
                <div key={i} className={`w-2 h-2 rounded-full transition-all ${i < shakes ? 'bg-primary scale-110' : 'bg-surface-container-highest'}`} />
              ))}
            </div>
          </div>
        )}

        {motionPermission === 'denied' && (
          <div className="mb-6 text-center px-4">
            <p className="text-on-surface-variant font-light text-sm mb-2">
              Motion access denied. Use the button below or tap Skip.
            </p>
          </div>
        )}

        {motionPermission === 'unsupported' && (
          <div className="mb-6 text-center px-4">
            <p className="text-on-surface-variant font-light text-sm mb-2">
              Shake not supported on this device. Use the button below!
            </p>
          </div>
        )}
      </div>

      <div className="w-full max-w-xs flex flex-col gap-4 mt-auto pt-4">
        {(motionPermission === 'denied' || motionPermission === 'unsupported') && (
          <button 
            onClick={() => {
              playSelectSound();
              setShakes(prev => {
                const next = prev + 1;
                if (next === requiredShakes) playSparkleSound();
                return next;
              });
            }}
            className="w-full py-4 rounded-full bg-surface-container-highest text-on-surface-variant font-bold"
          >
            Tap to Shake Instead 🎁
          </button>
        )}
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
    </ScreenWrapper>
  );
};
