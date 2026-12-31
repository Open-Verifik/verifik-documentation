# IA et MCP

> Connectez Antigravity, Claude Code, Cursor, VS Code Copilot, Claude Desktop, Windsurf, Codex, ChatGPT et Zed au catalogue de vérification de Verifik, à SmartEnroll, SmartScan, Vivacité des documents, aux webhooks et aux MCP Apps via OAuth 2.1 ou Bearer MCP.
> Canonical docs: https://docs.verifik.co/verifik-fr/ai/mcp/

Verifik expose sa plateforme de vérification en production (**plus de 240 endpoints nationaux documentés dans 51 pays** pour l'identité, les entreprises, la circulation et les véhicules, la vérification d'antécédents et l'OCR, ainsi que **plus de 40 outils spécialisés et de plateforme** pour SmartEnroll + HumanID, Vivacité des documents, SmartScan, les webhooks, SmartFleet, les plans unifiés, les médias défavorables mondiaux, Reports B2C et les MCP Apps interactives) via le **Model Context Protocol (MCP)**.

Le serveur MCP découvre les API exactes activées sur votre compte, prend en charge la **connexion OAuth 2.1 par navigateur (PKCE + Dynamic Client Registration)** ainsi que les **jetons API Bearer**, valide localement les arguments des outils et applique automatiquement des garde-fous de confidentialité et de sécurité.

> **TIP: Vous voulez aussi des Agent Skills portables et la documentation en Markdown brut ?**
Consultez le [guide des Agent Skills](/verifik-fr/ai/skills) (`https://docs.verifik.co/skill.md`) ou récupérez [`/llms.txt`](https://docs.verifik.co/llms.txt), [`/llms-api.txt`](https://docs.verifik.co/llms-api.txt) et [`/openapi.json`](https://docs.verifik.co/openapi.json). Chaque page de documentation possède aussi une copie `.md` brute (par exemple [`/ai/mcp.md`](https://docs.verifik.co/ai/mcp.md)).

## Installation en un clic et générateur de configuration interactif

Configurez le mode Streamable HTTP hébergé (`https://mcp.verifik.co/mcp`) avec **connexion OAuth 2.1 par navigateur** ou **jeton Bearer**, ou le mode stdio local (`npx -y @verifik/mcp`). Activez le **mode lecture seule** et restreignez votre liste d'outils par pays ou `base_category` avant de copier votre configuration ou de lancer l'installation en un clic :

## Prompt d'intégration rapide

Collez ce prompt dans **Antigravity**, **Cursor**, **Claude Code**, **VS Code Copilot** ou **Codex** afin que votre agent suive automatiquement les règles de Verifik sur la découverte gratuite du catalogue et l'approbation humaine :

---

## Authentication: OAuth 2.1 (PKCE + DCR) & Bearer Tokens

L'endpoint MCP hébergé (`https://mcp.verifik.co/mcp`) prend en charge deux modes d'authentification :

### 1. Connexion OAuth 2.1 par navigateur (recommandée pour les clients interactifs)
Les clients MCP modernes (Antigravity, Claude Code, Cursor, VS Code, ChatGPT, Zed) peuvent se connecter directement à `https://mcp.verifik.co/mcp` **sans coller manuellement de jeton API**. Verifik publie des métadonnées de découverte OAuth 2.1 standard avec PKCE (`S256`) et Dynamic Client Registration (DCR) :

- **Métadonnées de la ressource protégée** : `GET https://mcp.verifik.co/.well-known/oauth-protected-resource`
- **Métadonnées du serveur d'autorisation** : `GET https://mcp.verifik.co/.well-known/oauth-authorization-server`
- **Endpoints OAuth** : `/oauth/register` (DCR), `/oauth/authorize` (consentement PKCE dans le navigateur), `/oauth/token` (échange du code et renouvellement)
- **Portées** :
  - `mcp:read` — Accès en lecture seule (découverte du catalogue, état du compte, liste des projets/scans/webhooks/plans ; bloque les outils qui modifient des données)
  - `mcp:verify` — Accès complet à la vérification et à la gestion (consultations KYC/KYB réelles, Vivacité des documents, gestion de SmartEnroll et des webhooks)
  - `mcp:sandbox` — Limite l'exécution au mode de test sandbox/non facturable lorsqu'il est pris en charge

### 2. Jeton API Bearer (sans interface, CI et stdio local)
Pour les agents de serveur à serveur, les jobs CI ou le mode stdio local (`npx -y @verifik/mcp`) :
1. Ouvrez [Jetons API Smart-Agent](https://ai.verifik.co/settings/api-key) (**Settings → API Tokens**) et créez un jeton.
2. Transmettez `Authorization: Bearer ` (ou `x-api-key: `) dans les requêtes HTTP hébergées, ou exportez `VERIFIK_API_TOKEN` pour le mode stdio local.
3. Rechargez vos crédits dans [Facturation et crédits](https://ai.verifik.co/add-credits) ou répartissez les dépenses avec les [centres de coûts](https://ai.verifik.co/settings/cost-centers).

> **WARNING: Approbation humaine avant tout appel payant**
Commencez par consulter gratuitement le compte et le catalogue (`verifik_account_status`, `verifik_list_catalog`, `verifik_get_feature`), puis obtenez une approbation humaine explicite (`AWAITING_HUMAN`) avant d'exécuter toute vérification de production qui consomme des crédits. Ne committez et n'affichez jamais `VERIFIK_API_TOKEN`.

---

## Connectez votre client IA (9 clients)

#### Plugin Antigravity

Installez le plugin officiel **Verifik** depuis l'**Antigravity Marketplace** pour une installation sans configuration :
- MCP hébergé préconfiguré (`https://mcp.verifik.co/mcp`) avec **connexion OAuth 2.1 par navigateur** en un clic
- **Agent Skills** intégrées pour KYC/KYB, Vivacité des documents et intégration des SDK
- Affichage natif des deux **Verifik MCP Apps** interactives (`ui://verifik/workbench.html` et `ui://reports/vehicle-report.html`)

Ou ajoutez-le manuellement à votre configuration MCP d'Antigravity :

```json
{
  "mcpServers": {
    "verifik": {
      "serverUrl": "https://mcp.verifik.co/mcp"
    }
  }
}
```

#### Claude Code

Connectez-vous avec OAuth 2.1 par navigateur en une seule commande :

```bash
claude mcp add --transport http verifik https://mcp.verifik.co/mcp
```

Ou transmettez un jeton API Bearer avec des filtres facultatifs par pays ou catégorie :

```bash
export VERIFIK_API_TOKEN="YOUR_API_TOKEN"
claude mcp add --transport http verifik "https://mcp.verifik.co/mcp?country=Colombia,Mexico&base_category=identity,business" \
  --header "Authorization: Bearer $VERIFIK_API_TOKEN"
```

#### Cursor

Cliquez sur **Install in Cursor** dans le générateur de configuration ci-dessus, ou ajoutez Verifik à `~/.cursor/mcp.json` (ou `.cursor/mcp.json`) :

```json
{
  "mcpServers": {
    "verifik": {
      "url": "https://mcp.verifik.co/mcp"
    }
  }
}
```

Pour utiliser un jeton Bearer au lieu d'OAuth 2.1, ajoutez `"headers": { "Authorization": "Bearer YOUR_VERIFIK_API_TOKEN" }`, ou passez au mode stdio local (`"command": "npx"`, `"args": ["-y", "@verifik/mcp"]`).

#### VS Code Copilot

Cliquez sur **Install in VS Code** ci-dessus, ou enregistrez `.vscode/mcp.json` (OAuth 2.1 fonctionne immédiatement, sans saisie de secret) :

```json
{
  "servers": {
    "verifik": {
      "type": "http",
      "url": "https://mcp.verifik.co/mcp"
    }
  }
}
```

Pour vous authentifier plutôt avec un jeton Bearer, ajoutez une entrée `"promptString"` pour `verifikToken` et `"headers": { "Authorization": "Bearer ${input:verifikToken}" }`.

#### Claude Desktop

Connectez-vous via Remote MCP (OAuth 2.1) dans **Settings → Connectors** avec `https://mcp.verifik.co/mcp`, ou configurez le serveur stdio local dans `claude_desktop_config.json` :

```json
{
  "mcpServers": {
    "verifik": {
      "command": "npx",
      "args": ["-y", "@verifik/mcp"],
      "env": {
        "VERIFIK_API_TOKEN": "YOUR_API_TOKEN",
        "VERIFIK_API_BASE": "https://api.verifik.co"
      }
    }
  }
}
```

#### Windsurf

Ouvrez **Settings → Cascade → MCP Servers** et ajoutez Verifik à `mcp_config.json` :

```json
{
  "mcpServers": {
    "verifik": {
      "serverUrl": "https://mcp.verifik.co/mcp",
      "headers": {
        "Authorization": "Bearer YOUR_VERIFIK_API_TOKEN"
      }
    }
  }
}
```

#### Codex

Enregistrez le MCP Verifik dans `~/.codex/config.toml` :

```toml
[mcp_servers.verifik]
url = "https://mcp.verifik.co/mcp"
bearer_token_env_var = "VERIFIK_API_TOKEN"
```

Ou exécutez-le en local via stdio :

```toml
[mcp_servers.verifik]
command = "npx"
args = ["-y", "@verifik/mcp"]

[mcp_servers.verifik.env]
VERIFIK_API_TOKEN = "YOUR_API_TOKEN"
VERIFIK_API_BASE = "https://api.verifik.co"
```

#### ChatGPT

1. Dans ChatGPT, sous **Settings → Connectors / Apps** (Developer Mode), cliquez sur **Create Connector**.
2. Saisissez l'URL du serveur MCP Streamable HTTP :
   ```text
   https://mcp.verifik.co/mcp
   ```
3. Choisissez **OAuth** (connexion automatique par navigateur via PKCE + DCR) ou configurez l'authentification **Bearer** avec votre `VERIFIK_API_TOKEN`.

#### Zed

Ajoutez Verifik sous `context_servers` dans le fichier `settings.json` de Zed :

```json
{
  "context_servers": {
    "verifik": {
      "url": "https://mcp.verifik.co/mcp",
      "headers": {
        "Authorization": "Bearer YOUR_VERIFIK_API_TOKEN"
      }
    }
  }
}
```

Ou exécutez-le en local via stdio en définissant `"command": { "path": "npx", "args": ["-y", "@verifik/mcp"], "env": { "VERIFIK_API_TOKEN": "YOUR_API_TOKEN" } }`.

---

## Ensembles d'outils sélectionnés et par domaine de la plateforme

En plus de relayer dynamiquement les **plus de 240 endpoints nationaux documentés dans 51 pays** de votre compte, `mcp.verifik.co/mcp` fournit des ensembles d'outils dédiés, sélectionnés et par domaine :

| Domaine | Outils exposés | Points forts |
| --- | --- | --- |
| **Compte et découverte du catalogue (gratuit)** | `verifik_account_status`, `verifik_list_catalog`, `verifik_get_feature` | Consultez le niveau d'abonnement unifié actif, le solde de crédits, le mode sandbox, les schémas exacts et le coût actuel en crédits |
| **Identité, entreprises et presse négative** | `verifik_verify_citizen`, `verifik_verify_company`, `verifik_adverse_media`, `verifik_compliance_brief` | Contrôle KYC/KYB guidé + presse négative mondiale (`GET /v2/media/google-rss` et, pour la Colombie, `GET /v2/co/media/adverse`) |
| **Vivacité et analyse forensique des documents** | `verifik_document_liveness`, `verifik_list_document_liveness`, `verifik_get_document_liveness`, `verifik_delete_document_liveness` | `screenReplayCalibration` canonique, calibrages par pipeline (`printedCopy`, `portraitSubstitution`, `digitalManipulation`), indicateurs de qualité et nouvelles analyses SmartScan via `documentValidationId` |
| **SmartEnroll et HumanID** | `verifik_list_projects`, `verifik_get_project`, `verifik_create_project`, `verifik_update_project`, `verifik_seed_demo_project`, `verifik_list_project_flows`, `verifik_get_project_flow`, `verifik_update_project_flow`, `verifik_list_app_registrations`, `verifik_get_app_registration`, `verifik_app_registration_stats`, `verifik_sync_app_registration`, `verifik_resend_enrollment_link` | Configuration entièrement programmatique des flux SmartEnroll (`documents.documentLiveness`, `humanAuthn`, `liveness.kycType`, `storage.provider`, `onboardingSettings`), `adminOverride` et renvoi du lien d'inscription |
| **Historique des documents SmartScan** | `verifik_list_document_scans`, `verifik_document_scans_summary`, `verifik_get_document_scan`, `verifik_manual_verify_scan`, `verifik_manual_name_review` | Recherchez et filtrez les scans par `status`, `documentType`, `hasDocumentLiveness`, `livenessStatus` (`live`/`spoof`/`none`), consultez les KPI et traitez les vérifications manuelles |
| **Webhooks de base et journaux de livraison** | `verifik_list_webhooks`, `verifik_get_webhook`, `verifik_create_webhook`, `verifik_update_webhook`, `verifik_delete_webhook`, `verifik_rotate_webhook_secret`, `verifik_test_webhook`, `verifik_list_webhook_events`, `verifik_get_webhook_event`, `verifik_resend_webhook_event` | Gérez `/v2/webhooks`, les filtres d'événements, `POST /v2/webhooks/test` signé, la rotation du secret sans interruption et le renvoi des livraisons |
| **Forfaits unifiés et SmartFleet** | `verifik_list_subscription_plans`, `verifik_get_my_subscription`, `verifik_fleet_list_assets`, `verifik_fleet_list_alerts`, `verifik_fleet_list_watch_rules` | Consultez les plans mondiaux unifiés (`SmartBasic`–`SmartEnterprise`), les remises actives et les actifs/alertes/règles SmartFleet |
| **Reports B2C** | 15 outils destinés au modèle + 4 utilitaires d'interface réservés à l'application | Recherchez des rapports B2C sur les véhicules et les personnes, créez des commandes, vérifiez leur statut, exportez des PDF et affichez des rapports interactifs |

### MCP Apps interactives

Les hôtes MCP qui prennent en charge la spécification **MCP Apps UI** (comme Antigravity et Claude Desktop) affichent automatiquement les vues visuelles interactives renvoyées par les outils Verifik :

- **Verifik Verification Workbench (`ui://verifik/workbench.html`)** : panneau d'inspection interactif pour les fiches de vérification KYC/KYB, les scores des pipelines forensiques de Vivacité des documents et l'état du compte.
- **Vehicle Report Viewer (`ui://reports/vehicle-report.html`)** : dossier de véhicule riche et interactif pour les consultations Reports B2C (immatriculation, assurance, contrôles techniques, amendes et export PDF partageable).

---

## Parcours de découverte sécurisé

Demandez à chaque agent de suivre cette séquence en 6 étapes :

1. Appelez **`verifik_account_status`** (gratuit) pour vérifier votre niveau de plan, votre solde de crédits et le mode sandbox.
2. Appelez **`verifik_list_catalog`** (gratuit) et filtrez par `country`, `baseCategory`, `code` ou `smartCheckOnly`.
3. Appelez **`verifik_get_feature`** (gratuit) pour le code de fonctionnalité choisi.
4. Examinez la méthode HTTP exacte, le JSON Schema d'entrée et le coût en crédits.
5. Demandez une approbation humaine explicite (`AWAITING_HUMAN`) avant la première requête qui consomme des crédits.
6. Exécutez l'appel d'outil validé et traitez les données personnelles en toute sécurité, sans journaliser les documents bruts ni les jetons.

## Indicateurs de sécurité et filtres de portée par requête

Le mode **Streamable HTTP hébergé** et le mode **stdio local** permettent tous deux de restreindre les outils exposés pour une sélection plus rapide et plus précise :

| Filtre | Variable d'env. (stdio local) | Paramètre / en-tête (HTTP hébergé) | Valeurs valides / effet |
| :--- | :--- | :--- | :--- |
| **Mode lecture seule** | `VERIFIK_MCP_READ_ONLY=true` | `?read_only=1` or `x-verifik-read-only: true` | Désactive tous les outils de modification (`POST`, `PUT`, `PATCH`, `DELETE`) |
| **Filtre par pays** | `VERIFIK_MCP_COUNTRY=Colombia,Mexico` | `?country=Colombia,Mexico` or `x-verifik-country` | Limite les outils du catalogue aux pays sélectionnés |
| **Filtre par catégorie** | `VERIFIK_MCP_BASE_CATEGORY=identity,transit` | `?base_category=identity,transit` or `x-verifik-base-category` | Catégories exactes du catalogue : `identity`, `business`, `transit`, `background_check`, `verification`, `OCR` |
| **Liste d'autorisation des fonctionnalités** | `VERIFIK_MCP_CODES=code_1,code_2` | `?codes=code_1,code_2` or `x-verifik-codes` | N'expose que les codes de fonctionnalité explicitement approuvés |
| **SmartCheck uniquement** | `VERIFIK_MCP_SMARTCHECK_ONLY=true` | `?smartcheck_only=1` or `x-verifik-smartcheck-only: true` | Limite les outils du catalogue aux sources compatibles avec SmartCheck |

- **Protection contre les actions destructrices** : les outils destructeurs (`verifik_delete_webhook`, `verifik_rotate_webhook_secret`, `verifik_delete_document_liveness`, `face_recognition_persons_delete`) exigent `confirm: true` et l'approbation explicite de l'utilisateur.
- **Sorties compactées** : les blobs base64 et les charges binaires trop volumineux sont compactés automatiquement pour préserver la fenêtre de contexte de l'agent.

---

## Surfaces MCP de Verifik

Verifik propose deux endpoints MCP distincts. Choisissez celui qui convient à votre flux de travail :

| Serveur | Endpoint | Portée |
| :--- | :--- | :--- |
| **MCP de la plateforme Verifik et du catalogue public** | `https://mcp.verifik.co/mcp` | OAuth 2.1 + Bearer ; plus de 240 endpoints nationaux documentés dans 51 pays + SmartEnroll/HumanID, SmartScan, Vivacité des documents, webhooks, SmartFleet, plans unifiés, Reports B2C et MCP Apps |
| **MCP SmartReports** | `https://ai.verifik.co/mcp` | Uniquement les workflows d'orchestration de rapports par lots/PDF de SmartReports et Smart-Agent (11 outils) |

Utilisez [SmartReports MCP et agents IA](/verifik-fr/smart-reports/mcp-and-ai-agents) exclusivement pour les workflows SmartReports. Ne remplacez pas un endpoint par l'autre.

## Étapes suivantes

- [Installer les Agent Skills de Verifik (`skill.md` + skills modulaires par domaine)](/verifik-fr/ai/skills)
- [Créer un jeton API de production dans Smart-Agent](https://ai.verifik.co/settings/api-key)
- [Tester les endpoints de façon interactive dans SmartCheck Playground](https://ai.verifik.co/postman)
- [Parcourir le guide MCP de SmartReports](/verifik-fr/smart-reports/mcp-and-ai-agents)
- [Consulter la spécification OpenAPI 3.1.0](https://docs.verifik.co/openapi.json)
- [Découvrir `@verifik/mcp` sur GitHub](https://github.com/Open-Verifik/verifik-mcp)
