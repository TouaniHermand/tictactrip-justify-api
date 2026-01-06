import request from "supertest"
import app from "../index"

describe("API Integration Tests", () => {
  let token: string

  describe("POST /api/token", () => {
    it("génère un token pour un email valide", async () => {
      const response = await request(app).post("/api/token").send({
        email: "test@example.com",
      })

      expect(response.status).toBe(200)
      expect(response.body).toHaveProperty("token")
      expect(typeof response.body.token).toBe("string")
      expect(response.body.token.length).toBeGreaterThan(0)

      // Sauvegarde le token pour les tests suivants
      token = response.body.token
    })

    it("retourne le même token pour le même email", async () => {
      const response1 = await request(app).post("/api/token").send({
        email: "same@example.com",
      })

      const response2 = await request(app).post("/api/token").send({
        email: "same@example.com",
      })

      expect(response1.body.token).toBe(response2.body.token)
    })

    it("rejette une requête sans email", async () => {
      const response = await request(app).post("/api/token").send({})

      expect(response.status).toBe(400)
      expect(response.body).toHaveProperty("error")
    })

    it("rejette un email invalide", async () => {
      const response = await request(app).post("/api/token").send({
        email: "invalid-email",
      })

      expect(response.status).toBe(400)
      expect(response.body.error).toContain("invalide")
    })
  })

  describe("POST /api/justify", () => {
    beforeAll(async () => {
      // Obtient un token pour les tests
      const response = await request(app).post("/api/token").send({
        email: "justify-test@example.com",
      })
      token = response.body.token
    })

    it("justifie un texte simple", async () => {
      const text = "Longtemps, je me suis couché de bonne heure."

      const response = await request(app)
        .post("/api/justify")
        .set("Authorization", `Bearer ${token}`)
        .set("Content-Type", "text/plain")
        .send(text)

      expect(response.status).toBe(200)
      expect(response.type).toBe("text/plain")
      expect(typeof response.text).toBe("string")
    })

    it("justifie un texte long sur plusieurs lignes", async () => {
      const text =
        "Longtemps, je me suis couché de bonne heure. Parfois, à peine ma bougie éteinte, mes yeux se fermaient si vite que je n'avais pas le temps de me dire: Je m'endors. Et, une demi-heure après, la pensée qu'il était temps de chercher le sommeil m'éveillait."

      const response = await request(app)
        .post("/api/justify")
        .set("Authorization", `Bearer ${token}`)
        .set("Content-Type", "text/plain")
        .send(text)

      expect(response.status).toBe(200)

      // Vérifie que le texte est sur plusieurs lignes
      const lines = response.text.split("\n")
      expect(lines.length).toBeGreaterThan(1)

      // Vérifie que chaque ligne (sauf la dernière) fait 80 caractères
      for (let i = 0; i < lines.length - 1; i++) {
        expect(lines[i].length).toBe(80)
      }

      // La dernière ligne doit faire moins de 80 caractères
      expect(lines[lines.length - 1].length).toBeLessThanOrEqual(80)
    })

    it("inclut les headers de rate limiting", async () => {
      const response = await request(app)
        .post("/api/justify")
        .set("Authorization", `Bearer ${token}`)
        .set("Content-Type", "text/plain")
        .send("Test rate limiting headers")

      expect(response.headers["x-ratelimit-limit"]).toBe("80000")
      expect(response.headers["x-ratelimit-remaining"]).toBeDefined()
      expect(response.headers["x-ratelimit-reset"]).toBeDefined()
    })

    it("rejette une requête sans token", async () => {
      const response = await request(app).post("/api/justify").set("Content-Type", "text/plain").send("Test sans token")

      expect(response.status).toBe(401)
      expect(response.body.error).toContain("Token")
    })

    it("rejette une requête avec un token invalide", async () => {
      const response = await request(app)
        .post("/api/justify")
        .set("Authorization", "Bearer invalid-token-xyz")
        .set("Content-Type", "text/plain")
        .send("Test token invalide")

      expect(response.status).toBe(401)
      expect(response.body.error).toContain("invalide")
    })

    it("rejette une requête sans texte", async () => {
      const response = await request(app)
        .post("/api/justify")
        .set("Authorization", `Bearer ${token}`)
        .set("Content-Type", "text/plain")
        .send("")

      expect(response.status).toBe(400)
      expect(response.body.error).toContain("Texte")
    })
  })

  describe("Rate Limiting", () => {
    it("bloque après 80 000 mots", async () => {
      // Génère un nouveau token pour ce test
      const tokenResponse = await request(app).post("/api/token").send({
        email: "ratelimit-test@example.com",
      })
      const testToken = tokenResponse.body.token

      // Envoie un texte de 80 000 mots (presque la limite)
      const largeText = "word ".repeat(79995).trim()

      const response1 = await request(app)
        .post("/api/justify")
        .set("Authorization", `Bearer ${testToken}`)
        .set("Content-Type", "text/plain")
        .send(largeText)

      expect(response1.status).toBe(200)

      // Envoie encore 10 mots (dépasse la limite)
      const smallText = "one two three four five six seven eight nine ten"

      const response2 = await request(app)
        .post("/api/justify")
        .set("Authorization", `Bearer ${testToken}`)
        .set("Content-Type", "text/plain")
        .send(smallText)

      expect(response2.status).toBe(402) // Payment Required
      expect(response2.body.error).toContain("Limite")
    }, 10000) // Timeout de 10s pour ce test
  })

  describe("GET /", () => {
    it("retourne les informations de l'API", async () => {
      const response = await request(app).get("/")

      expect(response.status).toBe(200)
      expect(response.body).toHaveProperty("message")
      expect(response.body).toHaveProperty("endpoints")
      expect(response.body.endpoints).toHaveProperty("token")
      expect(response.body.endpoints).toHaveProperty("justify")
    })
  })
})
