import React, { useState, useEffect } from 'react';
function Tache({ tache, onBasculer, onSupprimer }) {
  return <li className={'tache' + (tache.terminee ? ' terminee' : '')}>
    <input type="checkbox" checked={tache.terminee} onChange={() => onBasculer(tache.id)} aria-label={'Terminer ' + tache.titre} />
    <span className="titre">{tache.titre}</span>
    <button className="danger" onClick={() => onSupprimer(tache.id)}>Supprimer</button>
  </li>;
}
export default Tache;
