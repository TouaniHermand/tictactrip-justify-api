import type { Request, Response, NextFunction } from "express"
import { ApiError } from "../types"

// Middleware de gestion centralisée des erreurs
// Intercepte toutes les erreurs et les formate de manière cohérente
export const errorHandler = (err: Error, req: Request, res: Response, next: NextFunction) => {
  // Si c'est une erreur ApiError personnalisée, utilise son code de statut
  if (err instanceof ApiError) {
    return res.status(err.statusCode).json({
      error: err.message,
    })
  }

  // Pour toutes les autres erreurs, renvoie 500 Internal Server Error
  console.error("Erreur non gérée:", err)
  return res.status(500).json({
    error: "Une erreur interne est survenue",
  })
}
