# Persona

A news newsletter that you set up entirely by talking to a chatbot. EPITECH project.

## What it does

There is no interface. You chat with Persona: it creates your account, saves the topics you follow and the hour you want your news, then emails you a personalised newsletter every day, with links and short summaries from several sources. You can also add your own RSS feeds, check your settings, unsubscribe or delete your account from the chat.

## How it is built

The project is a set of n8n workflows running with Docker Compose:

- **Chatbot**: the single entry point, which decides what to do with each message
- **Auth**: registration and login, handled step by step without any AI
- **Persona**: builds one newsletter (fetch feeds, filter, let the AI pick and summarise stories, send the email)
- **Check source**: validates an RSS link before saving it
- **Schedule**: runs every hour and sends the newsletters that are due
- **Unsubscribe**: the link at the bottom of every email

The feed catalogue contains 841 RSS feeds grouped into 66 themes. Two small local models run in Ollama: one writes the newsletter, the other runs the chat agent.

## Design choices

- **Rules before the AI.** Login, sending, adding a source and requests about other accounts are handled by plain rules, so the model cannot be talked into skipping them.
- **The AI never chooses whose data it touches.** Database tools take the user id from the session, never from the model.
- **Passwords never reach the model.**
- **Limits everywhere**: 20 messages per hour, a 15-minute lock after 5 wrong passwords, SSRF checks on submitted feeds.
- **Nothing leaves the machine**: the models run locally, and test emails go to Mailpit.

## Stack

- n8n
- Ollama (Llama 3.2, Qwen 2.5)
- PostgreSQL
- Docker Compose
- RSS, Mailpit
