import { Router, type Request, type Response } from "express"
import { authenticateToken } from "../middleware/auth"
import { checkRateLimit } from "../middleware/rateLimit"
import { justifyText } from "../utils/justify"

// Crée un router Express pour les routes de justification
export const justifyRouter = Router()

// POST /api/justify
// Justifie le texte reçu avec authentification et rate limiting
justifyRouter.post(
  "/justify",
  // Middleware 1 : Vérifie le token d'authentification
  authenticateToken,
  // Middleware 2 : Vérifie le rate limit (80 000 mots/jour)
  checkRateLimit,
  // Handler principal de la route
  (req: Request, res: Response) => {
    // Le texte brut est dans req.body (grâce à express.text())
    const text = req.body

    // Vérifie que du texte a été envoyé
    if (!text || typeof text !== "string") {
      return res.status(400).json({ error: "Texte requis" })
    }

    // Justifie le texte sur 80 caractères par ligne
    const justifiedText = justifyText(text)

    // Retourne le texte justifié avec le Content-Type text/plain
    res.type("text/plain").send(justifiedText)
  },
)
