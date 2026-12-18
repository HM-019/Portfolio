# CodeWash

Taking over an educational game that nobody could safely change. EPITECH project, team project.

## Context

The game is a Minecraft-themed set of mini-games for learning (maths, reading with the microphone, quizzes), built with React and Vite, with an Electron desktop version. It had been entirely "vibe-coded" by someone who is not a developer. Our brief: stabilise it, clean it up and document it, without breaking how it behaves today.

## Tests first

There were no tests and no CI. Before touching anything, we wrote characterisation tests that lock in the current behaviour. There are now close to 500 of them, with coverage thresholds and a single `npm run check` (lint, format, tests, build) that must pass before any pull request is merged.

## Refactoring

- The main file went from about 1,500 lines to about 470, split into hooks, services and one folder per mini-game
- A technical debt register with 41 entries, a risk matrix and a plan; every refactoring pull request refers to the entry it addresses
- Six architecture decision records, a runbook, an architecture guide and a guide for adding a new mini-game

## New features

- English and French translation
- Six themes
- A quiz based on Open Trivia DB, with offline fallback questions
- A bug report dialog that can attach a screenshot
- A portable Windows executable built with Electron

## Stack

- React, Vite, Tailwind CSS
- Electron
- Vitest, ESLint, Prettier
- GitHub
