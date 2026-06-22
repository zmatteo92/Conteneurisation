# TP1 - Reparer une image Docker cassee

On part du Dockerfile d'une petite app Node.js ecrit par un developpeur junior.
L'image build et l'app marche, mais le Dockerfile n'est pas propre pour la prod
(secrets en dur, image trop lourde, cache mal utilise, container en root...).

Le but : trouver les problemes, les expliquer, puis reecrire le Dockerfile sans
toucher au code de l'app.

> Le detail des problemes, des corrections et des verifications est dans
> **reponses.txt**.

## Stack

- Node.js
- Docker

## Lancer le projet

Pre-requis : Docker installe et Docker Desktop lance.

```bash
docker build -t tp1:corrige .
docker run --rm -p 3000:3000 tp1:corrige
```

Puis ouvrir http://localhost:3000 (Ctrl + C pour arreter).

## Resultat

Image de 186 Mo (< 200 Mo), sans secrets, qui tourne avec l'utilisateur node.
Tous les criteres du TP sont remplis (voir reponses.txt).
