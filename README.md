# Projet R6.05 - API & Interface Web

## Présentation
Ce projet est composé de deux parties :

- **L'API** (backend) : qui gère les utilisateurs, l'authentification JWT, les films, les favoris, l'envoi de mails et l'export CSV.
- **L'interface** (frontend) : qui permet d'utiliser toutes les fonctionnalités de l'API via une interface moderne.

## Installation

```bash
npm install
```

## Démarrage

```bash
npm start
```

## Structure du projet

- `lib/` : code source de l'API (routes, modèles, services)
- `client/` : interface web (ouvrir `index.html` dans un navigateur)
- `user.db` : base SQLite générée automatiquement (utilisateurs, films, etc.)

**À savoir :**
- Pour tester les routes admin, crée un utilisateur puis passe son rôle à `admin` directement dans la base (`user.db`).

## Endpoints principaux

### Public
- `POST /user` : créer un utilisateur (envoie un mail de bienvenue)
- `POST /user/login` : retourne un JWT

### Auth 
- `GET /users`
- `PATCH /user/{id}`
- `DELETE /user/{id}`
- `GET /movies`
- `GET /movies/{id}`
- `POST /movies/{id}/favorite`
- `DELETE /movies/{id}/favorite`
- `GET /movies/favorites`

### Admin 
- `POST /movies`
- `PATCH /movies/{id}`
- `DELETE /movies/{id}`
- `POST /movies/export` (export CSV envoyé par mail)

## Swagger

Accès à `http://localhost:3000/documentation`.
Cliquez sur "Authorize" et utilisez `Bearer <token>`.