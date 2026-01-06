# Guide de Contribution

Merci de votre intérêt pour contribuer à ce projet !

## Processus de contribution

1. **Fork** le repository
2. **Créez** une branche pour votre fonctionnalité (`git checkout -b feat/amazing-feature`)
3. **Committez** vos changements (`git commit -m 'feat: add amazing feature'`)
4. **Pushez** vers la branche (`git push origin feat/amazing-feature`)
5. **Ouvrez** une Pull Request

## Convention de commits

Nous utilisons [Conventional Commits](https://www.conventionalcommits.org/) :

- `feat:` Nouvelle fonctionnalité
- `fix:` Correction de bug
- `docs:` Documentation uniquement
- `style:` Formatting, point-virgules manquants, etc.
- `refactor:` Refactoring du code
- `test:` Ajout ou correction de tests
- `chore:` Maintenance, dépendances, configuration

**Exemples :**
```
feat: add Redis support for token storage
fix: correct rate limit calculation
docs: update deployment guide
test: add integration tests for /api/justify
```

## Standards de code

### TypeScript

- Utilisez le typage strict
- Évitez `any` autant que possible
- Documentez les fonctions complexes avec JSDoc

### Tests

- Chaque nouvelle fonctionnalité doit avoir des tests
- Maintenir une couverture de code > 80%
- Tests unitaires pour la logique métier
- Tests d'intégration pour les endpoints

### Style de code

Nous utilisons ESLint pour maintenir un style cohérent :

```bash
npm run lint
```

Corrigez toutes les erreurs de linting avant de soumettre une PR.

## Exécuter les tests localement

```bash
# Tests unitaires et d'intégration
npm test

# Tests en mode watch (pendant le développement)
npm run test:watch

# Tests avec couverture
npm test -- --coverage
```

## Structure des PR

Votre Pull Request devrait :

1. **Avoir un titre clair** suivant la convention des commits
2. **Décrire le changement** : Quel problème résout-elle ?
3. **Inclure des tests** pour les nouvelles fonctionnalités
4. **Mettre à jour la documentation** si nécessaire
5. **Passer tous les tests** et le linting

## Checklist avant de soumettre

- [ ] Les tests passent (`npm test`)
- [ ] Le linting passe (`npm run lint`)
- [ ] La documentation est à jour
- [ ] Les commits suivent la convention
- [ ] Le code est commenté si nécessaire
- [ ] Aucune régression introduite

## Questions ?

N'hésitez pas à ouvrir une issue pour discuter de votre idée avant de commencer à coder.

Merci de contribuer ! 🎉
