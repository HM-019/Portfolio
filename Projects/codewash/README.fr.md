# CodeWash

Reprendre un jeu éducatif que personne ne pouvait modifier sans risque. Projet EPITECH, en équipe.

## Contexte

Le jeu est un ensemble de mini-jeux éducatifs sur le thème de Minecraft (calcul, lecture au micro, quiz), développé avec React et Vite, avec une version bureau sous Electron. Il avait été entièrement « vibe-codé » par une personne qui n'est pas développeuse. Notre mission : le stabiliser, le nettoyer et le documenter, sans changer son comportement actuel.

## Les tests d'abord

Il n'y avait ni tests ni CI. Avant de toucher au code, nous avons écrit des tests de caractérisation qui figent le comportement existant. Il y en a aujourd'hui près de 500, avec des seuils de couverture et une seule commande `npm run check` (lint, formatage, tests, build) qui doit passer avant de fusionner une pull request.

## Refactorisation

- Le fichier principal est passé d'environ 1 500 lignes à environ 470, découpé en hooks, services et un dossier par mini-jeu
- Un registre de dette technique de 41 entrées, une matrice des risques et un plan ; chaque pull request de refactorisation renvoie à l'entrée qu'elle traite
- Six ADR (architecture decision records), un runbook, un guide d'architecture et un guide pour ajouter un mini-jeu

## Nouvelles fonctionnalités

- Traduction en anglais et en français
- Six thèmes
- Un quiz basé sur Open Trivia DB, avec des questions de secours hors ligne
- Une fenêtre de signalement de bug qui peut joindre une capture d'écran
- Un exécutable Windows portable construit avec Electron

## Technologies

- React, Vite, Tailwind CSS
- Electron
- Vitest, ESLint, Prettier
- GitHub
