# Objectifs et contraintes

## Objectifs du projet
- Centraliser des offres d’emploi/stage tech accessibles via API WeLoveDevs.
- Permettre une recherche, un filtrage et une comparaison efficaces.
- Offrir un dashboard analytique (répartition par localisation, salaire, type de contrat…).
- Implémenter une IA légère (extraction de données clés ou recommandation d'offres) pour aider au tri.
- Assurer un haut niveau d’accessibilité (WCAG AA) et de sécurité.

## Hypothèses issues des interviews
- La dispersion des offres est le principal irritant.
- Voir des statistiques motive et rassure les utilisateurs.
- Une vérification humaine (admin) rassure sur la qualité des annonces.

## Contraintes
- **Source obligatoire** : WeLoveDevs, avec un rate limit de 1 req/s.
- **Périmètre Project** : le produit doit fonctionner localement (Docker) et se concentrer sur un flux candidat principal + un back-office admin.
- **Modèle IA** : léger (<500 Mo), inférence <5s par offre, pas de fine-tuning au démarrage.
- **Temps** : 1 mois

## Critères de réussite
- Un utilisateur peut créer un compte, lancer une recherche manuelle et voir les offres.
- Il peut filtrer et trier les résultats avec une réponse rapide.
- Le dashboard affiche au moins un graphique basé sur les données réelles.
- L’IA produit une aide visible sur la page dashboard (ex. recommandations)
- 3 flux respectent WCAG AA (registration, offer search, offer details).