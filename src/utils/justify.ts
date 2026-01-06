// Constante : longueur maximale d'une ligne justifiée
const LINE_LENGTH = 80

/**
 * Justifie un texte sur 80 caractères par ligne
 *
 * Algorithme :
 * 1. Découpe le texte en mots
 * 2. Regroupe les mots en lignes de maximum 80 caractères
 * 3. Pour chaque ligne (sauf la dernière), distribue les espaces uniformément
 *
 * @param text - Le texte à justifier
 * @returns Le texte justifié
 */
export const justifyText = (text: string): string => {
  // Étape 1 : Nettoie et découpe le texte en mots
  // - trim() enlève les espaces au début et à la fin
  // - split(/\s+/) découpe sur un ou plusieurs espaces/tabs/newlines
  // - filter(Boolean) enlève les chaînes vides
  const words = text.trim().split(/\s+/).filter(Boolean)

  // Si pas de mots, retourne une chaîne vide
  if (words.length === 0) {
    return ""
  }

  // Étape 2 : Regroupe les mots en lignes
  const lines = groupWordsIntoLines(words)

  // Étape 3 : Justifie chaque ligne (sauf la dernière)
  const justifiedLines = lines.map((line, index) => {
    // La dernière ligne ne doit pas être justifiée (alignée à gauche)
    const isLastLine = index === lines.length - 1

    if (isLastLine) {
      // Dernière ligne : simplement joindre les mots avec un espace
      return line.join(" ")
    }

    // Lignes intermédiaires : justifier
    return justifyLine(line)
  })

  // Retourne les lignes jointes par des retours à la ligne
  return justifiedLines.join("\n")
}

/**
 * Regroupe les mots en lignes de maximum 80 caractères
 *
 * @param words - Tableau de mots
 * @returns Tableau de lignes (chaque ligne est un tableau de mots)
 */
const groupWordsIntoLines = (words: string[]): string[][] => {
  const lines: string[][] = []
  let currentLine: string[] = []
  let currentLength = 0

  for (const word of words) {
    // Calcule la longueur si on ajoute ce mot
    // currentLength : longueur actuelle des mots + espaces entre eux
    // +1 pour l'espace avant le nouveau mot (si la ligne n'est pas vide)
    const spaceNeeded = currentLine.length > 0 ? 1 : 0
    const newLength = currentLength + spaceNeeded + word.length

    // Si le mot ne rentre pas dans la ligne (et que la ligne n'est pas vide)
    if (newLength > LINE_LENGTH && currentLine.length > 0) {
      // Sauvegarde la ligne actuelle
      lines.push(currentLine)
      // Commence une nouvelle ligne avec ce mot
      currentLine = [word]
      currentLength = word.length
    } else {
      // Le mot rentre : l'ajouter à la ligne actuelle
      currentLine.push(word)
      currentLength = newLength
    }
  }

  // Ajoute la dernière ligne si elle n'est pas vide
  if (currentLine.length > 0) {
    lines.push(currentLine)
  }

  return lines
}

/**
 * Justifie une ligne en distribuant les espaces uniformément entre les mots
 *
 * Algorithme de distribution des espaces :
 * 1. Calcule le nombre d'espaces à distribuer
 * 2. Distribue équitablement entre les "gaps" (espaces entre mots)
 * 3. Si les espaces ne se divisent pas équitablement, ajoute les extras de gauche à droite
 *
 * @param words - Tableau de mots pour une ligne
 * @returns La ligne justifiée sur 80 caractères
 */
const justifyLine = (words: string[]): string => {
  // Cas particulier : un seul mot sur la ligne
  // On ne peut pas justifier, donc on laisse aligné à gauche
  if (words.length === 1) {
    return words[0]
  }

  // Calcule la longueur totale des mots (sans espaces)
  const totalWordLength = words.reduce((sum, word) => sum + word.length, 0)

  // Calcule le nombre total d'espaces à distribuer
  const totalSpaces = LINE_LENGTH - totalWordLength

  // Nombre de "gaps" (espaces entre les mots)
  // Pour n mots, il y a n-1 gaps
  const gaps = words.length - 1

  // Nombre d'espaces par gap (division entière)
  const spacesPerGap = Math.floor(totalSpaces / gaps)

  // Nombre d'espaces supplémentaires à distribuer
  // (quand totalSpaces n'est pas divisible par gaps)
  const extraSpaces = totalSpaces % gaps

  // Construit la ligne justifiée
  let result = ""

  for (let i = 0; i < words.length; i++) {
    // Ajoute le mot
    result += words[i]

    // Ajoute les espaces après le mot (sauf pour le dernier mot)
    if (i < words.length - 1) {
      // Nombre d'espaces de base pour ce gap
      let spaces = spacesPerGap

      // Ajoute un espace supplémentaire aux premiers gaps
      // pour distribuer les extraSpaces de gauche à droite
      if (i < extraSpaces) {
        spaces += 1
      }

      // Ajoute les espaces
      result += " ".repeat(spaces)
    }
  }

  return result
}

/**
 * Compte le nombre de mots dans un texte
 * Utilisé pour le rate limiting
 *
 * @param text - Le texte à analyser
 * @returns Le nombre de mots
 */
export const countWords = (text: string): number => {
  // Découpe sur les espaces et compte les éléments non vides
  return text.trim().split(/\s+/).filter(Boolean).length
}
