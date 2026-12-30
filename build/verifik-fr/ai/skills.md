# Agent Skills et documentation lisible par machine

> Donnez à Claude Code, Cursor, Codex et Antigravity la maîtrise immédiate des API Verifik et des règles de sécurité MCP via docs.verifik.co/skill.md, les skills modulaires, llms.txt, les miroirs .md et OpenAPI 3.1.
> Canonical docs: https://docs.verifik.co/verifik-fr/ai/skills/

Verifik publie une **couche de documentation native pour agents IA** permettant aux assistants de code (Claude Code, Cursor, Codex, VS Code Copilot, Windsurf, Perplexity et Antigravity) de découvrir les endpoints, inspecter les schémas exacts, respecter les règles de facturation/données personnelles et produire des intégrations prêtes pour la production en un seul tour.

## Skill racine canonique (`skill.md`)

Pointez n'importe quel agent directement vers le skill canonique de Verifik :

```text
https://docs.verifik.co/skill.md
```

### Prompt d'intégration agent en une ligne

Copiez-collez ce prompt dans votre assistant IA pour charger instantanément les bonnes pratiques Verifik :

## Skills modulaires par domaine

Chargez uniquement le skill métier nécessaire à votre tâche afin de garder le contexte de votre agent rapide et précis :

    - [verifik-kyc-smartenroll.md](https://docs.verifik.co/skills/verifik-kyc-smartenroll.md): App Registrations, liens de reprise 30 min, scores populés, webhooks et effacement RGPD / Habeas Data.

    - [verifik-kyb-business.md](https://docs.verifik.co/skills/verifik-kyb-business.md): Colombie RUES v3, Mexique SAT/RFC, Brésil CNPJ, Pérou SUNAT, Chili SII, UK Companies House, UE VIES et filtrage OFAC.

    - [verifik-document-liveness.md](https://docs.verifik.co/skills/verifik-document-liveness.md): Relecture d'écran, photocopie, substitution de portrait, manipulation numérique, calibrations SOFT/REGULAR/HARD et rapports forensiques IA optionnels.

    - [verifik-biometrics-liveness.md](https://docs.verifik.co/skills/verifik-biometrics-liveness.md): Vivacité faciale passive, comparaison 1:1, compare-with-liveness, recherche faciale 1:N, collections et HumanAuthn zéro-connaissance.

    - [verifik-smartaccess-auth.md](https://docs.verifik.co/skills/verifik-smartaccess-auth.md): OTP sans mot de passe, Passkeys, liens magiques, MFA TOTP, OIDC/JWKS et authentification renforcée (Step-Up) liée à l'action.

    - [verifik-smartreports-batch.md](https://docs.verifik.co/skills/verifik-smartreports-batch.md): Préréglages chaînés SmartBatch, passerelle asynchrone async.verifik.co, lots jusqu'à 20 000 lignes et dossiers HTML/PDF scorés SmartReports.

    - [verifik-mcp.md](https://docs.verifik.co/skills/verifik-mcp.md): Configuration Streamable HTTP hébergé vs stdio local, filtres lecture seule et par pays, et règles obligatoires de découverte gratuite.

## Installer les skills dans votre agent

#### Claude Code

Installez le skill canonique Verifik directement dans le dossier `.claude/skills/verifik/` de votre projet :

```bash
mkdir -p .claude/skills/verifik
curl -fsSL https://docs.verifik.co/skill.md -o .claude/skills/verifik/SKILL.md
```

Ajoutez si besoin un skill métier complémentaire :

```bash
curl -fsSL https://docs.verifik.co/skills/verifik-document-liveness.md \
  -o .claude/skills/verifik/verifik-document-liveness.md
```

#### Cursor

Enregistrez le skill comme règle de projet Cursor afin que Composer et Agent Mode suivent toujours les endpoints et garde-fous de facturation Verifik :

```bash
mkdir -p .cursor/rules
curl -fsSL https://docs.verifik.co/skill.md -o .cursor/rules/verifik.mdc
```

Associez-le à [Verifik MCP dans Cursor](/verifik-fr/ai/mcp) pour l'inspection de schémas en direct sur votre compte.

#### Codex

Installez le skill dans `.agents/skills/verifik/SKILL.md` (projet) ou `~/.agents/skills/verifik/SKILL.md` (global) :

```bash
mkdir -p .agents/skills/verifik
curl -fsSL https://docs.verifik.co/skill.md -o .agents/skills/verifik/SKILL.md
```

Vous pouvez également référencer `https://docs.verifik.co/skill.md` dans le fichier `AGENTS.md` de votre dépôt.

#### Antigravity

Installez le skill dans votre dossier Antigravity global ou de projet :

```bash
mkdir -p ~/.agents/skills/verifik
curl -fsSL https://docs.verifik.co/skill.md -o ~/.agents/skills/verifik/SKILL.md
```

Antigravity découvre automatiquement les fichiers `SKILL.md` dans `.agents/skills/` dès qu'une tâche implique Verifik KYC, KYB, Document Liveness, Biométrie ou SmartReports.

## Points d'accès de documentation lisible par machine

Chaque artefact est servi avec des en-têtes propres `text/markdown; charset=utf-8` (ou `application/json; charset=utf-8`) et CORS activé pour les agents :

| Artefact | URL | Utilisation |
| :--- | :--- | :--- |
| **Skill racine** | [`https://docs.verifik.co/skill.md`](https://docs.verifik.co/skill.md) | Skill canonique couvrant REST, flux hébergés, Document Liveness, Biométrie, SmartReports et sécurité MCP |
| **Index de la documentation** | [`https://docs.verifik.co/llms.txt`](https://docs.verifik.co/llms.txt) | Carte structurée de toute la documentation pointant vers les miroirs `.md` bruts |
| **Pack complet de référence** | [`https://docs.verifik.co/llms-full.txt`](https://docs.verifik.co/llms-full.txt) | Fichier Markdown consolidé regroupant guides essentiels, authentification, anti-usurpation et API phares |
| **Index compact des endpoints** | [`https://docs.verifik.co/llms-api.txt`](https://docs.verifik.co/llms-api.txt) | Table délimitée (`METHOD \| PATH \| TITLE \| COUNTRY \| MD_URL`) de tous les endpoints documentés |
| **Spécification OpenAPI 3.1.0** | [`https://docs.verifik.co/openapi.json`](https://docs.verifik.co/openapi.json) | Spécification OpenAPI 3.1 validée pour les API REST phares avec schéma `BearerAuth` |
| **Miroirs Markdown par page** | `https://docs.verifik.co/<route>.md` | Markdown brut propre pour n'importe quelle page (ex. [`/verifik-fr/intro.md`](https://docs.verifik.co/verifik-fr/intro.md), [`/verifik-fr/identity/colombia.md`](https://docs.verifik.co/verifik-fr/identity/colombia.md)) |

## Étapes suivantes

- [Créer un jeton API dans Smart-Agent](https://ai.verifik.co/settings/api-key)
- [Connecter Verifik MCP (`https://mcp.verifik.co/mcp`)](/verifik-fr/ai/mcp)
- [Explorer la vue d'ensemble de la référence API](/verifik-fr/api-reference/overview)
- [Parcourir le catalogue de couverture pays SmartCheck](/verifik-fr/smartcheck)
