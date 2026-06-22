# TP2 - Docker Compose : stack multi-services

Petite appli decoupee en 3 services (un frontend, une API Node.js et une base
PostgreSQL), plus Adminer pour visualiser la base. Le but du TP est d'ecrire le
docker-compose.yml qui lance tout ensemble, fait communiquer les services et
garde les donnees.

> Le detail (choix techniques, verifications, reponses a l'enonce) est dans
> **reponses.txt**.

## Services

| Service  | Role                                  | Accessible sur         |
|----------|---------------------------------------|------------------------|
| frontend | Page web (Nginx)                      | http://localhost:8080  |
| api      | API Node.js (lit/ecrit dans la base)  | http://localhost:3000  |
| database | PostgreSQL                            | interne (non expose)   |
| adminer  | Interface web pour la base            | http://localhost:8081  |

## Pre-requis

- Docker
- Docker Compose

## Configuration

Avant de lancer, creer le fichier `.env` a partir du modele :

```bash
cp .env.example .env
```

Puis mettre un mot de passe dans `.env` (variable `DB_PASSWORD`).

## Lancer le projet

```bash
docker compose up --build
```

Puis :
- Frontend : http://localhost:8080
- API : http://localhost:3000/health (doit repondre {"status":"ok"})
- Adminer : http://localhost:8081

Pour arreter : `docker compose down` (les donnees sont gardees grace au volume).

## Connexion Adminer

- Systeme : PostgreSQL
- Serveur : database
- Utilisateur : tp2user
- Mot de passe : la valeur de DB_PASSWORD du .env
- Base : tp2db
