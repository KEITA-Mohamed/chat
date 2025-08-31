# Utilise la dernière version LTS de Node.js
FROM node:lts

# Crée un dossier pour l'application
WORKDIR /usr/src/app

# Copie les fichiers de package pour installer les dépendances
COPY package*.json ./

# Installe les dépendances
RUN npm install

# Copie le reste de l'application
COPY . .

# Expose le port (adapte selon ton app)
EXPOSE 3000

# Commande de démarrage (adapte selon ton app)
CMD [ "npm", "run", "dev" ]
