import React from 'react';

const CoinButton = ({ onClick }) => {
  return (
    <div style={{ margin: '40px' }}>
      <button 
        onClick={onClick} 
        style={{ 
          background: 'none', 
          border: 'none', 
          cursor: 'pointer',
          transition: 'transform 0.1s active' 
        }}
        onMouseDown={(e) => e.currentTarget.style.transform = 'scale(0.95)'}
        onMouseUp={(e) => e.currentTarget.style.transform = 'scale(1.1)'}
      >
        <img 
          src="https://mario.wiki.gallery/images/8/8a/NSMBU_Coin_Sprite.png" 
          alt="Mario Coin" 
          style={{ width: '300px', height: 'auto' }} 
        />
      </button>
      <p style={{ fontWeight: 'bold',color:'yellow' }}>Wario Coin Clicker</p>
    </div>
  );
};

export default CoinButton;