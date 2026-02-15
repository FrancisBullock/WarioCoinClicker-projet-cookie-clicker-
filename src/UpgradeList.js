import React from 'react';

const UpgradeList = ({ upgrades, coins, onBuy }) => {
  return (
    <div style={{ marginTop: '30px' }}>
      <h3>Upgrade Shop</h3>
      {upgrades.map((up) => {
       
        return (
          <div key={up.id}>
            <span>{up.name} - {up.currentCost} 🪙</span>
            <button 
              disabled={coins < up.currentCost} 
              onClick={() => onBuy(up.id)}
            >
              Acheter
            </button>
          </div>
        );
      })}
    </div>
  );
};

export default UpgradeList;