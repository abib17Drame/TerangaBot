FROM node:20-slim

# Installation des dépendances système nécessaires (si besoins futurs de Sharp/Baileys)
RUN apt-get update && apt-get install -y \
    python3 \
    make \
    g++ \
    && rm -rf /var/lib/apt/lists/*

WORKDIR /app

# Copie des fichiers de dépendances
COPY package*.json ./

# Installation des dépendances (clean install)
RUN npm ci --only=production

# Copie du reste du code source
COPY . .

# Création des dossiers pour les volumes
RUN mkdir -p logs auth_info_baileys

CMD ["node", "index.js"]
