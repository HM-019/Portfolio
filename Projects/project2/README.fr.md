# TARDIS

Un tableau de bord qui analyse les retards des trains SNCF et les prédit. Projet EPITECH.

## Ce qu'il fait

TARDIS part de l'historique des données de la SNCF. Il montre comment les retards se répartissent selon les trajets et les gares, permet de comparer des trajets et estime le retard probable d'un train.

## Construction

- **Préparation des données** : nettoyage des données brutes, gestion des valeurs manquantes et création de variables avec Pandas et NumPy
- **Modèle** : un modèle de régression scikit-learn entraîné à prédire la durée d'un retard
- **Tableau de bord** : une application Streamlit avec l'analyse, les prédictions et les graphiques
- **Graphiques et carte** : répartition des retards, comparaison des trajets et carte des gares, avec Matplotlib, Seaborn et Geopy

## Technologies

- Python
- Pandas, NumPy
- Scikit-learn
- Matplotlib, Seaborn
- Streamlit
- Geopy
