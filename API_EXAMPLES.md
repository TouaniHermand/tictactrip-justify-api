# Exemples d'utilisation de l'API

Ce document contient des exemples pratiques pour utiliser l'API Text Justify.

## Exemples avec cURL

### 1. Obtenir un token

```bash
curl -X POST http://localhost:3000/api/token \
  -H "Content-Type: application/json" \
  -d '{"email":"foo@bar.com"}'
```

**Réponse :**
```json
{
  "token": "a1b2c3d4e5f6789..."
}
```

### 2. Justifier un texte court

```bash
curl -X POST http://localhost:3000/api/justify \
  -H "Authorization: Bearer VOTRE_TOKEN" \
  -H "Content-Type: text/plain" \
  -d "Longtemps, je me suis couché de bonne heure."
```

**Réponse :**
```
Longtemps, je me suis couché de bonne heure.
```

### 3. Justifier un texte long

```bash
curl -X POST http://localhost:3000/api/justify \
  -H "Authorization: Bearer VOTRE_TOKEN" \
  -H "Content-Type: text/plain" \
  -d "Longtemps, je me suis couché de bonne heure. Parfois, à peine ma bougie éteinte, mes yeux se fermaient si vite que je n'avais pas le temps de me dire: Je m'endors. Et, une demi-heure après, la pensée qu'il était temps de chercher le sommeil m'éveillait; je voulais poser le volume que je croyais avoir dans les mains et souffler ma lumière."
```

**Réponse :**
```
Longtemps,  je  me  suis  couché  de  bonne heure. Parfois, à peine ma bougie
éteinte, mes yeux se fermaient si vite que je n'avais pas le temps de me dire:
Je  m'endors.  Et,  une  demi-heure après, la pensée qu'il était temps de
chercher  le  sommeil  m'éveillait;  je  voulais  poser  le volume que je
croyais avoir dans les mains et souffler ma lumière.
```

### 4. Vérifier le rate limit

```bash
curl -X POST http://localhost:3000/api/justify \
  -H "Authorization: Bearer VOTRE_TOKEN" \
  -H "Content-Type: text/plain" \
  -d "Test rate limit" \
  -v
```

**Headers de réponse :**
```
X-RateLimit-Limit: 80000
X-RateLimit-Remaining: 79997
X-RateLimit-Reset: 2026-01-07T23:59:59.999Z
```

## Exemples avec JavaScript/Node.js

### Utilisation avec fetch

```javascript
// 1. Obtenir un token
async function getToken(email) {
  const response = await fetch('http://localhost:3000/api/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email })
  });
  const data = await response.json();
  return data.token;
}

// 2. Justifier du texte
async function justifyText(token, text) {
  const response = await fetch('http://localhost:3000/api/justify', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'text/plain'
    },
    body: text
  });
  
  // Récupérer les headers de rate limit
  const limit = response.headers.get('X-RateLimit-Limit');
  const remaining = response.headers.get('X-RateLimit-Remaining');
  const reset = response.headers.get('X-RateLimit-Reset');
  
  console.log(`Rate Limit: ${remaining}/${limit} mots restants`);
  console.log(`Reset: ${reset}`);
  
  return await response.text();
}

// Utilisation
const token = await getToken('test@example.com');
const justified = await justifyText(token, 'Longtemps, je me suis couché de bonne heure.');
console.log(justified);
```

### Utilisation avec axios

```javascript
const axios = require('axios');

const API_URL = 'http://localhost:3000';

// 1. Obtenir un token
async function getToken(email) {
  const response = await axios.post(`${API_URL}/api/token`, { email });
  return response.data.token;
}

// 2. Justifier du texte
async function justifyText(token, text) {
  try {
    const response = await axios.post(`${API_URL}/api/justify`, text, {
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'text/plain'
      }
    });
    
    console.log('Rate Limit Info:');
    console.log(`  Limit: ${response.headers['x-ratelimit-limit']}`);
    console.log(`  Remaining: ${response.headers['x-ratelimit-remaining']}`);
    console.log(`  Reset: ${response.headers['x-ratelimit-reset']}`);
    
    return response.data;
  } catch (error) {
    if (error.response?.status === 402) {
      console.error('Limite quotidienne dépassée!');
      console.error(error.response.data.error);
    } else if (error.response?.status === 401) {
      console.error('Token invalide ou manquant');
    }
    throw error;
  }
}

// Utilisation
(async () => {
  const token = await getToken('test@example.com');
  const text = 'Longtemps, je me suis couché de bonne heure.';
  const justified = await justifyText(token, text);
  console.log(justified);
})();
```

