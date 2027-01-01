import React, { useEffect, useState } from 'react';
import Entete from './components/Entete.jsx';
import Pied from './components/Pied.jsx';
import Carte from './components/Carte.jsx';
import Tache from './components/Tache.jsx';
import ListeTaches from './components/ListeTaches.jsx';
import FormulaireAjout from './components/FormulaireAjout.jsx';
import Filtres from './components/Filtres.jsx';
import Statistiques from './components/Statistiques.jsx';
import Compteur from './components/Compteur.jsx';
import Horloge from './components/Horloge.jsx';










export default function App() {
  const [taches, setTaches] = useState([]);
  const [filtre, setFiltre] = useState('toutes');
  const [chargement, setChargement] = useState(true);
  const [erreur, setErreur] = useState(null);
  useEffect(() => {
    let annule = false;
    fetch('/taches.json')
      .then(r => { if (!r.ok) throw new Error('Impossible de charger les tâches'); return r.json(); })
      .then(data => { if (!annule) setTaches(data); })
      .catch(e => { if (!annule) setErreur(e.message); })
      .finally(() => { if (!annule) setChargement(false); });
    return () => { annule = true; };
  }, []);
  const restantes = taches.filter(t => !t.terminee).length;
  useEffect(() => { document.title = restantes + ' tâche(s) restante(s)'; }, [restantes]);
  const ajouter = titre => setTaches(liste => [...liste, { id: Date.now(), titre, terminee: false }]);
  const basculer = id => setTaches(liste => liste.map(t => t.id === id ? { ...t, terminee: !t.terminee } : t));
  const supprimer = id => setTaches(liste => liste.filter(t => t.id !== id));
  const visibles = taches.filter(t => filtre === 'toutes' || (filtre === 'terminees' ? t.terminee : !t.terminee));
  return <div className="app">
    <Entete titre="Mes tâches" sousTitre="Organisez votre journée" />
    <main>
      <Carte titre="Horloge"><Horloge /></Carte>
      <Carte titre="Compteur"><Compteur /></Carte>
      <Carte titre="Mes tâches">
        {chargement ? <p>Chargement...</p> : erreur ? <p className="erreur">{erreur}</p> : <>
          <FormulaireAjout onAjouter={ajouter} />
          <Filtres filtre={filtre} onFiltrer={setFiltre} />
          <ListeTaches taches={visibles} onBasculer={basculer} onSupprimer={supprimer} />
        </>}
      </Carte>
      <Carte titre="Statistiques"><Statistiques taches={taches} /></Carte>
    </main>
    <Pied auteur="Hasna Latrach" />
  </div>;
}

