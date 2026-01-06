import { justifyText, countWords } from "../justify"

describe("justifyText", () => {
  it("justifie un texte simple", () => {
    const input =
      "Longtemps, je me suis couché de bonne heure. Parfois, à peine ma bougie éteinte, mes yeux se fermaient si vite que je n'avais pas le temps de me dire: Je m'endors."
    const result = justifyText(input)

    // Vérifie que chaque ligne (sauf la dernière) fait 80 caractères
    const lines = result.split("\n")
    for (let i = 0; i < lines.length - 1; i++) {
      expect(lines[i].length).toBe(80)
    }

    // Vérifie que la dernière ligne fait moins de 80 caractères
    expect(lines[lines.length - 1].length).toBeLessThanOrEqual(80)
  })

  it("justifie correctement une ligne avec plusieurs mots", () => {
    // Ligne qui fait exactement 80 caractères justifiée
    const input = "This is an example of text justification using a greedy algorithm."
    const result = justifyText(input)

    expect(result.length).toBeLessThanOrEqual(80)
  })

  it("gère un seul mot", () => {
    const input = "Hello"
    const result = justifyText(input)

    expect(result).toBe("Hello")
  })

  it("gère plusieurs espaces entre les mots", () => {
    const input = "Hello    world    test"
    const result = justifyText(input)

    // Doit normaliser les espaces
    expect(result).toBe("Hello world test")
  })

  it("gère un texte vide", () => {
    expect(justifyText("")).toBe("")
    expect(justifyText("   ")).toBe("")
  })

  it("ne justifie pas la dernière ligne", () => {
    const input = "Ceci est un test pour vérifier que la dernière ligne n'est pas justifiée mais alignée à gauche"
    const result = justifyText(input)
    const lines = result.split("\n")
    const lastLine = lines[lines.length - 1]

    // La dernière ligne doit avoir des espaces simples
    expect(lastLine).not.toMatch(/ {2}/) // Pas de double espace
  })
})

describe("countWords", () => {
  it("compte correctement les mots", () => {
    expect(countWords("Hello world")).toBe(2)
    expect(countWords("Un deux trois quatre")).toBe(4)
  })

  it("gère les espaces multiples", () => {
    expect(countWords("Hello    world")).toBe(2)
  })

  it("gère un texte vide", () => {
    expect(countWords("")).toBe(0)
    expect(countWords("   ")).toBe(0)
  })
})
