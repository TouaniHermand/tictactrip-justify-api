<<<<<<< HEAD
# Text Justify API

API REST pour justifier du texte avec authentification par token et rate limiting.

## Fonctionnalités

- Justification de texte sur 80 caractères par ligne
- Authentification par token unique
- Rate limiting : 80 000 mots par jour par token
- Erreur 402 Payment Required si la limite est dépassée
- Tests unitaires et d'intégration avec couverture de code
- Code TypeScript avec typage strict

## Architecture

```
src/
├── index.ts                 # Point d'entrée de l'application
├── types/                   # Types TypeScript
│   └── index.ts
├── middleware/              # Middlewares Express
│   ├── auth.ts             # Authentification par token
│   ├── errorHandler.ts     # Gestion centralisée des erreurs
│   └── rateLimit.ts        # Rate limiting (80k mots/jour)
├── routes/                  # Routes de l'API
│   ├── token.ts            # POST /api/token
│   └── justify.ts          # POST /api/justify
└── utils/                   # Utilitaires
    ├── auth.ts             # Génération et vérification de tokens
    └── justify.ts          # Algorithme de justification
```

## Installation

### Prérequis

- Node.js 18+ et npm

### Installation des dépendances

```bash
npm install
```

### Variables d'environnement

Créez un fichier `.env` à la racine du projet :

```env
PORT=3000
```

## Utilisation

### Développement

```bash
npm run dev
```

Le serveur démarre sur `http://localhost:3000`

### Build et production

```bash
npm run build
npm start
```

### Tests

```bash
# Exécuter les tests
npm test

# Tests en mode watch
npm run test:watch

# Tests avec couverture
npm test -- --coverage
```

### Linting

```bash
npm run lint
```

## API Endpoints

### 1. Obtenir un token

**Endpoint :** `POST /api/token`

**Body (JSON) :**
```json
{
  "email": "foo@bar.com"
}
```

**Réponse :**
```json
{
  "token": "a1b2c3d4e5f6..."
}
```

**Codes de statut :**
- `200` : Token généré avec succès
- `400` : Email manquant ou format invalide

### 2. Justifier un texte

**Endpoint :** `POST /api/justify`

**Headers :**
```
Authorization: Bearer <token>
Content-Type: text/plain
```

**Body (text/plain) :**
```
Longtemps, je me suis couché de bonne heure. Parfois, à peine ma bougie éteinte, mes yeux se fermaient si vite que je n'avais pas le temps de me dire: Je m'endors.
```

**Réponse (text/plain) :**
```
Longtemps,  je  me  suis  couché  de  bonne heure. Parfois, à peine ma bougie
éteinte, mes yeux se fermaient si vite que je n'avais pas le temps de me dire:
Je m'endors.
```

**Headers de réponse :**
- `X-RateLimit-Limit` : Limite quotidienne (80000)
- `X-RateLimit-Remaining` : Mots restants
- `X-RateLimit-Reset` : Date/heure de réinitialisation

**Codes de statut :**
- `200` : Texte justifié avec succès
- `400` : Texte manquant
- `401` : Token manquant ou invalide
- `402` : Limite de mots dépassée (Payment Required)

## Algorithme de justification

L'algorithme de justification fonctionne en 3 étapes :

1. **Découpage** : Le texte est découpé en mots individuels
2. **Regroupement** : Les mots sont regroupés en lignes de maximum 80 caractères
3. **Justification** : Les espaces sont distribués uniformément entre les mots (sauf pour la dernière ligne qui reste alignée à gauche)

### Exemple de distribution des espaces

Pour une ligne de 3 mots nécessitant 10 espaces au total :
- 2 gaps entre les mots (n-1 gaps pour n mots)
- 10 ÷ 2 = 5 espaces par gap
- Résultat : `mot1     mot2     mot3`

Si la division n'est pas exacte, les espaces supplémentaires sont ajoutés de gauche à droite.

## Rate Limiting

- **Limite** : 80 000 mots par jour par token
- **Réinitialisation** : Chaque jour à minuit
- **Stockage** : En mémoire (pour la production, utiliser Redis)
- **Erreur** : 402 Payment Required si dépassement

## Déploiement

### Déploiement sur Render

1. Créez un compte sur [Render](https://render.com)

2. Créez un nouveau Web Service :
   - Connectez votre repository GitHub
   - Build Command : `npm install && npm run build`
   - Start Command : `npm start`
   - Environment : Node

3. Ajoutez les variables d'environnement dans le dashboard Render

### Déploiement sur Heroku

```bash
# Installer le CLI Heroku
heroku login

# Créer une application
heroku create text-justify-api

# Déployer
git push heroku main

# Ouvrir l'application
heroku open
```

### Déploiement sur Railway

1. Créez un compte sur [Railway](https://railway.app)
2. Créez un nouveau projet depuis GitHub
3. Railway détecte automatiquement Node.js et build le projet
4. L'URL publique est générée automatiquement

### Déploiement sur Vercel (API Routes)

```bash
# Installer Vercel CLI
npm i -g vercel

# Déployer
vercel
```

## Structure des commits

Les commits suivent la convention Conventional Commits :

- `feat:` Nouvelle fonctionnalité
- `fix:` Correction de bug
- `docs:` Documentation
- `test:` Tests
- `refactor:` Refactoring
- `chore:` Tâches de maintenance

## Licence

MIT
=======
# tictactrip-justify-api
>>>>>>> 3fb1e126ce0a0f3f1f74ab4165081cdf97745bec
