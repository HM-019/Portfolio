# CineBot

Un chatbot qui recommande des films et des séries. Projet EPITECH (ELIZA).

## Ce qu'il fait

Vous décrivez ce que vous avez envie de regarder, avec vos propres mots, et CineBot répond avec des suggestions et une courte raison pour chacune. Il fonctionne sur une page web et comme bot Discord.

## Fonctionnement

CineBot utilise la génération augmentée par la recherche (RAG). Les données de films et de séries sont transformées en embeddings ; pour chaque question, les titres les plus proches sont d'abord récupérés, puis LLaMA 3.2 rédige la réponse à partir d'eux. Les suggestions restent ainsi liées à de vrais titres au lieu d'être inventées par le modèle.

Le modèle tourne en local avec Ollama.

## Architecture

- **Page web** : HTML, CSS et JavaScript
- **API** : un serveur Flask qui gère la recherche et la génération
- **Bot Discord** : un bot Python qui appelle la même API
- **Données** : plusieurs jeux de données de films, indexés avec LlamaIndex

L'ensemble se lance avec Docker.

## Technologies

- Python, Flask
- LlamaIndex
- Ollama, LLaMA 3.2
- HTML / CSS / JavaScript
- Docker
