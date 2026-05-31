import { createContext, useContext, useState } from 'react';

const StoreContext = createContext();

export const useStore = () => useContext(StoreContext);

export const StoreProvider = ({ children }) => {
  const [activeScreen, setActiveScreen] = useState(0);
  
  const [selectedMood, setSelectedMood] = useState(null);
  const [thisOrThatChoice, setThisOrThatChoice] = useState(null);
  const [sliderValue, setSliderValue] = useState(50);
  const [wishText, setWishText] = useState('');
  
  // TODO: Replace with the birthday person's real name before sharing
  const [birthdayPersonName] = useState("Your Friend's Name");
  
  // TODO: Replace with a real photo URL or implement a file input
  // on the LandingScreen to let you upload a photo before starting
  const [birthdayPersonPhoto, setBirthdayPersonPhoto] = useState("/birthday-person.png");

  const nextScreen = () => setActiveScreen((prev) => Math.min(prev + 1, 10));
  const prevScreen = () => setActiveScreen((prev) => Math.max(prev - 1, 0));
  const goToScreen = (index) => setActiveScreen(index);

  return (
    <StoreContext.Provider
      value={{
        activeScreen,
        nextScreen,
        prevScreen,
        goToScreen,
        selectedMood,
        setSelectedMood,
        thisOrThatChoice,
        setThisOrThatChoice,
        sliderValue,
        setSliderValue,
        wishText,
        setWishText,
        birthdayPersonName,
        birthdayPersonPhoto,
        setBirthdayPersonPhoto
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};
