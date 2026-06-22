# image node mais en version alpine pour que ce soit plus leger
FROM node:18-alpine

WORKDIR /app

# on copie d'abord package.json pour profiter du cache docker
# comme ca npm install se relance pas a chaque modif du code
COPY package*.json ./
RUN npm install --omit=dev

# maintenant on copie le reste du code
COPY . .
RUN npm run build

# le dossier /app est a root, on le donne a node sinon l'app
# peut pas creer le dossier data quand elle demarre
RUN chown -R node:node /app

# on passe en user node pour pas tourner en root
USER node

EXPOSE 3000
CMD ["node", "dist/index.js"]
