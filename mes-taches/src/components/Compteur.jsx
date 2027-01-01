import React, { useState, useEffect } from 'react';
function Compteur() {
  const [valeur, setValeur] = useState(0);
  return <div><p className="valeur-compteur">{valeur}</p><div className="ligne">
    <button disabled={valeur === 0} onClick={() => setValeur(v => Math.max(0, v - 1))}>-1</button>
    <button className="principal" onClick={() => setValeur(v => v + 1)}>+1</button>
    <button onClick={() => setValeur(0)}>Réinitialiser</button>
  </div></div>;
}
export default Compteur;
