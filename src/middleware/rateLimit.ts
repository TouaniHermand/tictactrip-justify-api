import type { Request, Response, NextFunction } from "express"
import { ApiError } from "../types"
import type { TokenUsage } from "../types"
import { countWords } from "../utils/justify"

// Limite de mots par jour par token
const DAILY_WORD_LIMIT = 80000

// Stockage en mémoire des statistiques d'utilisation par token
// En production, utiliser Redis pour la persistence
const usageStore: TokenUsage = {}

/**
 * Middleware de rate limiting basé sur le nombre de mots
 * Limite : 80 000 mots par jour par token
 * Erreur : 402 Payment Required si dépassé
 */
export const checkRateLimit = (req: Request, res: Response, next: NextFunction) => {
  try {
    // Récupère le token depuis req (ajouté par le middleware authenticateToken)
    const token = req.token
    if (!token) {
      throw new ApiError("Token manquant", 401)
    }

    // Récupère le texte à justifier
    const text = req.body
    if (!text || typeof text !== "string") {
      throw new ApiError("Texte requis", 400)
    }

    // Compte le nombre de mots dans le texte
    const wordCount = countWords(text)

    // Récupère ou initialise les statistiques pour ce token
    const now = new Date()
    let usage = usageStore[token]

    // Si pas de statistiques ou si le jour a changé, réinitialise
    if (!usage || !isSameDay(usage.lastReset, now)) {
      usage = {
        wordCount: 0,
        lastReset: getStartOfDay(now),
      }
      usageStore[token] = usage
    }

    // Vérifie si l'ajout de ces mots dépasserait la limite
    if (usage.wordCount + wordCount > DAILY_WORD_LIMIT) {
      // Calcule combien de mots sont encore disponibles
      const remainingWords = Math.max(0, DAILY_WORD_LIMIT - usage.wordCount)

      throw new ApiError(
        `Limite quotidienne dépassée. Vous avez utilisé ${usage.wordCount}/${DAILY_WORD_LIMIT} mots. ${remainingWords} mots restants aujourd'hui.`,
        402, // 402 Payment Required
      )
    }

    // Incrémente le compteur de mots
    usage.wordCount += wordCount

    // Ajoute des headers pour informer le client
    res.setHeader("X-RateLimit-Limit", DAILY_WORD_LIMIT.toString())
    res.setHeader("X-RateLimit-Remaining", (DAILY_WORD_LIMIT - usage.wordCount).toString())
    res.setHeader("X-RateLimit-Reset", getEndOfDay(now).toISOString())

    // Continue vers le handler de la route
    next()
  } catch (error) {
    next(error)
  }
}

/**
 * Vérifie si deux dates sont le même jour
 */
const isSameDay = (date1: Date, date2: Date): boolean => {
  return (
    date1.getFullYear() === date2.getFullYear() &&
    date1.getMonth() === date2.getMonth() &&
    date1.getDate() === date2.getDate()
  )
}

/**
 * Retourne le début de la journée (minuit) pour une date donnée
 */
const getStartOfDay = (date: Date): Date => {
  const start = new Date(date)
  start.setHours(0, 0, 0, 0)
  return start
}

/**
 * Retourne la fin de la journée (23:59:59) pour une date donnée
 */
const getEndOfDay = (date: Date): Date => {
  const end = new Date(date)
  end.setHours(23, 59, 59, 999)
  return end
}

/**
 * Fonction utilitaire pour réinitialiser les statistiques (utile pour les tests)
 */
export const resetUsageStats = (token?: string) => {
  if (token) {
    delete usageStore[token]
  } else {
    // Réinitialise tout
    Object.keys(usageStore).forEach((key) => delete usageStore[key])
  }
}

/**
 * Fonction utilitaire pour obtenir les statistiques (utile pour les tests)
 */
export const getUsageStats = (token: string) => {
  return usageStore[token]
}
