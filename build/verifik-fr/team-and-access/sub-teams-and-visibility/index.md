# Sous-équipes, hiérarchie et visibilité limitée

> Isolez les données par pays ou unité opérationnelle grâce aux sous-équipes hiérarchiques (parentTeam), aux rattachements secondaires (additionalTeams), aux budgets mensuels et par endpoint, au verrouillage des centres de coûts et aux clés API d'équipe.
> Canonical docs: https://docs.verifik.co/verifik-fr/team-and-access/sub-teams-and-visibility/

Les sous-équipes permettent aux entreprises présentes dans plusieurs pays, marques ou départements de travailler avec un seul portefeuille de facturation Verifik, tout en isolant les données personnelles sensibles, en appliquant des plafonds de dépenses mensuels, en verrouillant les centres de coûts (CECO) et en émettant des identifiants API serveur à serveur à portée limitée.

---

## Modèle de sous-équipe et hiérarchie `parentTeam`

Chaque sous-équipe peut être rattachée à une **`parentTeam`**, ce qui permet un héritage régional ou départemental clair sans dupliquer les espaces de travail :

```text
Workspace (Owner / Global Admin)
 ├── LATAM Regional (parentTeam: null, team_manager sees all children)
 │    ├── Colombia Ops (parentTeam: LATAM Regional, CECO: CO-OPS, $1,500/mo)
 │    └── Mexico Ops   (parentTeam: LATAM Regional, CECO: MX-OPS, $2,000/mo)
 └── Shared Risk Templates (visibility: "workspace" blueprints, no PII results)
```

- **Détection de cycles** : la création ou la mise à jour d'une équipe valide son ascendance afin de rejeter les autoréférences directes et les boucles transitives (`A -> B -> A`).
- **Suppression sécurisée (`DELETE /v2/teams/:id`)** :
  - Les équipes enfants directes sont automatiquement rattachées à la `parentTeam` de l'équipe supprimée (`null` s'il s'agissait d'une équipe racine).
  - Les références dans `Staff.additionalTeams` sont automatiquement retirées et nettoyées.
  - Transmettez `reassignToTeamId` dans la requête ou le corps pour migrer de façon atomique les membres principaux du personnel et les ressources détenues par l'équipe.

---

## Rattachement principal (`team`) et secondaire (`additionalTeams`)

Verifik distingue l'**équipe principale** d'un membre du personnel de ses éventuels **rattachements secondaires** :

- **`team`** *(sous-équipe principale)* : équipe de rattachement unique à laquelle sont attribués les rapports, lots, projets et consultations créés lorsqu'un membre du personnel effectue des actions dans le portail.
- **`additionalTeams`** *(tableau secondaire, jusqu'à 20 identifiants d'équipe)* : accorde un accès en lecture entre unités (et des droits de gestion de la sous-arborescence pour un `team_manager`) sans créer de comptes de personnel en double.

Pour tout membre du personnel, l'ensemble effectif des sous-équipes visibles (`teamIds`) est l'union :

`primary team` ∪ `additionalTeams` ∪ `all recursive parentTeam descendants`

> **WARNING: Protection contre l'élévation de privilèges et limites d'écriture**
`additionalTeams` accorde une visibilité en lecture et en gestion (selon le rôle), tandis que la création de ressources via `POST`/`PUT` reste rattachée aux équipes comprises dans la portée autorisée de l'acteur. Attribuer une équipe hors de la portée gérée par l'appelant renvoie `403 team_out_of_scope`.

---

## Budgets mensuels, plafonds par endpoint et augmentations

Chaque sous-équipe suit sa consommation de crédits en direct par mois de facturation UTC et applique les limites avant l'appel des fournisseurs de vérification en amont :

| Champ | Objectif | Comportement |
| --- | --- | --- |
| `status` | `"active"` or `"paused"` | Les équipes suspendues renvoient immédiatement `403 team_paused` |
| `monthlyBudget` | Plafond de crédits de l'espace de travail (USD) ou `null` pour illimité | Évalué avant l'exécution des consultations API et des SmartReports mesurés |
| `budgetEnforcement` | `"hard"` (par défaut) ou `"soft"` | `"hard"` bloque à `>= 100%` avec `403 team_budget_exceeded` ; `"soft"` autorise l'exécution tout en émettant des métadonnées et alertes d'avertissement |
| `featureBudgets` | Tableau de plafonds `{ endpointPrefix, monthlyLimit }` | Plafonne individuellement les sources coûteuses (par exemple `/v2/co/runt/vehiculo`) et renvoie `403 team_feature_budget_exceeded` |

### Augmentations de budget temporaires et récurrentes (`POST /v2/teams/:id/boost`)

Lorsqu'une équipe régionale atteint son plafond mensuel en pleine campagne, un `team_manager` (dans sa sous-arborescence) ou un administrateur global peut augmenter la capacité sans modifier la politique de base de l'équipe :

```bash
curl -X POST https://api.verifik.co/v2/teams/<TEAM_ID>/boost \
  -H "Authorization: Bearer $MANAGER_JWT" \
  -H "Content-Type: application/json" \
  -d '{
    "amount": 250,
    "mode": "current_month",
    "reason": "Month-end driver onboarding surge"
  }'
```

