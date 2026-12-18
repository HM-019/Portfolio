# Persona

Une newsletter d'actualités que l'on configure entièrement en discutant avec un chatbot. Projet EPITECH.

## Ce qu'elle fait

Il n'y a pas d'interface. On discute avec Persona : il crée le compte, enregistre les sujets suivis et l'heure souhaitée, puis envoie chaque jour par e-mail une newsletter personnalisée, avec des liens et de courts résumés issus de plusieurs sources. On peut aussi ajouter ses propres flux RSS, consulter ses réglages, se désabonner ou supprimer son compte depuis le chat.

## Construction

Le projet est un ensemble de workflows n8n qui tournent avec Docker Compose :

- **Chatbot** : le point d'entrée unique, qui décide quoi faire de chaque message
- **Auth** : inscription et connexion, gérées étape par étape sans IA
- **Persona** : construit une newsletter (récupération des flux, filtrage, sélection et résumé des articles par l'IA, envoi de l'e-mail)
- **Check source** : valide un lien RSS avant de l'enregistrer
- **Schedule** : s'exécute toutes les heures et envoie les newsletters prévues
- **Unsubscribe** : le lien en bas de chaque e-mail

Le catalogue contient 841 flux RSS regroupés en 66 thèmes. Deux petits modèles locaux tournent dans Ollama : l'un rédige la newsletter, l'autre fait tourner l'agent du chat.

## Choix de conception

- **Des règles avant l'IA.** La connexion, l'envoi, l'ajout d'une source et les demandes concernant d'autres comptes sont gérés par des règles simples, pour que le modèle ne puisse pas être convaincu de les contourner.
- **L'IA ne choisit jamais les données qu'elle touche.** Les outils de base de données prennent l'identifiant dans la session, jamais dans la réponse du modèle.
- **Les mots de passe n'atteignent jamais le modèle.**
- **Des limites partout** : 20 messages par heure, un blocage de 15 minutes après 5 mauvais mots de passe, des contrôles SSRF sur les flux proposés.
- **Rien ne quitte la machine** : les modèles tournent en local et les e-mails de test arrivent dans Mailpit.

## Technologies

- n8n
- Ollama (Llama 3.2, Qwen 2.5)
- PostgreSQL
- Docker Compose
- RSS, Mailpit
