import { Router, type Request, type Response } from "express"
import { generateToken } from "../utils/auth"
import { ApiError } from "../types"

// Crée un router Express pour les routes d'authentification
export const tokenRouter = Router()

// POST /api/token
// Génère un token unique pour un email donné
tokenRouter.post("/token", (req: Request, res: Response, next) => {
  try {
    // Récupère l'email depuis le body de la requête
    const { email } = req.body

    // Validation : vérifie que l'email est présent
    if (!email) {
      throw new ApiError("Email requis", 400)
    }

    // Validation basique du format email avec regex
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      throw new ApiError("Format email invalide", 400)
    }

    // Génère un token unique pour cet email
    const token = generateToken(email)

    // Retourne le token au client
    res.json({ token })
  } catch (error) {
    // Passe l'erreur au middleware de gestion des erreurs
    next(error)
  }
})
