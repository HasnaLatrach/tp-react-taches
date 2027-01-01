import React, { useState, useEffect } from 'react';
import Tache from './Tache.jsx';
function ListeTaches({ taches, onBasculer, onSupprimer }) {
  if (taches.length === 0) return <p className="vide">Aucune tâche</p>;
  return <ul className="liste-taches">{taches.map(t => <Tache key={t.id} tache={t} onBasculer={onBasculer} onSupprimer={onSupprimer} />)}</ul>;
}
export default ListeTaches;
