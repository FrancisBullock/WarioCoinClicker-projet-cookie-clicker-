import React, { useState, useEffect } from 'react';
import CoinButton from './CoinButton';
import Stats from './Stats';
import UpgradeList from './UpgradeList';


const App = () => {
  
  const [coins, setCoins] = useState(0);
  
  const [upgrades, setUpgrades] = useState([
    { id: 1, name: "Mining machine", baseCost: 15, count: 0, bonus: 1,type:"passive" },
    { id: 2, name: "Waluigi help", baseCost: 100, count: 0, bonus: 2,type :"click" },
    { id: 3, name: "Golden flower", baseCost: 1100, count: 0, bonus: 20 ,type:"passive"},
  ]);
  const superClicUpgrade = upgrades.find(u => u.id === 2);
  const clickValue = 1 + (superClicUpgrade.count * superClicUpgrade.bonus);



  // Calcul de la production automatique 
  const productionAuto = upgrades
    .filter(u => u.type === "passive")
    .reduce((acc, up) => acc + (up.count * up.bonus), 0);

  // Logique du gain automatique (useEffect)
  useEffect(() => {
    const timer = setInterval(() => {
      setCoins(prevCoins => prevCoins + productionAuto);
    }, 1000);

   
    return () => clearInterval(timer);
  }, [productionAuto]);

 

  // Gère d'achat
 
  const upgradesWithPrices = upgrades.map(up => ({
  ...up,
  currentCost: Math.floor(up.baseCost * Math.pow(1.5, up.count))


  
}));
  // --- EFFETS ---

  useEffect(() => {
    const timer = setInterval(() => {
      setCoins(prev => prev + productionAuto);
    }, 1000);
    return () => clearInterval(timer);
  }, [productionAuto]);

 

  const handleCoinClick = () => {
    setCoins(coins + clickValue);
    
  };

  const buyUpgrade = (id) => {
    const upgrade = upgradesWithPrices.find(u => u.id === id);
    if (coins >= upgrade.currentCost) {
      setCoins(coins - upgrade.currentCost);
      setUpgrades(upgrades.map(u => 
        u.id === id ? { ...u, count: u.count + 1 } : u
      ));
    }
  };

  return (
    <div style={{ textAlign: 'center', fontFamily: 'Arial' }}>
      <h1>Coin Clicker</h1>
      <Stats coins={coins} productionAuto={productionAuto} />
      <CoinButton onClick={handleCoinClick} />
      <UpgradeList 
    upgrades={upgradesWithPrices} // On envoie la liste avec les prix déjà calculés
    coins={coins} 
    onBuy={buyUpgrade} 
  />
    </div>
  );
};

export default App;
