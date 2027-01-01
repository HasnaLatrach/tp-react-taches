import React, { useState, useEffect } from 'react';
function Filtres({ filtre, onFiltrer }) {
  return <div className="filtres">{[['toutes', 'Toutes'], ['actives', 'Actives'], ['terminees', 'Terminées']].map(([valeur, libelle]) =>
    <button key={valeur} className={filtre === valeur ? 'actif' : ''} onClick={() => onFiltrer(valeur)}>{libelle}</button>)}</div>;
}
export default Filtres;
