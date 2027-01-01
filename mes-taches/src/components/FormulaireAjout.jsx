import React, { useState, useEffect } from 'react';
function FormulaireAjout({ onAjouter }) {
  const [titre, setTitre] = useState('');
  function soumettre(e) {
    e.preventDefault();
    const valeur = titre.trim();
    if (!valeur) return;
    onAjouter(valeur);
    setTitre('');
  }
  return <form className="formulaire" onSubmit={soumettre}>
    <input value={titre} onChange={e => setTitre(e.target.value)} placeholder="Nouvelle tâche" aria-label="Nouvelle tâche" />
    <button type="submit" className="principal" disabled={!titre.trim()}>Ajouter</button>
  </form>;
}
export default FormulaireAjout;
