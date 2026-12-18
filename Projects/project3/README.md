# Job Aggregator

A platform that gathers internship and job offers for students and junior developers. EPITECH project.

## What it does

Offers are collected from the WeLoveDevs API and shown in one place. You can create an account, filter and search the offers, save the ones you like and follow them from your dashboard. Admins manage users and offers.

## Architecture

- **Front-end**: HTML, CSS and JavaScript
- **API**: a Node.js and Express REST API for login, offers, users and admin tools, with JWT authentication
- **Database**: MySQL for users, offers, saved jobs and statistics
- **Data pipeline**: a Python script that collects the offers and normalises them before they are stored
- **Translation**: a small Flask service that translates offers locally with Argos Translate

Everything runs with Docker.

## Stack

- Node.js, Express
- MySQL
- Python, Flask, Argos Translate
- HTML / CSS / JavaScript
- Docker
