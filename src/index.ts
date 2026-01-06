import express from "express"
import cors from "cors"
import { tokenRouter } from "./routes/token"
import { justifyRouter } from "./routes/justify"
import { errorHandler } from "./middleware/errorHandler"

// Crée une instance de l'application Express
const app = express()

// Port du serveur (utilise la variable d'environnement ou 3000 par défaut)
const PORT = process.env.PORT || 3000

// Middleware CORS : permet les requêtes cross-origin
app.use(cors())

// Middleware pour parser le JSON dans les requêtes
app.use(express.json())

// Middleware pour parser le texte brut (text/plain) dans les requêtes
// C'est nécessaire pour l'endpoint /api/justify qui reçoit du texte brut
app.use(express.text({ type: "text/plain" }))

// Route racine pour vérifier que l'API fonctionne
app.get("/", (req, res) => {
  res.json({
    message: "Text Justify API",
    endpoints: {
      token: "POST /api/token",
      justify: "POST /api/justify",
    },
  })
})

// Monte le router pour l'authentification sur /api/token
app.use("/api", tokenRouter)

// Monte le router pour la justification sur /api/justify
app.use("/api", justifyRouter)

// Middleware de gestion des erreurs (doit être à la fin)
app.use(errorHandler)

// Démarre le serveur
app.listen(PORT, () => {
  console.log(`🚀 Serveur démarré sur le port ${PORT}`)
  console.log(`📝 POST /api/token pour obtenir un token`)
  console.log(`✍️  POST /api/justify pour justifier du texte`)
})

// Exporte l'app pour les tests
export default app
