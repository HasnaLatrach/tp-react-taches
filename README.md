# TP ReactJS – Mes tâches

LATRACH Hasna – ENSET

## Présentation

Dans ce TP, j'ai réalisé une application de gestion de tâches avec React et  Vite. Elle affiche une liste de tâches, une horloge, un compteur et des statistiques.

## Organisation du projet

Le projet se trouve dans le dossier mes-taches. J'ai séparé l'interface en composants dans src/components : Entete, Pied, Carte, Tache, ListeTaches, FormulaireAjout, Filtres, Statistiques, Compteur et Horloge.

App.jsx réunit les composants et gère l'état de la liste et du filtre. main.jsx monte l'application, index.css contient les styles et public/taches.json fournit les tâches initiales.

## Composants et données

J'ai utilisé les props pour transmettre les données aux composants. Carte reçoit un titre et son contenu avec children. ListeTaches affiche les tâches avec une clé pour chacune, et Tache présente leur état.

## État et interactions

J'ai utilisé useState pour gérer la liste et le filtre dans App. Les fonctions transmises aux composants permettent d'ajouter une tâche, de changer son état et de la supprimer.

Le formulaire est contrôlé : le titre est nettoyé avec trim, une saisie vide ne peut pas être ajoutée et le champ est vidé après l'ajout.

Les filtres affichent toutes les tâches, les tâches actives ou les tâches terminées. Les statistiques sont calculées à partir de la liste : total, terminées et restantes.

Le compteur possède des boutons +1, -1 et de remise à zéro. Le bouton -1 est désactivé lorsque la valeur atteint zéro.

## Effets

Au chargement, j'ai utilisé useEffect et fetch pour lire taches.json. L'application affiche un état de chargement ou un message d'erreur si la lecture échoue. L'effet est nettoyé pour éviter une mise à jour après le démontage.

L'horloge se met à jour chaque seconde et son intervalle est supprimé au démontage. Un autre effet met à jour le titre de l'onglet avec le nombre de tâches restantes.

## Vérification

J'ai testé le projet dans StackBlitz à partir du dépôt. J'ai vérifié dans l'aperçu le chargement des cinq tâches, l'ajout, le changement d'état et la suppression d'une tâche, le filtre Actives, le compteur et l'horloge.



## Lancement

Depuis le dossier `mes-taches`, les commandes `npm install` puis `npm run dev` permettent de lancer le projet.
