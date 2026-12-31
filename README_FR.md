# Ecole10

Un projet Next.js utilisant TypeScript, Sass, CSS Modules, clsx et Radix UI, avec Storybook pour le développement isolé, la documentation et les tests des composants UI.

## Table des matières

- [Stack technique](#stack-technique)
- [Prise en main](#prise-en-main)
  - [Prérequis](#prérequis)
  - [Environnement de l'école 42](#environnement-de-lécole-42)
    - [Cache npm](#cache-npm)
    - [Cache des navigateurs Playwright](#cache-des-navigateurs-playwright)
  - [Installation](#installation)
  - [Configuration de VS Code](#configuration-de-vs-code)
  - [Vérification de l'installation](#vérification-de-linstallation)
- [Développement](#développement)
  - [Next.js](#nextjs)
  - [Storybook](#storybook)
  - [Lancer les deux serveurs de développement](#lancer-les-deux-serveurs-de-développement)
- [Structure du projet](#structure-du-projet)
- [Développement UI](#développement-ui)
  - [Organisation des composants](#organisation-des-composants)
  - [Processus de développement](#processus-de-développement)
  - [Conventions de code](#conventions-de-code)
- [Design System](#design-system)
  - [Design tokens](#design-tokens)
- [Tests](#tests)
  - [Configuration des tests](#configuration-des-tests)
  - [Exécution des tests](#exécution-des-tests)
  - [Tests d'interaction](#tests-dinteraction)
  - [Couverture de code](#couverture-de-code)
  - [Dépannage de Playwright](#dépannage-de-playwright)
- [Accessibilité](#accessibilité)
  - [Tests d'accessibilité](#tests-daccessibilité)
- [Commandes disponibles](#commandes-disponibles)
- [Fichiers générés](#fichiers-générés)
- [Avant un commit](#avant-un-commit)
- [Mise à jour des dépendances](#mise-à-jour-des-dépendances)
  - [Compatibilité ESLint](#compatibilité-eslint)
- [Pour aller plus loin](#pour-aller-plus-loin)

## Stack technique

| Technologie  | Rôle                                                  |
| ------------ | ----------------------------------------------------- |
| Next.js      | Framework React et architecture de l'application      |
| TypeScript   | Typage statique                                       |
| Sass         | Prétraitement CSS                                     |
| CSS Modules  | Styles propres à chaque composant                     |
| clsx         | Composition conditionnelle des noms de classes        |
| Radix UI     | Primitives UI accessibles                             |
| Storybook    | Développement isolé et documentation des composants   |
| Vite         | Outil de développement et de compilation de Storybook |
| axe-core     | Vérifications automatisées de l'accessibilité         |
| Vitest       | Tests automatisés des composants                      |
| Coverage V8  | Couverture du code JavaScript et TypeScript           |
| Playwright   | Tests dans un navigateur                              |
| ESLint       | Analyse statique du JavaScript et du TypeScript       |
| Stylelint    | Analyse statique du CSS et du SCSS                    |
| Prettier     | Formatage du code                                     |
| EditorConfig | Harmonisation des paramètres des éditeurs             |
| concurrently | Exécution simultanée des serveurs de développement    |

## Prise en main

### Prérequis

- [Node.js](https://nodejs.org/) : 22.22.2+ (22.x) ou 24.15.0+ (24.x).
- npm : version 11.18.0 ou ultérieure pour allowScripts, sinon pas d'obligations.
- [Git](https://git-scm.com/).
- [Visual Studio Code](https://code.visualstudio.com/) (recommandé).

Les versions prises en charge sont définies dans le champ `engines` de `package.json` et leur respect est imposé par `.npmrc`.

Vérifier votre environnement :

```bash
node -v
npm -v
git --version
```

### Environnement de l'école 42

Le répertoire personnel à l'école 42 dispose d'un espace disque limité. L'installation des dépendances npm et des navigateurs Playwright peut dépasser le quota de stockage disponible.

La configuration suivante est recommandée sur les ordinateurs de l'école.

#### Cache npm

Déplacer le cache npm vers `/goinfre` :

```bash
mkdir -p "/goinfre/$USER/.npm-cache"
npm config set cache "/goinfre/$USER/.npm-cache" --location=user
```

Vérifier le nouvel emplacement du cache :

```bash
npm config get cache
```

L'emplacement attendu est `/goinfre/$USER/.npm-cache`.

Une fois le nouvel emplacement vérifié, l'ancien cache npm peut éventuellement être supprimé pour libérer de l'espace disque :

```bash
rm -rf ~/.npm/_cacache
```

[↑ Retour à la table des matières](#table-des-matières)

#### Cache des navigateurs Playwright

Déplacer le cache des navigateurs Playwright vers `/goinfre` :

```bash
mkdir -p "/goinfre/$USER/.cache/ms-playwright"
export PLAYWRIGHT_BROWSERS_PATH="/goinfre/$USER/.cache/ms-playwright"
```

Pour rendre cette variable d'environnement persistante entre les sessions du terminal, ajouter la ligne suivante au fichier de configuration du shell (`~/.bashrc` ou `~/.zshrc`, selon le shell utilisé) :

```bash
export PLAYWRIGHT_BROWSERS_PATH="/goinfre/$USER/.cache/ms-playwright"
```

Recharger la configuration du shell ou ouvrir un nouveau terminal.

Vérifier le chemin configuré :

```bash
echo "$PLAYWRIGHT_BROWSERS_PATH"
```

Ces paramètres sont propres à chaque machine et ne doivent pas être enregistrés dans le dépôt Git.

Les fichiers stockés dans `/goinfre` peuvent ne pas être sauvegardés ou disponibles sur d'autres postes. Toujours synchroniser le code source avec Git.

[↑ Retour à la table des matières](#table-des-matières)

### Installation

Après avoir cloné le dépôt, se placer à la racine du projet.

Si vous utilisez nvm, vous pouvez installer et sélectionner la version recommandée de Node.js définie dans `.nvmrc` :

```bash
nvm install
nvm use
```

Installer toutes les dépendances du projet :

```bash
npm ci
```

Les scripts d'installation nécessaires aux dépendances sont préapprouvés via le champ `allowScripts` de `package.json`. Aucune approbation manuelle n'est nécessaire avec une version compatible de npm.

Installer le navigateur Chromium nécessaire aux tests de composants dans un navigateur :

```bash
npx playwright install chromium
```

Toutes les dépendances et tous les outils de développement du projet sont installés localement. Aucune installation globale de Sass, TypeScript, ESLint, Prettier, Stylelint ou Storybook n'est nécessaire.

Les exécutables des navigateurs Playwright sont installés séparément des dépendances npm.

Sous Linux, si des bibliothèques système nécessaires sont manquantes, les installer en même temps que Chromium :

```bash
npx playwright install --with-deps chromium
```

L'installation des bibliothèques système peut nécessiter des droits administrateur. Sur les postes partagés, contacter l'administrateur si nécessaire. Consulter la section [Dépannage de Playwright](#dépannage-de-playwright) si le navigateur ne démarre pas.

[↑ Retour à la table des matières](#table-des-matières)

### Configuration de VS Code

Ouvrir le projet :

```bash
code .
```

Installer les extensions recommandées pour l'espace de travail lorsque VS Code le propose.

Les paramètres partagés de l'éditeur, les règles de formatage et les recommandations d'extensions sont disponibles dans le répertoire `.vscode/`.

### Vérification de l'installation

```bash
npm run check
npm run build-storybook
npm run test:storybook
```

La première commande vérifie TypeScript, ESLint, Stylelint, Prettier et la compilation de production de Next.js.

La deuxième commande vérifie que Storybook peut être compilé correctement.

La troisième commande exécute les tests de composants Storybook et les tests d'accessibilité configurés dans Chromium.

Une connexion Internet est actuellement nécessaire pour télécharger les polices Google Fonts lors de la compilation Next.js si elles ne sont pas déjà en cache.

[↑ Retour à la table des matières](#table-des-matières)

## Développement

### Next.js

```bash
npm run dev
```

Ouvrir [http://localhost:3000](http://localhost:3000).

Next.js gère automatiquement la compilation TypeScript, la compilation Sass et Fast Refresh. Aucun outil supplémentaire de surveillance Sass ni Live Server n'est nécessaire.

### Storybook

```bash
npm run storybook
```

Ouvrir [http://localhost:6006](http://localhost:6006).

Storybook fournit un environnement isolé pour développer, documenter et tester les composants UI indépendamment des pages de l'application.

Il permet :

- La prévisualisation interactive des composants.
- La manipulation des propriétés des composants via des contrôles.
- La visualisation des variantes et des états des composants.
- Les prévisualisations responsives.
- Les vérifications automatisées de l'accessibilité.
- Les tests d'interaction.
- L'exécution groupée des tests de composants et la mesure de la couverture de code via l'addon Vitest.
- La génération automatique de la documentation des composants.

### Lancer les deux serveurs de développement

```bash
npm run dev:all
```

Cette commande lance simultanément Next.js et Storybook à l'aide de concurrently.

| Service   | URL par défaut        |
| --------- | --------------------- |
| Next.js   | http://localhost:3000 |
| Storybook | http://localhost:6006 |

Appuyer sur `Ctrl + C` pour arrêter les deux serveurs.

[↑ Retour à la table des matières](#table-des-matières)

## Structure du projet

```text
.
├── .storybook/             # Configuration de Storybook
├── .vscode/                # Configuration partagée de l'éditeur
├── public/                 # Ressources statiques publiques
├── src/
│   ├── app/                # App Router de Next.js
│   ├── components/
│   │   ├── ui/             # Composants UI réutilisables
│   │   ├── layout/         # Composants de mise en page
│   │   └── accessibility/  # Composants d'accessibilité
│   ├── hooks/              # Hooks React personnalisés
│   ├── providers/          # Fournisseurs de contexte React
│   ├── styles/             # Styles partagés et design tokens
│   └── types/              # Types TypeScript partagés
├── .editorconfig
├── .gitignore
├── .npmrc
├── .nvmrc
├── .prettierignore
├── .prettierrc
├── .stylelintrc.json
├── eslint.config.mjs
├── next.config.ts
├── package.json
├── package-lock.json
├── tsconfig.json
├── vitest.config.mts       # Configuration des tests Storybook dans le navigateur
└── README.md
```

Certains répertoires peuvent être initialement vides et seront complétés au fur et à mesure de l'évolution du projet.

[↑ Retour à la table des matières](#table-des-matières)

## Développement UI

### Organisation des composants

Les composants UI réutilisables doivent respecter cette structure :

```text
src/components/ui/Button/
├── Button.tsx
├── Button.module.scss
└── Button.stories.tsx
```

- `Button.tsx` : composant React et props TypeScript.
- `Button.module.scss` : styles Sass propres au composant.
- `Button.stories.tsx` : scénarios Storybook, documentation et tests d'interaction.

Les stories Storybook importent les véritables composants de l'application. Les composants ne doivent pas dépendre de Storybook.

### Processus de développement

1. Créer le composant React et définir ses props TypeScript.
2. Créer le module SCSS associé.
3. Utiliser les design tokens et les mixins Sass partagés.
4. Créer des stories Storybook pour les variantes et états pertinents.
5. Vérifier le comportement responsive et l'accessibilité.
6. Ajouter des tests d'interaction lorsque cela est pertinent.
7. Exécuter les tests de composants et d'accessibilité Storybook.
8. Examiner la couverture de code lorsque cela est utile.
9. Intégrer le composant dans l'application Next.js.
10. Vérifier son comportement dans l'application réelle.

### Conventions de code

- Utiliser PascalCase pour les noms des composants React et leurs répertoires.
- Utiliser camelCase pour les variables et fonctions JavaScript et TypeScript.
- Utiliser kebab-case pour les classes CSS et les propriétés personnalisées.
- Utiliser CSS Modules pour les styles propres aux composants.
- Utiliser `@use` de Sass à la place de `@import`, désormais obsolète.
- Utiliser clsx pour les noms de classes conditionnels.
- Privilégier le HTML sémantique et les éléments interactifs natifs.
- Utiliser les primitives Radix UI lorsque cela est pertinent pour les composants interactifs complexes.
- Conserver le code propre à Storybook dans les stories et les fichiers de configuration de Storybook.

[↑ Retour à la table des matières](#table-des-matières)

## Design System

Les fondations stylistiques partagées se trouvent dans `src/styles/`.

| Fichier               | Rôle                                                                            |
| --------------------- | ------------------------------------------------------------------------------- |
| `_tokens.scss`        | Couleurs, typographie, espacements, rayons de bordure et tokens d'accessibilité |
| `_breakpoints.scss`   | Points de rupture responsives et mixins de media queries                        |
| `_mixins.scss`        | Utilitaires de styles réutilisables                                             |
| `_accessibility.scss` | Styles liés aux préférences d'accessibilité                                     |

Les styles globaux sont définis dans `src/app/globals.scss` et partagés entre Next.js et Storybook.

### Design tokens

Les propriétés personnalisées CSS permettent de centraliser les valeurs de design et de prendre en charge les préférences d'accessibilité dynamiques.

Exemple :

```scss
.button {
  padding: var(--space-sm) var(--space-md);
  color: var(--color-on-primary);
  background-color: var(--color-primary);
  border-radius: var(--radius-md);
}
```

Éviter les valeurs de design codées en dur lorsqu'un token partagé approprié existe.

Les design tokens actuels sont provisoires et seront affinés en fonction de l'identité visuelle finale.

[↑ Retour à la table des matières](#table-des-matières)

## Tests

### Configuration des tests

L'addon Vitest de Storybook exécute les stories en tant que tests de composants dans un véritable navigateur Chromium via Playwright. Les stories sont vérifiées pour détecter les erreurs de rendu et leurs fonctions `play` sont exécutées lorsqu'elles sont définies.

| Fichier                  | Rôle                                                                                            |
| ------------------------ | ----------------------------------------------------------------------------------------------- |
| `vitest.config.mts`      | Définit le projet de tests `storybook`, le plugin Storybook et le fournisseur Chromium headless |
| `.storybook/main.ts`     | Enregistre les addons Storybook et découvre les stories                                         |
| `.storybook/preview.tsx` | Fournit les styles partagés, les décorateurs et les paramètres d'accessibilité                  |
| `*.stories.tsx`          | Définit les scénarios des composants et les assertions d'interaction                            |

L'extension `.mts` identifie explicitement la configuration Vitest comme un module ES. Storybook 11 applique les annotations du projet via son intégration Vitest ; aucun fichier `vitest.setup.ts` distinct n'est nécessaire uniquement pour enregistrer ces annotations.

### Exécution des tests

Exécuter le projet de tests Storybook depuis la racine du dépôt :

```bash
npm run test:storybook
```

Il n'est pas nécessaire qu'un serveur Storybook soit en cours d'exécution pour cette commande.

Il est également possible de lancer Storybook, d'ouvrir le panneau de tests, d'activer les types de tests souhaités (dont Accessibility), puis de sélectionner **Run All Tests**. Utiliser les panneaux Interactions et Accessibility pour examiner les stories individuellement.

Pour relancer les tests concernés pendant le développement :

```bash
npx vitest --project=storybook
```

### Tests d'interaction

Utiliser les fonctions `play` des stories et les utilitaires de `storybook/test` pour vérifier le comportement observable des composants. Privilégier les requêtes fondées sur les rôles et les noms accessibles.

Pour les composants interactifs, couvrir les interactions pertinentes à la souris et au clavier, le comportement du focus, les états désactivés, le comportement HTML natif, les contraintes responsives et les noms accessibles. Centrer les assertions sur le comportement public du composant.

### Couverture de code

Générer un rapport de couverture à l'aide du fournisseur de couverture V8 installé :

```bash
npm run test:storybook -- --coverage
```

La couverture peut également être activée dans le panneau de tests Storybook avant de lancer toutes les stories. Le rapport détaillé de l'interface est disponible à l'adresse [http://localhost:6006/coverage/index.html](http://localhost:6006/coverage/index.html) après sa génération.

Les rapports de couverture sont générés par défaut dans `coverage/` et sont exclus de Git. Examiner les instructions, les branches, les fonctions et les lignes pour identifier les scénarios manquants. La couverture mesure l'exécution du code, et non la qualité des assertions, la conformité du CSS ou le respect des exigences d'accessibilité. Aucun seuil minimal de couverture n'est supposé ici.

La couverture dans l'interface Storybook repose sur les stories et n'est pas calculée en mode watch.

### Dépannage de Playwright

Si Vitest signale `browserType.launch: Executable doesn't exist`, vérifier les packages installés et le cache des navigateurs :

```bash
npm ls playwright playwright-core @vitest/browser-playwright
npx playwright install --list
npx playwright install chromium --dry-run
```

Utiliser le même environnement et la même variable `PLAYWRIGHT_BROWSERS_PATH` pour l'installation et l'exécution des tests. Chaque version de Playwright nécessite des exécutables de navigateur correspondants.

Si Chromium Headless Shell figure dans la liste mais que son exécutable est manquant, forcer une réinstallation ciblée :

```bash
npx playwright install chromium --only-shell --force
npm run test:storybook
```

Cela répare l'installation du navigateur sans modifier les dépendances npm. Sous Linux Mint, Playwright peut signaler qu'il utilise une version de repli destinée à Ubuntu ; cet avertissement seul ne permet pas de conclure à un échec du lancement.

[↑ Retour à la table des matières](#table-des-matières)

## Accessibilité

### Tests d'accessibilité

Storybook inclut des vérifications automatisées de l'accessibilité reposant sur axe-core.

Les violations d'accessibilité sont configurées pour faire échouer les tests d'accessibilité Storybook concernés via `parameters.a11y.test: "error"` dans `.storybook/preview.tsx`.

Exécuter ces vérifications avec `npm run test:storybook` ou activer Accessibility dans le panneau de tests Storybook et lancer tous les tests. Pour une story individuelle, examiner le panneau Accessibility et consulter les violations ainsi que les vérifications incomplètes.

Vérifier manuellement la navigation au clavier, la visibilité du focus, les contrastes (y compris les gradients et les états interactifs), les préférences de réduction des animations et le comportement avec un lecteur d'écran lorsque cela est pertinent.

Un panneau d'accessibilité provisoire est disponible dans Storybook sous :

```text
Accessibility / Panel / Playground
```

Il peut être utilisé pour vérifier comment les composants UI réagissent aux préférences d'accessibilité.

Les vérifications automatisées et les préférences utilisateur ne remplacent pas les tests manuels d'accessibilité et ne garantissent pas la conformité aux WCAG.

Tous les composants doivent rester accessibles avec leurs paramètres par défaut.

[↑ Retour à la table des matières](#table-des-matières)

## Commandes disponibles

| Commande                               | Description                                                                                  |
| -------------------------------------- | -------------------------------------------------------------------------------------------- |
| `npm run dev`                          | Lancer le serveur de développement Next.js                                                   |
| `npm run storybook`                    | Lancer le serveur de développement Storybook                                                 |
| `npm run dev:all`                      | Lancer Next.js et Storybook simultanément                                                    |
| `npm run build`                        | Générer la compilation de production Next.js                                                 |
| `npm run start`                        | Lancer le serveur de production Next.js après compilation                                    |
| `npm run build-storybook`              | Générer la version statique de Storybook                                                     |
| `npm run test:storybook`               | Exécuter les tests de composants Storybook et les tests d'accessibilité configurés           |
| `npm run test:storybook -- --coverage` | Exécuter les tests Storybook et générer la couverture de code                                |
| `npx vitest --project=storybook`       | Exécuter les tests Storybook en mode watch                                                   |
| `npm run lint`                         | Vérifier le JavaScript et le TypeScript                                                      |
| `npm run lint:fix`                     | Corriger les problèmes pris en charge par ESLint                                             |
| `npm run lint:css`                     | Vérifier le CSS et le SCSS                                                                   |
| `npm run lint:css:fix`                 | Corriger les problèmes pris en charge par Stylelint                                          |
| `npm run format`                       | Formater les fichiers du projet                                                              |
| `npm run format:check`                 | Vérifier le formatage                                                                        |
| `npm run typecheck`                    | Générer et vérifier les types TypeScript                                                     |
| `npm run check`                        | Exécuter toutes les vérifications de qualité du code et la compilation de production Next.js |

## Fichiers générés

Next.js et Storybook sont compilés indépendamment.

| Répertoire           | Rôle                                                |
| -------------------- | --------------------------------------------------- |
| `.next/`             | Résultat de la compilation Next.js                  |
| `storybook-static/`  | Version statique de Storybook                       |
| `out/`               | Export statique Next.js, s'il est activé à l'avenir |
| `coverage/`          | Rapports de couverture de code générés              |
| `playwright-report/` | Rapports Playwright générés                         |
| `test-results/`      | Résultats générés des tests dans le navigateur      |

Les fichiers générés par la compilation et les rapports de tests ne doivent pas être enregistrés dans Git.

Storybook est un outil de développement et n'est pas inclus dans l'application publique Next.js.

[↑ Retour à la table des matières](#table-des-matières)

## Avant un commit

Exécuter les vérifications suivantes :

```bash
npm run check
npm run build-storybook
npm run test:storybook
```

Pour corriger automatiquement les problèmes de linting et de formatage pris en charge :

```bash
npm run lint:fix
npm run lint:css:fix
npm run format
```

Examiner les modifications et exécuter à nouveau les commandes de vérification.

Lors de la modification de composants UI, vérifier également les stories concernées, les vérifications d'accessibilité et les tests d'interaction.

[↑ Retour à la table des matières](#table-des-matières)

## Mise à jour des dépendances

Après avoir récupéré des modifications affectant `package.json` ou `package-lock.json`, exécuter :

```bash
npm ci
```

Si la version de Playwright a changé, mettre à jour les exécutables de ses navigateurs :

```bash
npx playwright install chromium
```

Maintenir `vitest`, `@vitest/browser-playwright` et `@vitest/coverage-v8` dans des versions compatibles, et vérifier que les addons Storybook restent compatibles avec la version installée de Storybook.

Toujours inclure `package-lock.json` dans les commits modifiant les dépendances.

Ne pas supprimer ni régénérer le fichier de verrouillage lors d'une installation standard.

Ne pas contourner les vérifications de compatibilité des dépendances avec `--force` ou `--legacy-peer-deps`.

### Compatibilité ESLint

ESLint 9 est actuellement conservé afin de garantir la compatibilité avec la configuration ESLint de Next.js et les plugins associés.

Bien qu'ESLint 9 ait atteint sa fin de support, la migration vers une version majeure plus récente ne doit être effectuée qu'après avoir vérifié la compatibilité de l'ensemble de la chaîne d'outils de linting.

## Pour aller plus loin

- [Documentation Next.js](https://nextjs.org/docs)
- [Apprendre Next.js](https://nextjs.org/learn)
- [React](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/docs/)
- [Sass](https://sass-lang.com/documentation/)
- [Radix UI](https://www.radix-ui.com/)
- [Storybook](https://storybook.js.org/docs)
- [Addon Vitest de Storybook](https://storybook.js.org/docs/writing-tests/integrations/vitest-addon)
- [Tests d'accessibilité Storybook](https://storybook.js.org/docs/writing-tests/accessibility-testing/)
- [Couverture de code Storybook](https://storybook.js.org/docs/writing-tests/test-coverage)
- [Vitest](https://vitest.dev/)
- [Installation des navigateurs Playwright](https://playwright.dev/docs/browsers)
- [Playwright](https://playwright.dev/docs/intro)
- [ESLint](https://eslint.org/)
- [Stylelint](https://stylelint.io/)
- [Prettier](https://prettier.io/)
- [WCAG 2.2](https://www.w3.org/TR/WCAG22/)
- [Accessibilité sur MDN](https://developer.mozilla.org/en-US/docs/Web/Accessibility)

[↑ Retour à la table des matières](#table-des-matières)
