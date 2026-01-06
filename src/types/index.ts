// Types TypeScript pour l'application

// Représente un utilisateur avec son email et token
export interface User {
  email: string
  token: string
}

// Statistiques d'utilisation pour le rate limiting
export interface UsageStats {
  wordCount: number // Nombre de mots utilisés
  lastReset: Date // Date de la dernière réinitialisation (minuit)
}

// Structure pour stocker les données d'utilisation par token
export interface TokenUsage {
  [token: string]: UsageStats
}

// Erreur personnalisée pour l'API
export class ApiError extends Error {
  constructor(
    message: string,
    public statusCode: number,
  ) {
    super(message)
    this.name = "ApiError"
  }
}
