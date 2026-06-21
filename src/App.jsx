import React, { useState } from 'react';
import HomeMenu from './HomeMenu';
import GameBoard from './GameBoard';
import EndScreen from './EndScreen';
import './index.css'; 

function App() {
  const [currentScreen, setCurrentScreen] = useState('home'); // 'home', 'game', 'end'
  const [level, setLevel] = useState('standard'); // 'standard' (3x4) or 'hard' (4x6)
  const [theme, setTheme] = useState('cat'); // 'cats' or 'memes'

  const startGame = (selectedLevel) => {
    setLevel(selectedLevel);
    setCurrentScreen('game');
  };

  const finishGame = () => {
    setCurrentScreen('end');
  };

  const goHome = () => {
    setCurrentScreen('home');
  };

  return (
    // Dynamically add 'game-bg' class when on the game screen
    <div className={`app-container ${currentScreen === 'game' ? 'game-bg' : ''}`}>
      {currentScreen === 'home' && (
        <HomeMenu 
          startGame={startGame} 
          theme={theme} 
          setTheme={setTheme} 
        />
      )}
      
      {currentScreen === 'game' && (
        <GameBoard 
          level={level} 
          theme={theme} 
          finishGame={finishGame} 
          goHome={goHome} 
        />
      )}
      
      {currentScreen === 'end' && (
        <EndScreen goHome={goHome} theme={theme} />
      )}
    </div>
  );
}

export default App;