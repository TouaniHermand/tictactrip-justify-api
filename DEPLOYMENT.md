# Guide de Déploiement

Ce document explique comment déployer l'API Text Justify sur différentes plateformes.

## Plateformes recommandées

### 1. Render (Recommandé)

**Avantages :**
- Gratuit pour commencer
- Support natif de Node.js
- Configuration simple
- HTTPS automatique
- Logs en temps réel

**Étapes :**

1. Créez un compte sur [render.com](https://render.com)

2. Dans le dashboard, cliquez sur "New +" → "Web Service"

3. Connectez votre repository GitHub

4. Configuration :
   - **Name** : `text-justify-api`
   - **Environment** : `Node`
   - **Build Command** : `npm install && npm run build`
   - **Start Command** : `npm start`
   - **Plan** : Free

5. Variables d'environnement (optionnel) :
   - `PORT` est automatiquement défini par Render

6. Cliquez sur "Create Web Service"

7. Votre API sera disponible sur : `https://text-justify-api.onrender.com`

### 2. Railway

**Avantages :**
- Déploiement ultra-rapide
- Configuration automatique
- Free tier généreux
- Support PostgreSQL/Redis si nécessaire

**Étapes :**

1. Créez un compte sur [railway.app](https://railway.app)

2. Cliquez sur "New Project" → "Deploy from GitHub repo"

3. Sélectionnez votre repository

4. Railway détecte automatiquement Node.js et configure tout

5. Votre API est déployée en quelques secondes

6. Cliquez sur "Settings" → "Generate Domain" pour obtenir une URL publique

### 3. Fly.io

**Avantages :**
- Infrastructure moderne
- Déploiement global
- Free tier disponible

**Étapes :**

1. Installez Fly CLI :
```bash
curl -L https://fly.io/install.sh | sh
```

2. Authentifiez-vous :
```bash
fly auth login
```

3. Créez l'application :
```bash
fly launch
```

4. Suivez les instructions interactives

5. Déployez :
```bash
fly deploy
```

### 4. Heroku

**Étapes :**

1. Installez Heroku CLI :
```bash
npm install -g heroku
```

2. Authentifiez-vous :
```bash
heroku login
```

3. Créez l'application :
```bash
heroku create text-justify-api
```

4. Déployez :
```bash
git push heroku main
```

5. Ouvrez l'application :
```bash
heroku open
```

## Configuration post-déploiement

### Vérification

Testez que l'API fonctionne :

```bash
# Remplacez YOUR_URL par l'URL de votre déploiement
curl https://YOUR_URL.com/

# Devrait retourner :
{
  "message": "Text Justify API",
  "endpoints": {
    "token": "POST /api/token",
    "justify": "POST /api/justify"
  }
}
```

### Test complet

```bash
# 1. Obtenir un token
TOKEN=$(curl -X POST https://YOUR_URL.com/api/token \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com"}' \
  | jq -r '.token')

# 2. Justifier du texte
curl -X POST https://YOUR_URL.com/api/justify \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: text/plain" \
  -d "Longtemps, je me suis couché de bonne heure. Parfois, à peine ma bougie éteinte, mes yeux se fermaient si vite que je n'avais pas le temps de me dire: Je m'endors."
```

## Monitoring

### Logs

**Render :**
```bash
# Dans le dashboard Render, onglet "Logs"
```

**Railway :**
```bash
# Dans le dashboard Railway, onglet "Deployments" → "View Logs"
```

**Heroku :**
```bash
heroku logs --tail
```

### Health Check

Ajoutez un endpoint de health check si nécessaire :

```typescript
app.get("/health", (req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() })
})
```

## Améliorations pour la production

### 1. Utiliser Redis pour le stockage

Actuellement, les tokens et statistiques sont stockés en mémoire. Pour la production, utilisez Redis :

```bash
npm install redis
```

```typescript
import { createClient } from 'redis'

const redis = createClient({
  url: process.env.REDIS_URL
})

await redis.connect()
```

### 2. Ajouter des logs structurés

```bash
npm install winston
```

### 3. Ajouter un rate limiting global

```bash
npm install express-rate-limit
```

### 4. Configuration CORS en production

```typescript
app.use(cors({
  origin: process.env.ALLOWED_ORIGINS?.split(',') || '*'
}))
```

## Troubleshooting

### L'application ne démarre pas

1. Vérifiez les logs de déploiement
2. Assurez-vous que `npm run build` fonctionne localement
3. Vérifiez que le `PORT` est correctement configuré

### Erreur 502/503

1. Vérifiez que l'application écoute sur le bon port (`process.env.PORT`)
2. Augmentez le timeout si nécessaire

### Tests échouent en CI

1. Ajoutez un fichier `.github/workflows/test.yml` pour GitHub Actions
2. Configurez les variables d'environnement dans les secrets
