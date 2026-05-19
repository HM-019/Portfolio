# 💼 Job Aggregator

Full-stack job and internship aggregation platform designed for students and junior developers.

The platform centralizes real-world job offers from the WeLoveDevs API, provides advanced filtering and secure authentication, and simplifies job discovery through personalized dashboards and intelligent data processing.

## 🏗️ Architecture

The project follows a modular microservice-inspired architecture:

- **Frontend**  
  Responsive web interface built with HTML, CSS and JavaScript

- **Backend API**  
  Node.js REST API handling authentication, offers, users, and admin management

- **AI Service**  
  Flask-based microservice using Argos Translate for lightweight local NLP translation features

- **Database Layer**  
  MySQL database storing users, offers, statistics, and saved jobs

- **Data Pipeline**  
  Python scraping and preprocessing system collecting and normalizing job offers from the WeLoveDevs API

## 🚀 Features

- Job aggregation from external APIs
- JWT authentication system
- Advanced filtering & search
- AI-powered translation service
- Personalized dashboards
- Admin management interface
- Secure REST API architecture
- Dockerized full-stack deployment
