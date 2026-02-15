import React from 'react';

const Stats = ({ coins, productionAuto,clickValue }) => {
  return (
    <div className="stats-container">
        <div style={{ background: '#f0f0f0', padding: '15px', borderRadius: '10px', display: 'inline-block' }}>
      <h2 style={{ fontSize: '30px', color: '#d4af37' }}>{Math.floor(coins)} 🪙</h2>
      <div style={{ display: 'flex', gap: '20px', justifyContent: 'center' }}>
        <p>Production auto: <strong>{productionAuto}</strong>/sec</p>
        <p>Valeur du clic: <strong>{clickValue}</strong></p>
        </div>
        </div>
      <h2>{Math.floor(coins)} 🪙 Pièces</h2>
      <p>Production : <strong>{productionAuto}</strong> coins / sec</p>
      <p>Revenus : <strong>{productionAuto * 60}</strong> coins / min</p>
    </div>
  );
};

export default Stats;