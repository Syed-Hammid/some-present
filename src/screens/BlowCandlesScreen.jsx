import { useEffect, useState, useRef } from 'react';
import { useStore } from '../Store';
import { ScreenWrapper } from './ScreenWrapper';
import { motion, AnimatePresence } from 'framer-motion';
import { playSparkleSound, playSkipSound } from '../utils/sounds';

export const BlowCandlesScreen = () => {
  const { nextScreen } = useStore();
  const [candles, setCandles] = useState([1, 2, 3]);
  const [micEnabled, setMicEnabled] = useState(false);
  const [micPermission, setMicPermission] = useState('idle');
  const [audioLevel, setAudioLevel] = useState(0);
  const audioContextRef = useRef(null);
  const analyserRef = useRef(null);
  const sourceRef = useRef(null);
  const animationRef = useRef(null);

  const requestMicPermission = async () => {
    setMicPermission('requesting');
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        audio: { 
          echoCancellation: false,
          noiseSuppression: false,
          autoGainControl: false
        } 
      });
      
      audioContextRef.current = new (window.AudioContext || 
        window.webkitAudioContext)();
      analyserRef.current = audioContextRef.current.createAnalyser();
      analyserRef.current.fftSize = 512;
      analyserRef.current.smoothingTimeConstant = 0.3;
      
      sourceRef.current = audioContextRef.current
        .createMediaStreamSource(stream);
      sourceRef.current.connect(analyserRef.current);
      
      setMicPermission('granted');
      setMicEnabled(true);
      checkAudioLevel();
    } catch (err) {
      console.warn('Mic denied:', err);
      setMicPermission('denied');
    }
  };

  const checkAudioLevel = () => {
    if (!analyserRef.current) return;
    const bufferLength = analyserRef.current.frequencyBinCount;
    const dataArray = new Uint8Array(bufferLength);
    let lastBlowTime = 0;

    const detect = () => {
      analyserRef.current.getByteFrequencyData(dataArray);
      
      // Focus on low-mid frequencies (blowing sound range)
      const lowMid = dataArray.slice(0, 30);
      const maxVolume = Math.max(...lowMid);
      
      setAudioLevel(maxVolume);
      
      // High threshold of 150 for blow detection (requires loud 'oooffhh' or direct blow)
      // and a longer 1.5s cooldown so you must pause and blow again
      const now = Date.now();
      if (maxVolume > 150 && now - lastBlowTime > 1500) {
        lastBlowTime = now;
        
        // We do a hack to avoid double-playing in Strict Mode closures
        let played = false;
        setCandles(prev => {
          if (prev.length > 0) {
            if (!played) {
              playSparkleSound();
              played = true;
            }
            return prev.slice(0, -1);
          }
          return prev;
        });
      }
      
      animationRef.current = requestAnimationFrame(detect);
    };
    detect();
  };

  useEffect(() => {
    if (candles.length === 0) {
      const t = setTimeout(nextScreen, 1000);
      return () => clearTimeout(t);
    }
  }, [candles, nextScreen]);

  useEffect(() => {
    return () => {
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
      if (audioContextRef.current && audioContextRef.current.state !== 'closed') {
        audioContextRef.current.close().catch(console.error);
      }
    };
  }, []);

  const manualBlow = () => {
    setCandles(prev => {
      if (prev.length > 0) {
        playSparkleSound();
        return prev.slice(0, -1);
      }
      return prev;
    });
  };

  return (
    <ScreenWrapper className="pt-24 pb-8">
      <div className="flex-1 flex flex-col items-center w-full">
        <h2 className="text-3xl font-extrabold mb-4 text-center text-on-surface">Take a deep breath and blow! 🕯️</h2>
        <p className="text-on-surface-variant text-center font-light mb-8">
          {micPermission === 'granted' 
            ? `${candles.length} candle${candles.length !== 1 ? 's' : ''} left!`
            : 'Tap the button below to enable your microphone'}
        </p>

      {micPermission === 'idle' && (
        <motion.button
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          onClick={requestMicPermission}
          className="mb-6 w-full max-w-xs py-4 rounded-full bg-gradient-to-r from-secondary-container to-primary text-on-primary font-bold text-lg shadow-[0_10px_30px_rgba(255,133,161,0.25)] hover:scale-105 active:scale-95 transition-all"
        >
          🎤 Allow Microphone Access
        </motion.button>
      )}

      {micPermission === 'requesting' && (
        <p className="mb-6 text-on-surface-variant animate-pulse font-light">
          Waiting for permission...
        </p>
      )}

      {micPermission === 'granted' && (
        <div className="mb-6 w-full max-w-xs flex flex-col items-center gap-3">
          {/* Live audio level meter */}
          <div className="w-full h-3 bg-surface-container-highest rounded-full overflow-hidden shadow-inner">
            <div 
              className="h-full bg-gradient-to-r from-secondary-container to-primary rounded-full transition-all duration-75"
              style={{ width: `${Math.min((audioLevel / 80) * 100, 100)}%` }}
            />
          </div>
          <p className="text-xs text-on-surface-variant font-light">
            {audioLevel > 40 
              ? '💨 Blowing detected!' 
              : '🎤 Mic active — blow into your phone'}
          </p>
        </div>
      )}

        {micPermission === 'denied' && (
          <div className="mb-6 text-center px-4">
            <p className="text-on-surface-variant text-sm font-light mb-2">
              Mic access denied. Allow it in browser settings, or use the button below.
            </p>
          </div>
        )}
        
        <div className="flex flex-col items-center mt-auto mb-16 relative">
        {/* Candles sitting on top of the cake */}
        <div className="flex gap-6 h-32 items-end z-20 -mb-2">
          <AnimatePresence>
            {candles.map(id => (
              <motion.div 
                key={id}
                initial={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0, y: -50 }}
                className="relative flex flex-col items-center"
              >
                <motion.div 
                  animate={{ scale: [1, 1.1, 0.9, 1] }}
                  transition={{ repeat: Infinity, duration: 0.5 + (id * 0.1) }}
                  className="w-4 h-8 bg-orange-400 rounded-t-full shadow-[0_0_20px_rgba(255,165,0,0.8)] mb-1"
                  style={{ clipPath: 'polygon(50% 0%, 100% 100%, 0% 100%)' }}
                />
                <div className="w-6 h-20 bg-gradient-to-b from-primary-container to-primary rounded-t-sm shadow-md" />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Cake Body */}
        <div className="relative w-56 h-32 bg-gradient-to-br from-primary-container to-secondary-container rounded-2xl shadow-xl z-10 flex flex-col justify-start overflow-hidden">
          {/* Frosting Drips */}
          <div className="absolute top-0 left-0 w-full flex">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="flex-1 h-8 bg-surface-container-lowest rounded-b-full shadow-sm" style={{ height: `${Math.random() * 16 + 16}px` }} />
            ))}
          </div>
        </div>
      </div>
      </div>

      <div className="mt-auto w-full max-w-xs flex flex-col gap-4 pt-4">
        {micPermission === 'denied' && (
          <button
            onClick={manualBlow}
            className="w-full max-w-xs py-4 rounded-full bg-surface-container-highest text-on-surface-variant font-bold"
          >
            Tap to Blow Instead 💨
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