---

## Verrouillage des centres de coûts (CECO) et ordre de résolution

Les sous-équipes sont directement liées aux centres de coûts Verifik (`POST /v2/cost-centers`), de sorte que chaque appel de vérification et chaque exécution de SmartReport porte une imputation comptable exacte :

- **`defaultCostCenter`** : appliqué automatiquement lorsqu'un appelant de cette sous-équipe (personnel ou clé API d'équipe) omet l'en-tête `x-cost-center`.
- **`allowedCostCenters`** : liste des identifiants de centres de coûts autorisés pour l'équipe.
- **`enforceCostCenter`** : lorsque la valeur est `true`, toute requête indiquant un `x-cost-center` hors de `[defaultCostCenter, ...allowedCostCenters]` est rejetée **avant** l'exécution en amont ou la facturation avec `400 cost_center_not_allowed_for_team`.

---

## Visibilité par équipe (`teamScopedVisibility`) et modèles partagés

Par défaut, sur les anciens comptes, tout le personnel disposant de l'autorisation de lecture d'un module voit les enregistrements de l'ensemble de l'espace de travail. Pour imposer une isolation stricte des sous-équipes, définissez `staffAccessPolicy.teamScopedVisibility: true` via `PUT /v2/client-settings` (ou **Team & Access → Access Policy**).

Une fois l'option activée, les appelants sans `team.readAll` sont limités à leurs `teamIds` effectifs sur ces **11 collections de ressources** :

1. `SmartReport`
2. `SmartBatch`
3. `BatchConfiguration`
4. `SmartReportTemplate`
5. `Project`
6. `ProjectFlow`
7. `AppRegistration`
8. `DocumentValidation`
9. `BiometricValidation`
10. `APIRequest` (historique des consultations et de la consommation)
11. `StaffAuditLog`

### Modèles de configuration partagés (`visibility: "workspace"`)

Pour les équipes disposant de concepteurs centralisés (comme un `report_builder`) qui créent des modèles réutilisables exécutés indépendamment par chaque équipe pays :

- `SmartReportTemplate`, `BatchConfiguration`, `Project` et `ProjectFlow` prennent en charge **`visibility: "workspace"`**.
- Le personnel de toute sous-équipe peut **lire** et exécuter ces modèles partagés, tandis que les **exécutions, PDF et données personnelles des demandeurs (`SmartReport`, `SmartBatch`, `AppRegistration`) restent strictement cloisonnés** au sein de l'équipe qui les exécute.
- Attribuez en masse des ressources existantes ou activez/désactivez la visibilité des modèles partagés avec `POST /v2/teams/:id/assign`.

---

## Clés API d'équipe (`POST /v2/teams/:id/api-keys`)

Au lieu de distribuer un jeton d'espace de travail sans portée définie à tous les microservices des pays, créez une clé API de sous-équipe dédiée (`{ clientId, teamId }`).

#### cURL

```bash
# 1. Mint a Sub-Team API key
curl -X POST https://api.verifik.co/v2/teams/<CO_TEAM_ID>/api-keys \
  -H "Authorization: Bearer $OWNER_OR_ADMIN_JWT" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "colombia-kyc-worker",
    "expiresIn": "1y"
  }'

# 2. Call any lookup or SmartReport endpoint using that Team API Key
curl -X POST https://api.verifik.co/v2/smart-reports/run \
  -H "Authorization: Bearer $CO_TEAM_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "systemKey": "co.citizen.comprehensive",
    "inputs": { "documentType": "CC", "documentNumber": "123456789" },
    "mode": "sync",
    "generatePdf": true
  }'
```

#### JavaScript

```javascript
// Execute a SmartReport run with a Team-Scoped API Key
// Automatically attributes CECO, checks team monthlyBudget, enforces endpointPolicy,
// and tags the resulting SmartBatch + SmartReport with team = <CO_TEAM_ID>.
const res = await fetch("https://api.verifik.co/v2/smart-reports/run", {
  method: "POST",
  headers: {
    Authorization: `Bearer ${process.env.CO_TEAM_API_KEY}`,
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    systemKey: "co.citizen.comprehensive",
    inputs: { documentType: "CC", documentNumber: "123456789" },
    mode: "sync",
    generatePdf: true,
  }),
});

const payload = await res.json();
```

Lorsque **`staffAccessPolicy.requireTeamApiKeys: true`** est activé dans les paramètres de l'espace de travail, les clés API client simples sans claim `teamId` sont rejetées par les endpoints d'exécution d'API avec `403 team_api_key_required`.

> **TIP: Suite de cette section**
- Prêt à déployer dans plusieurs pays ? Lisez le [guide de configuration d'entreprise multi-pays](/verifik-fr/team-and-access/multi-country-setup-guide).
- Besoin des codes exacts de la matrice, des payloads d'erreur ou des noms d'outils MCP ? Consultez [API, matrice complète et référence MCP](/verifik-fr/team-and-access/api-and-permissions-reference).
