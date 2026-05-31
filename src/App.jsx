import { AnimatePresence } from 'framer-motion';
import { useStore } from './Store';
import { 
  LandingScreen, MoodSelectorScreen, ThisOrThatScreen, 
  PersonalitySliderScreen, BlowCandlesScreen, ShakeGiftScreen, 
  PopBalloonsScreen, DragCakeScreen, MakeWishScreen, 
  LoadingScreen, RevealScreen 
} from './screens';

const screens = [
  LandingScreen,
  MoodSelectorScreen,
  ThisOrThatScreen,
  PersonalitySliderScreen,
  BlowCandlesScreen,
  ShakeGiftScreen,
  PopBalloonsScreen,
  DragCakeScreen,
  MakeWishScreen,
  LoadingScreen,
  RevealScreen
];

function App() {
  const { activeScreen } = useStore();
  const CurrentScreen = screens[activeScreen];
  const showProgress = activeScreen > 0 && activeScreen <= 8;

  return (
    <div className="relative w-full h-full">
      {/* Progress Dots */}
      {showProgress && (
        <div className="absolute top-8 left-0 w-full flex justify-center items-center gap-2 z-50 px-4">
          {[...Array(8)].map((_, i) => (
            <div 
              key={i} 
              className={`rounded-full transition-all duration-300 ${
                i < activeScreen 
                  ? 'bg-primary w-3 h-3' 
                  : 'bg-surface-container-highest w-2 h-2'
              }`}
            />
          ))}
        </div>
      )}

      {/* Screens */}
      <AnimatePresence mode="wait">
        <CurrentScreen key={activeScreen} />
      </AnimatePresence>
    </div>
  );
}

export default App;
