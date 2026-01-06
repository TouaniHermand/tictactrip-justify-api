import type { Request, Response, NextFunction } from "express"
import { verifyToken } from "../utils/auth"
import { ApiError } from "../types"

// Étend le type Request pour ajouter la propriété token
declare global {
  namespace Express {
    interface Request {
      token?: string
    }
  }
}

// Middleware d'authentification
// Vérifie que le token dans le header Authorization est valide
export const authenticateToken = (req: Request, res: Response, next: NextFunction) => {
  try {
    // Récupère le header Authorization
    const authHeader = req.headers.authorization

    // Vérifie que le header existe et commence par "Bearer "
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      throw new ApiError("Token manquant ou format invalide", 401)
    }

    // Extrait le token après "Bearer "
    const token = authHeader.substring(7)

    // Vérifie que le token est valide
    if (!verifyToken(token)) {
      throw new ApiError("Token invalide", 401)
    }

    // Stocke le token dans req pour les middlewares suivants
    req.token = token

    // Passe au middleware suivant
    next()
  } catch (error) {
    next(error)
  }
}
