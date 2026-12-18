# TARDIS

A dashboard that analyses SNCF train delays and predicts them. EPITECH project.

## What it does

TARDIS starts from historical SNCF data. It shows how delays are spread across routes and stations, lets you compare routes, and estimates how late a train is likely to be.

## How it is built

- **Data preparation**: cleaning the raw data, handling missing values and building features with Pandas and NumPy
- **Model**: a scikit-learn regression model trained to predict the length of a delay
- **Dashboard**: a Streamlit app with the analysis, the predictions and the charts
- **Charts and map**: delay distributions, route comparisons and a map of the stations, using Matplotlib, Seaborn and Geopy

## Stack

- Python
- Pandas, NumPy
- Scikit-learn
- Matplotlib, Seaborn
- Streamlit
- Geopy
