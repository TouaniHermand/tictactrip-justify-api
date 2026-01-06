import { generateToken, verifyToken } from "../auth"

describe("Auth Utils", () => {
  describe("generateToken", () => {
    it("génère un token unique", () => {
      const token = generateToken("test@example.com")

      expect(typeof token).toBe("string")
      expect(token.length).toBeGreaterThan(0)
    })

    it("retourne le même token pour le même email", () => {
      const email = "same@example.com"
      const token1 = generateToken(email)
      const token2 = generateToken(email)

      expect(token1).toBe(token2)
    })

    it("génère des tokens différents pour des emails différents", () => {
      const token1 = generateToken("user1@example.com")
      const token2 = generateToken("user2@example.com")

      expect(token1).not.toBe(token2)
    })
  })

  describe("verifyToken", () => {
    it("vérifie un token valide", () => {
      const token = generateToken("verify@example.com")
      const isValid = verifyToken(token)

      expect(isValid).toBe(true)
    })

    it("rejette un token invalide", () => {
      const isValid = verifyToken("invalid-token-xyz-123")

      expect(isValid).toBe(false)
    })

    it("rejette un token vide", () => {
      const isValid = verifyToken("")

      expect(isValid).toBe(false)
    })
  })
})
