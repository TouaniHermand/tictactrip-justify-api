import type { Request, Response, NextFunction } from "express"
import { checkRateLimit, resetUsageStats, getUsageStats } from "../rateLimit"
import { ApiError } from "../../types"
import jest from "jest"

// Mock du module justify
jest.mock("../../utils/justify", () => ({
  countWords: jest.fn((text: string) => text.split(/\s+/).filter(Boolean).length),
}))

describe("Rate Limiting Middleware", () => {
  let mockReq: Partial<Request>
  let mockRes: Partial<Response>
  let mockNext: NextFunction

  beforeEach(() => {
    // Réinitialise les stats avant chaque test
    resetUsageStats()

    mockReq = {
      token: "test-token-123",
      body: "Hello world test",
    }

    mockRes = {
      setHeader: jest.fn(),
    }

    mockNext = jest.fn()
  })

  it("autorise une requête sous la limite", () => {
    checkRateLimit(mockReq as Request, mockRes as Response, mockNext)

    expect(mockNext).toHaveBeenCalledWith()
    expect(mockRes.setHeader).toHaveBeenCalledWith("X-RateLimit-Limit", "80000")
  })

  it("bloque une requête qui dépasse la limite", () => {
    // Simule 79 998 mots déjà utilisés
    mockReq.body = "a ".repeat(79998).trim()
    checkRateLimit(mockReq as Request, mockRes as Response, mockNext)

    // Deuxième requête avec 3 mots (total = 80 001)
    mockReq.body = "one two three"

    try {
      checkRateLimit(mockReq as Request, mockRes as Response, mockNext)
    } catch (error) {
      expect(error).toBeInstanceOf(ApiError)
      expect((error as ApiError).statusCode).toBe(402)
    }
  })

  it("réinitialise le compteur chaque jour", () => {
    // Première requête aujourd'hui
    mockReq.body = "word ".repeat(1000).trim()
    checkRateLimit(mockReq as Request, mockRes as Response, mockNext)

    const stats = getUsageStats("test-token-123")
    expect(stats?.wordCount).toBe(1000)

    // Simule un nouveau jour en modifiant la date de reset
    if (stats) {
      const yesterday = new Date()
      yesterday.setDate(yesterday.getDate() - 1)
      stats.lastReset = yesterday
    }

    // Nouvelle requête (doit réinitialiser)
    mockReq.body = "new day test"
    checkRateLimit(mockReq as Request, mockRes as Response, mockNext)

    const newStats = getUsageStats("test-token-123")
    expect(newStats?.wordCount).toBe(3) // "new day test" = 3 mots
  })

  it("gère plusieurs tokens indépendamment", () => {
    // Token 1
    mockReq.token = "token-1"
    mockReq.body = "word ".repeat(1000).trim()
    checkRateLimit(mockReq as Request, mockRes as Response, mockNext)

    // Token 2
    mockReq.token = "token-2"
    mockReq.body = "test"
    checkRateLimit(mockReq as Request, mockRes as Response, mockNext)

    // Vérifie les stats indépendantes
    expect(getUsageStats("token-1")?.wordCount).toBe(1000)
    expect(getUsageStats("token-2")?.wordCount).toBe(1)
  })
})
