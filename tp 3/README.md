# TP3 - Conteneurisation de TaskFlow

TaskFlow est une petite appli de gestion de taches : on ajoute des taches, on
les coche quand elles sont faites, on les supprime. Les donnees sont stockees
dans Redis. Le but du TP est de conteneuriser le tout pour lancer la stack
complete avec une seule commande, sans rien installer d'autre que Docker.

> Le detail (choix techniques, reponses a l'enonce) est dans **reponses.txt**.

## Services

| Service  | Image          | Role                          | Accessible sur        |
|----------|----------------|-------------------------------|-----------------------|
| frontend | nginx:alpine   | Page web (gestion des taches) | http://localhost:8080 |
| backend  | node:20-alpine | API REST                      | http://localhost:3001 |
| cache    | redis:7-alpine | Stockage des taches           | interne (non expose)  |

Le backend joint Redis via le nom de service "cache" sur le reseau Docker.
Redis n'est pas accessible depuis la machine.

## Pre-requis

- Docker
- Docker Compose

## Configuration

```bash
cp .env.example .env
```

## Lancer

```bash
docker compose up --build
docker compose ps     # les 3 services doivent etre Up
```

Puis ouvrir http://localhost:8080 et gerer ses taches.
Healthcheck du backend : http://localhost:3001/health

Arreter : `docker compose down` (les taches sont gardees grace au volume Redis).

## API du backend

| Methode | Route        | Role                |
|---------|--------------|---------------------|
| GET     | /health      | Etat du service     |
| GET     | /tasks       | Liste des taches    |
| POST    | /tasks       | Ajouter une tache   |
| PATCH   | /tasks/:id   | Cocher / decocher   |
| DELETE  | /tasks/:id   | Supprimer une tache |
