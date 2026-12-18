# CineBot

A chatbot that recommends films and series. EPITECH project (ELIZA).

## What it does

You describe what you feel like watching, in your own words, and CineBot answers with suggestions and a short reason for each one. It works on a web page and as a Discord bot.

## How it works

CineBot uses retrieval-augmented generation (RAG). The film and series data is turned into embeddings; for each question, the closest titles are retrieved first, then LLaMA 3.2 writes the answer from them. This keeps the suggestions tied to real titles instead of letting the model invent them.

The model runs locally through Ollama.

## Architecture

- **Web page**: HTML, CSS and JavaScript
- **API**: a Flask server that handles retrieval and generation
- **Discord bot**: a Python bot that calls the same API
- **Data**: several film datasets, indexed with LlamaIndex

The whole project starts with Docker.

## Stack

- Python, Flask
- LlamaIndex
- Ollama, LLaMA 3.2
- HTML / CSS / JavaScript
- Docker
