# Utilise l'image officielle Node.js 18
FROM node:18-alpine

# Définit le répertoire de travail
WORKDIR /app

# Copie les fichiers de dépendances
COPY package*.json ./

# Installe les dépendances
RUN npm ci --only=production

# Copie le code source
COPY . .

# Build le projet TypeScript
RUN npm run build

# Expose le port (sera overridé par la plateforme en production)
EXPOSE 3000

# Définit les variables d'environnement par défaut
ENV NODE_ENV=production
ENV PORT=3000

# Commande de démarrage
CMD ["npm", "start"]
