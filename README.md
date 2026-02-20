<<<<<<< HEAD
# iut-project

## Présentation
API HapiJS (TP final) avec gestion des utilisateurs, authentification JWT, bibliothèque de films,
favoris, notifications email et export CSV par "message broker".

## Installation
```bash
npm install
```

## Démarrage
```bash
npm start
```

## Migrations
Les migrations sont lancées automatiquement au démarrage (SQLite). Le fichier de DB est `user.db`.

## Variables d'environnement
- `JWT_SECRET` : secret pour signer les JWT
- `SMTP_HOST` : hôte SMTP
- `SMTP_PORT` : port SMTP (ex: 587)
- `SMTP_USER` : utilisateur SMTP
- `SMTP_PASS` : mot de passe SMTP
- `SMTP_FROM` : email expéditeur

Si aucune config SMTP n'est fournie, l'app utilisera un compte de test Ethereal.

## Endpoints principaux
### Public
- `POST /user` : créer un utilisateur (envoie un mail de bienvenue)
- `POST /user/login` : retourne un JWT

### Auth (JWT)
- `GET /users`
- `PATCH /user/{id}`
- `DELETE /user/{id}`
- `GET /movies`
- `GET /movies/{id}`
- `POST /movies/{id}/favorite`
- `DELETE /movies/{id}/favorite`
- `GET /movies/favorites`

### Admin (JWT scope admin)
- `POST /movies`
- `PATCH /movies/{id}`
- `DELETE /movies/{id}`
- `POST /movies/export` (export CSV envoyé par mail)

## Compte admin
Par défaut, les utilisateurs sont créés avec `role = user`.
Pour tester les routes admin, passez un utilisateur en `admin` dans la DB SQLite (fichier `user.db`).

## Swagger
Accès à `http://localhost:3000/documentation`.
Cliquez sur "Authorize" et utilisez `Bearer <token>`.
=======
# R6.05_Projet
>>>>>>> f05fb815f8a8b2994485ff6156f7c36ff06156d2
