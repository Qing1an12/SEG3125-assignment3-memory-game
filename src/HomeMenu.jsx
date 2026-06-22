import React from 'react';

function HomeMenu({ startGame, theme, setTheme }) {
  // Generate an array of the first 6 images based on the active theme
  const fileExt = theme === 'memes' ? 'gif' : 'png';
  const scrollImages = [1, 2, 3, 4, 5, 6].map(num => `/${theme}/${theme}${num}.${fileExt}`);

  return (
    <div className="home-menu">
      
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
          {/* Duplicated group for the seamless infinite loop */}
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

      {/* HEADER SECTION */}
      <div className="header-container">
        
        {/* Title */}
        <div className="title-wrapper">
          <div className="pattern-bg-block"></div>
          <div className="title-bg-block"></div>
          <div className="title-outline-block"></div>
          <h1 className="title-text">Meowmory</h1>
        </div>

        {/* Theme Toggle */}
        <div className="theme-toggle">
          <img src="/nerdy_cat.png" alt="Nerdy Cat" className="nerdy-cat" />
          <button className="toggle-btn" onClick={() => setTheme(theme === 'cat' ? 'memes' : 'cat')}>
            {theme === 'cat' ? 'I want' + '\n' + 'cat memes' : 'I want ' + '\n' + 'cute cats'}
          </button>
        </div>
      </div>

      {/* LEVEL SELECTION SECTION */}
      <div className="level-section">
        
        {/* The 2x2 Background Grid */}
        <div className="shapes-grid">
          <div className="shape-yellow"></div>
          <div className="shape-light-yellow"></div>
        </div>

        {/* Clickable Cats */}
        <div className="level-cats-container">
          <div className="level-item" onClick={() => startGame('standard')}>
            <img src="/white_cat.png" alt="White Ceramic Cat" className="level-cat" />
            <h2>Standard</h2>
            <p>3x4 grid</p>
          </div>

          <div className="level-item" onClick={() => startGame('hard')}>
            <img src="/black_cat.png" alt="Black Ceramic Cat" className="level-cat" />
            <h2>Hard</h2>
            <p>4x6 grid</p>
          </div>
        </div>
      </div>
      
      {/* BOTTOM DECORATIVE BAR */}
      <div className="bottom-pattern-bar"></div>

    </div>
  );
}

export default HomeMenu;