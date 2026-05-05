# 404Job / FRONTEND

Ce dossier contient la partie frontend/ du projet **Job Aggregator**, en partenariat avec **WeLoveDevs**.

---

## Objectif du projet

Concevoir et livrer une plateforme d'aggrégation d'offres d'emploi et de stage qui collecte des offres externes, normalise les données et aide les utilisateurs à prendre de meilleures décisions dans leur recherche d'emploi.

---

## Structure du dossier

```

```

---

## Stack technique

### Base du projet
- **Langage** : JavaScript + JSX
- **Gestionnaire de paquets** : npm (`package-lock.json`)

### Framework et Runtime UI

- **React** | Framework moderne et fluide - Large compatibilité avec les éléments d'accessibilité
- **React DOM** | Renderer officiel de React pour le Web (Gestion cycle de vie client / Optimisation des mises à jour) - Fiable et performant
- **Routage** : `react-roouter-dom`| Permet la gestion déclarative des routes - Protection des pages en fonction du rôle utilisateur (admin/user)
- **Gestion d'état locale** : `Hooks React` + `Context API` | Standard - Gestion d'état adaptée à chaque besoin - Pas de dépendances externes - Utilisation pour l'accessibilité

### Build / Dev Server

- **Vite** | Vitesse / Configuration minimale / Build final optimisé
- **Scripts disponibles** : `npm run dev`, `npm run preview`, `npm run build`

### Styling

- **CSS Custom** | Personnalisation maximale et libre de chaque élément et/ou composant
- **Tailwind** | Certaines classes peuvent être présentes afin d'optimiser la mise en style par des configurations déjà prédéfinies

### Communication API / Données

- **Axios** | JSON automatique, Timeout, Meilleure gestion d'erreur, Intercepteur (token jwt par exemple)

### UI/Composants tiers

- **react-slick** / **react-carousel** | Nécessaires pour certaines éléments et leur rendu

## Fonctionnalités principales

- Inscription, Connexion, Gestion de session (Users / Entreprises / Admins)
- Dashboard avec visualisation des données (Data Feature) et Output IA
- Recherche et filtrage avancé des offres
- Page détaillée d'une offre complète.
- Interface Admin (modération, gestion des utilisateurs)
- Accessibilité sur 3 flux clés
- Gestion des états
 
> D'autres fonctionnalités sont disponibles.

---

# Accesibilité

 - Respect des critères WCAG 2.1 AA sur les flux : Inscription, Recherche, Détail Offre.
 - Audit Automatisé () --- [voir docs/]

 ---

 # Lancement

> Afin de lancer la plateforme et de profiter au mieux de ce qu'elle offre, depuis la racine du dépôt avec Docker Compose vous pouvez initialiser et lancer frontend/backend/db... **en une seule commande**.
