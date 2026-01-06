import crypto from "crypto"

// Stockage en mémoire des tokens générés (email -> token)
// En production, utiliser une base de données comme Redis
const tokenStore = new Map<string, string>()

// Génère un token unique pour un email
// Si l'email a déjà un token, retourne le même
export const generateToken = (email: string): string => {
  // Vérifie si l'email a déjà un token
  const existingToken = tokenStore.get(email)
  if (existingToken) {
    return existingToken
  }

  // Génère un token aléatoire de 32 octets en hexadécimal
  // crypto.randomBytes génère des bytes aléatoires cryptographiquement sûrs
  const token = crypto.randomBytes(32).toString("hex")

  // Stocke le mapping email -> token
  tokenStore.set(email, token)

  return token
}

// Vérifie si un token existe dans le store
export const verifyToken = (token: string): boolean => {
  // Parcourt tous les tokens stockés
  for (const storedToken of tokenStore.values()) {
    if (storedToken === token) {
      return true
    }
  }
  return false
}
