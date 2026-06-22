import React from 'react';

function EndScreen({ goHome, theme }) {
  // Generate an array of the first 6 images based on the active theme
  const fileExt = theme === 'memes' ? 'gif' : 'png';
  const scrollImages = [1, 2, 3, 4, 5, 6].map(num => `/${theme}/${theme}${num}.${fileExt}`);

  return (
    <div className="end-screen">

      {/* --- FLOATING STARS --- */}
      <img src="/star.png" alt="star" className="floating-star star-l1" />
      <img src="/star.png" alt="star" className="floating-star star-l2" />
      
      <img src="/star.png" alt="star" className="floating-star star-r1" />
      <img src="/star.png" alt="star" className="floating-star star-r2" />
      {/* ---------------------- */}

      {/* --- SCROLLING SIDEBARS --- */}
      <div className="scroll-sidebar left-bar">
        <div className="scroll-track scroll-up">
          <div className="scroll-group">
            {scrollImages.map((src, i) => <img key={`L1-${i}`} src={src} alt="theme" className="scroll-img" />)}
          </div>
          <div className="scroll-group">
            {scrollImages.map((src, i) => <img key={`L2-${i}`} src={src} alt="theme" className="scroll-img" />)}
          </div>
        </div>
      </div>

      <div className="scroll-sidebar right-bar">
        <div className="scroll-track scroll-down">
          <div className="scroll-group">
            {scrollImages.map((src, i) => <img key={`R1-${i}`} src={src} alt="theme" className="scroll-img" />)}
          </div>
          <div className="scroll-group">
            {scrollImages.map((src, i) => <img key={`R2-${i}`} src={src} alt="theme" className="scroll-img" />)}
          </div>
        </div>
      </div>
      {/* ------------------------------- */}

      <div className="victory-graphic">
        
        {/* 1. Top-Left Yellow (Text) */}
        <div className="color-block text-yellow-block">
          <h2>You did<br/>Meowmory !</h2>
        </div>
        
        {/* 2. Bottom-Left Yellow (Now contains the Menu Link) */}
        <div className="color-block bottom-yellow-block">
           <p className="menu-link" onClick={goHome}>take me back to menu</p>
        </div>
        
        {/* 3. Center Tall Blue */}
        <div className="color-block center-blue-block"></div>

        {/* 4. Right Yellow */}
        <div className="color-block right-yellow-block"></div>

        {/* Cats sit on top of everything */}
        <img src="/kisscat.png" alt="Ceramic cats kissing" className="victory-cats" />
      </div>

      {/* Footer text pulled closer */}
      <footer className="end-footer">
        <h1>Thanks for playing</h1>
      </footer>
    </div>
  );
}

export default EndScreen;