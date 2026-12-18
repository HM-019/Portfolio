# Job Aggregator

Une plateforme qui rassemble des offres de stage et d'emploi pour les étudiants et les développeurs juniors. Projet EPITECH.

## Ce qu'elle fait

Les offres sont récupérées depuis l'API WeLoveDevs et affichées au même endroit. On peut créer un compte, filtrer et rechercher les offres, enregistrer celles qui intéressent et les suivre depuis son tableau de bord. Les administrateurs gèrent les utilisateurs et les offres.

## Architecture

- **Front-end** : HTML, CSS et JavaScript
- **API** : une API REST Node.js et Express pour la connexion, les offres, les utilisateurs et l'administration, avec authentification JWT
- **Base de données** : MySQL pour les utilisateurs, les offres, les favoris et les statistiques
- **Pipeline de données** : un script Python qui récupère les offres et les normalise avant de les enregistrer
- **Traduction** : un petit service Flask qui traduit les offres en local avec Argos Translate

L'ensemble tourne avec Docker.

## Technologies

- Node.js, Express
- MySQL
- Python, Flask, Argos Translate
- HTML / CSS / JavaScript
- Docker