## Exemples avec Python

```python
import requests

API_URL = "http://localhost:3000"

# 1. Obtenir un token
def get_token(email):
    response = requests.post(
        f"{API_URL}/api/token",
        json={"email": email}
    )
    return response.json()["token"]

# 2. Justifier du texte
def justify_text(token, text):
    response = requests.post(
        f"{API_URL}/api/justify",
        data=text,
        headers={
            "Authorization": f"Bearer {token}",
            "Content-Type": "text/plain"
        }
    )
    
    if response.status_code == 402:
        print("Limite quotidienne dépassée!")
        print(response.json()["error"])
        return None
    
    # Afficher les infos de rate limit
    print(f"Rate Limit: {response.headers.get('X-RateLimit-Remaining')}/{response.headers.get('X-RateLimit-Limit')}")
    
    return response.text

# Utilisation
if __name__ == "__main__":
    token = get_token("test@example.com")
    text = "Longtemps, je me suis couché de bonne heure."
    justified = justify_text(token, text)
    print(justified)
```

## Gestion des erreurs

### Erreur 400 - Bad Request

```bash
# Email manquant
curl -X POST http://localhost:3000/api/token \
  -H "Content-Type: application/json" \
  -d '{}'
```

**Réponse :**
```json
{
  "error": "Email requis"
}
```

### Erreur 401 - Unauthorized

```bash
# Token manquant
curl -X POST http://localhost:3000/api/justify \
  -H "Content-Type: text/plain" \
  -d "Test sans token"
```

**Réponse :**
```json
{
  "error": "Token manquant ou format invalide"
}
```

### Erreur 402 - Payment Required

```bash
# Limite dépassée (après 80 000 mots)
curl -X POST http://localhost:3000/api/justify \
  -H "Authorization: Bearer VOTRE_TOKEN" \
  -H "Content-Type: text/plain" \
  -d "Encore du texte..."
```

**Réponse :**
```json
{
  "error": "Limite quotidienne dépassée. Vous avez utilisé 80005/80000 mots. 0 mots restants aujourd'hui."
}
```

## Script de test complet

```bash
#!/bin/bash

API_URL="http://localhost:3000"

echo "=== Test de l'API Text Justify ==="
echo

# 1. Obtenir un token
echo "1. Obtention d'un token..."
TOKEN_RESPONSE=$(curl -s -X POST $API_URL/api/token \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com"}')

TOKEN=$(echo $TOKEN_RESPONSE | jq -r '.token')
echo "Token obtenu: ${TOKEN:0:20}..."
echo

# 2. Justifier un texte court
echo "2. Justification d'un texte court..."
curl -s -X POST $API_URL/api/justify \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: text/plain" \
  -d "Longtemps, je me suis couché de bonne heure."
echo
echo

# 3. Justifier un texte long
echo "3. Justification d'un texte long..."
TEXT="Longtemps, je me suis couché de bonne heure. Parfois, à peine ma bougie éteinte, mes yeux se fermaient si vite que je n'avais pas le temps de me dire: Je m'endors. Et, une demi-heure après, la pensée qu'il était temps de chercher le sommeil m'éveillait."

curl -s -X POST $API_URL/api/justify \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: text/plain" \
  -d "$TEXT"
echo
echo

# 4. Vérifier le rate limit
echo "4. Vérification du rate limit..."
curl -s -i -X POST $API_URL/api/justify \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: text/plain" \
  -d "Test" | grep "X-RateLimit"
echo

echo "=== Tests terminés ==="
```

Sauvegardez ce script dans `test-api.sh`, rendez-le exécutable avec `chmod +x test-api.sh`, puis lancez-le avec `./test-api.sh`.
