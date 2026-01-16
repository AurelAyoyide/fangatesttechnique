# FANGA - Back-Office de Gestion des Stations

Projet réalisé pour le test technique Fanga. J'ai voulu faire un back-office simple, clair et efficace pour gérer les stations de batteries électriques.

---

## Instructions de lancement

**Prérequis**
- Node.js (18 ou +)
- npm

**Installation**
```bash
npm install
```

**Lancement**
```bash
npm run dev
```

L'appli tourne sur [http://localhost:5173](http://localhost:5173)

---

## Choix techniques

- **React 18** : Pour la rapidité et la simplicité
- **TypeScript** : Pour éviter les bugs bêtes
- **Vite** : Pour le dev ultra rapide
- **Redux Toolkit** : Pour gérer l'état global (stations, filtres...)
- **Tailwind CSS + DaisyUI** : Pour un design propre sans se prendre la tête
- **React Router v6** : Pour la navigation entre pages

---

## Fonctionnalités

- Liste de toutes les stations
- Détail d'une station
- Mise en maintenance d'une station
- Responsive (mobile/tablette/desktop)
- Recherche en temps réel
- Filtrage par statut
- Tri par nombre de batteries
- Skeleton loader au chargement
- Composants réutilisables (Badge, Button, Input...)
- Design minimaliste inspiré Apple
- Gestion des cas où il n'y a aucun résultat

---

## Améliorations possibles

Si je devais continuer ou bosser en équipe, voilà ce que je ferais :

- Ajouter des tests unitaires (Jest, React Testing Library)
- Mieux gérer les erreurs (messages clairs, retry, etc)
- Authentification (connexion, droits sur la maintenance)
- Optimiser le rendu pour les très longues listes
- Améliorer l'accessibilité (navigation clavier, ARIA...)
- Préparer l'appli pour plusieurs langues

---

## Réponse à la question finale

**Comment ferais-tu évoluer ce back-office pour gérer 1 000 stations en temps réel ?**

Franchement, avec 1 000 stations, il faut penser à la perf et au temps réel. Voilà comment je m'y prendrais :

- **Virtualisation** : J'utiliserais un truc comme `react-window` pour n'afficher que ce qu'on voit à l'écran, sinon le navigateur va ramer.
- **Pagination côté serveur** : Charger les stations par page, pas tout d'un coup.
- **WebSocket/SSE** : Pour recevoir les changements en direct (statut, batteries) sans recharger la page.
- **Normalisation Redux** : Avec `createEntityAdapter` pour que les updates soient rapides.
- **RTK Query** : Pour gérer le cache et les requêtes réseau sans prise de tête.
- **Alertes et monitoring** : Mettre en avant les stations en panne ou critiques, et pouvoir filtrer facilement.

Je ne maîtrise pas tout à fond (surtout la partie backend temps réel), mais je sais que c'est ce qu'il faudrait creuser pour scaler proprement. Et bien sûr, il faudrait tester en conditions réelles pour voir où ça coince vraiment.

---

## Structure du projet

```
src/
├── app/              # Redux (store, hooks)
├── components/       # Composants réutilisables
├── features/         # Logique métier (stations)
├── pages/            # Pages principales
├── router/           # Routing
└── types/            # Types TypeScript
```

---

## Auteur

Aurel AYOYIDE - Test technique Fanga, janvier 2026

