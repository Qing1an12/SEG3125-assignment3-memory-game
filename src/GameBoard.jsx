import React, { useState, useEffect } from 'react';

function GameBoard({ level, theme, finishGame, goHome }) {
  const rows = level === 'standard' ? 3 : 4;
  const cols = level === 'standard' ? 4 : 6;
  const totalCards = rows * cols;

  const [cards, setCards] = useState([]); 
  const [flippedIndices, setFlippedIndices] = useState([]);
  const [matchedIndices, setMatchedIndices] = useState([]);

  useEffect(() => {
    const pairsNeeded = totalCards / 2;
    const initialDeck = [];

    for (let i = 1; i <= pairsNeeded; i++) {
      const fileExtension = theme === 'memes' ? 'gif' : 'png';
      initialDeck.push(`/${theme}/${theme}${i}.${fileExtension}`);
    }

    const shuffledDeck = [...initialDeck, ...initialDeck]
      .sort(() => Math.random() - 0.5)
      .map((src, index) => ({ id: index, src }));

    setCards(shuffledDeck);
    setFlippedIndices([]);
    setMatchedIndices([]);
  }, [level, theme, totalCards]);

  useEffect(() => {
    if (flippedIndices.length === 2) {
      const [firstIndex, secondIndex] = flippedIndices;
      
      if (cards[firstIndex].src === cards[secondIndex].src) {
        setMatchedIndices((prev) => [...prev, firstIndex, secondIndex]);
        setFlippedIndices([]);
      } else {
        const timer = setTimeout(() => {
          setFlippedIndices([]);
        }, 1000);
        return () => clearTimeout(timer);
      }
    }
  }, [flippedIndices, cards]);

  useEffect(() => {
    if (matchedIndices.length === totalCards && totalCards > 0) {
      setTimeout(() => {
        finishGame();
      }, 800); 
    }
  }, [matchedIndices, totalCards, finishGame]);

  const handleCardClick = (index) => {
    if (
      flippedIndices.length < 2 && 
      !flippedIndices.includes(index) && 
      !matchedIndices.includes(index)
    ) {
      setFlippedIndices((prev) => [...prev, index]);
    }
  };

  return (
    <div className="game-screen">
      
      {/* Left Sidebar - Pinned to the left */}
      <aside className="left-sidebar">
        <div className="left-pattern-box"></div>
        <h2 className="vertical-text">{level.toUpperCase()} LEVEL</h2>
      </aside>

      {/* Completed Cards Box */}
      <div className="score-box">
        <h1 className="score-number">{matchedIndices.length}</h1>
        <p className="score-text">Cards<br/>Matched</p>
      </div>

      {/* Center Game Board wrapped */}
      <div className="board-wrapper">
        <img src="/star.png" alt="Star Deco" className="star-deco star-top" />
        <img src="/star.png" alt="Star Deco" className="star-deco star-bottom" />
        
        <main className={`grid-container ${level}-level`} style={{ gridTemplateColumns: `repeat(${cols}, 1fr)` }}>
          {cards.map((card, index) => {
            const isFlipped = flippedIndices.includes(index);
            const isMatched = matchedIndices.includes(index);
            const isRevealed = isFlipped || isMatched;
            
            return (
              <div 
                key={card.id} 
                className={`card ${isMatched ? 'matched' : isFlipped ? 'flipped' : ''}`}
                onClick={() => handleCardClick(index)}
              >
                <img 
                  src={isRevealed ? card.src : "/questionmark.png"} 
                  alt={isRevealed ? "Card Image" : "Hidden"} 
                />
              </div>
            );
          })}
        </main>
      </div>

      {/* Right Sidebar - Ellie and Text grouped */}
      <aside className="right-sidebar">
        <div className="return-home" onClick={goHome}>
          <p>Click <span className="highlight">Ellie</span><br/>To go back<br/>to the Menu!</p>
        </div>
        
        <div className="ellie-wrapper" onClick={goHome}>
          <div className="ellie-bg-box"></div>
          <img src="/Ellie_art.png" alt="Ellie the cat" className="ellie-img" />
        </div>
      </aside>

      {/* TEST BUTTON */}
      <button className="test-button" onClick={finishGame}>
        test button: to result
      </button>

    </div>
  );
}

export default GameBoard;