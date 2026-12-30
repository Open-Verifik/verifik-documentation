# Configuration d'entreprise multi-pays et multi-unités

> Guide d'entreprise étape par étape : centres de coûts (CECO), Sub-Teams hiérarchiques, responsables pays, créateurs de documents isolés, liens PDF signés, relevés CECO mensuels et automatisation MCP.
> Canonical docs: https://docs.verifik.co/verifik-fr/team-and-access/multi-country-setup-guide/

Ce guide explique comment configurer une organisation présente dans plusieurs pays ou unités (par exemple Colombie, Mexique, Pérou et Chili) partageant un même compte de facturation Verifik, avec isolation stricte des données personnelles, limites budgétaires, partage de rapports signés et rapprochement financier mensuel par centre de coûts (CECO).

---

## Étape 1 : créer des centres de coûts (CECO) par pays ou unité

Créez un centre de coûts (`POST /v2/cost-centers`) pour chaque poste comptable :

#### cURL

```bash
curl -X POST https://api.verifik.co/v2/cost-centers \
  -H "Authorization: Bearer $OWNER_JWT" \
  -H "Content-Type: application/json" \
  -d '{
    "code": "CO-OPS",
    "name": "Colombia Driver Operations",
    "country": "CO"
  }'
```

#### JavaScript

```javascript
for (const ceco of [
  { code: "CO-OPS", name: "Colombia Driver Operations", country: "CO" },
  { code: "MX-OPS", name: "Mexico Driver Operations", country: "MX" },
  { code: "PE-OPS", name: "Peru Driver Operations", country: "PE" },
]) {
  await fetch("https://api.verifik.co/v2/cost-centers", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.OWNER_JWT}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(ceco),
  });
}
```

---

## Étape 2 : créer la hiérarchie des Sub-Teams régionales et nationales

1. Créez si besoin une équipe parente régionale (`LATAM Regional`) pour qu'un responsable régional avec le rôle `team_manager` supervise tous les pays à la fois.
2. Créez les équipes nationales en définissant `parentTeam`, `defaultCostCenter`, `allowedCostCenters`, `enforceCostCenter: true` et `monthlyBudget`.

```bash
# 1. Parent regional team
curl -X POST https://api.verifik.co/v2/teams \
  -H "Authorization: Bearer $OWNER_JWT" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "LATAM Regional",
    "color": "indigo",
    "description": "Umbrella team for Latin America operations"
  }'

# 2. Country child team locked to CO-OPS with $1,500/mo hard budget
curl -X POST https://api.verifik.co/v2/teams \
  -H "Authorization: Bearer $OWNER_JWT" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Colombia Ops",
    "color": "emerald",
    "parentTeam": "<LATAM_TEAM_ID>",
    "defaultCostCenter": "<CO_OPS_CECO_ID>",
    "allowedCostCenters": ["<CO_OPS_CECO_ID>"],
    "enforceCostCenter": true,
    "monthlyBudget": 1500,
    "budgetEnforcement": "hard"
  }'
```

---

## Étape 3 : activer l'isolation stricte et publier les modèles partagés

Mettez à jour la politique d'accès de votre espace de travail dans **Team & Access → Access Policy** ou via `PUT /v2/client-settings/:id` :

```bash
curl -X PUT https://api.verifik.co/v2/client-settings/<CLIENT_SETTINGS_ID> \
  -H "Authorization: Bearer $OWNER_JWT" \
  -H "Content-Type: application/json" \
  -d '{
    "staffAccessPolicy": {
      "teamScopedVisibility": true,
      "requireTeamApiKeys": true
    }
  }'
```

- Marquez les modèles de rapport centraux (`SmartReportTemplates`, `BatchConfigurations`, `Projects`, `ProjectFlows`) comme partagés dans l'espace de travail, afin que chaque pays exécute le même modèle sans copier les définitions :

```bash
curl -X POST https://api.verifik.co/v2/teams/<TEMPLATE_TEAM_ID>/assign \
  -H "Authorization: Bearer $OWNER_JWT" \
  -H "Content-Type: application/json" \
  -d '{
    "resourceType": "smartReportTemplates",
    "ids": ["<TEMPLATE_ID_1>", "<TEMPLATE_ID_2>"],
    "visibility": "workspace"
  }'
```

> **CAUTION: Avant d'activer `requireTeamApiKeys` en production**
Créez et déployez les clés API de sous-équipe dans chaque service serveur à serveur **avant** de passer à `requireTeamApiKeys: true`. Les anciennes clés API client sans claim `teamId` reçoivent `403 team_api_key_required` dès que l'application de la règle est activée.

---

## Étape 4 : intégrer les responsables, les auditeurs et les concepteurs de documents

- **Responsables pays / régionaux (`team_manager`)** : invitez-les avec `"role": "team_manager"` et `"team": ""` (ou `""`). Ils peuvent inviter des opérateurs dans leur sous-arborescence, ajuster les équipes enfants et les budgets, approuver les demandes d'accès, exporter les relevés CECO et lire les journaux d'audit de leurs propres équipes.
- **Réviseurs multi-pays (`additionalTeams`)** : transmettez `"additionalTeams": ["", ""]` sur `POST /v2/staff` ou `PUT /v2/staff/:id` pour que les responsables suppléants ou les auditeurs régionaux consultent plusieurs pays sans leur accorder `team.readAll`.
- **Concepteurs de modèles (`report_builder`)** : attribuez `"role": "report_builder"` pour que les concepteurs gèrent les mises en page PDF et les préréglages de lots sans aucun accès aux résultats exécutés, aux données personnelles des demandeurs ni aux clés API.

---

## Étape 5 : partager les PDF générés en toute sécurité avec des liens signés

Lorsque les équipes conformité ou opérations doivent partager un rapport PDF en externe sans exposer de jetons Bearer de longue durée, générez une URL signée HMAC de courte durée (`ttlSeconds` plafonné à `86400` / 24 heures) :

```bash
curl -X POST https://api.verifik.co/v2/smart-reports/<REPORT_ID>/signed-link \
  -H "Authorization: Bearer $STAFF_OR_OWNER_JWT" \
  -H "Content-Type: application/json" \
  -d '{
    "ttlSeconds": 3600,
    "rowIndex": 0
  }'
```

Toute personne disposant de l'`url` signée renvoyée peut télécharger le PDF jusqu'à son expiration ; les signatures expirées ou altérées renvoient `401` / `403`. Les requêtes `GET /v2/smart-reports/:id/download` normales, sans `sig` / `exp`, restent soumises à l'authentification standard Bearer JWT + RBAC.

---

## Étape 6 : exporter les relevés financiers mensuels par CECO

Rapprochez toutes les dépenses de requêtes API et les crédits SmartReport mesurés, regroupés par **centre de coûts + sous-équipe** (avec les 5 principaux endpoints par CECO), sans consommer de crédits :

#### cURL

```bash
# JSON breakdown
curl -X GET "https://api.verifik.co/v2/usage/cost-center-statement?period=2026-11&format=json" \
  -H "Authorization: Bearer $FINANCE_OR_MANAGER_JWT"

# Multi-sheet Excel workbook (CECO Statement + Top Endpoints)
curl -L -X GET "https://api.verifik.co/v2/usage/cost-center-statement?period=2026-11&format=xlsx" \
  -H "Authorization: Bearer $FINANCE_OR_MANAGER_JWT" \
  -o verifik-ceco-2026-11.xlsx
```

#### JavaScript

```javascript
const url = new URL("https://api.verifik.co/v2/usage/cost-center-statement");
url.searchParams.set("period", "2026-11");
url.searchParams.set("format", "json");

const res = await fetch(url, {
  headers: { Authorization: `Bearer ${process.env.FINANCE_OR_MANAGER_JWT}` },
});

const { data } = await res.json();
console.log("Total spend USD:", data.totals.totalSpendUsd);
console.table(data.rows);
```

Exemple de sortie JSON :

```json
{
  "data": {
    "period": "2026-11",
    "totals": {
      "apiRequests": 18420,
      "apiSpendUsd": 921.5,
      "smartReportCreditsUsd": 142.25,
      "totalSpendUsd": 1063.75
    },
    "rows": [
      {
        "costCenterCode": "CO-OPS",
        "teamName": "Colombia Ops",
        "apiRequests": 12100,
        "apiSpendUsd": 605.0,
        "smartReportCreditsUsd": 95.0,
        "totalSpendUsd": 700.0,
        "topEndpoints": [
          { "endpoint": "/v2/co/cedula", "requests": 8400, "spendUsd": 420.0 }
        ]
      }
    ]
  }
}
```

Vous pouvez aussi consulter et exporter visuellement le relevé CECO mensuel dans [Settings → Usage Report](https://ai.verifik.co/settings/usage-report) sur le portail Smart-Agent.

---

## Liste de contrôle des bonnes pratiques de déploiement en entreprise

1. **Créez d'abord les CECO et les sous-équipes** (`teamScopedVisibility` désactivé) pendant que vous organisez les ressources via `POST /v2/teams/:id/assign`.
2. **Créez des clés API de sous-équipe** par service et vérifiez l'attribution CECO dans `GET /v2/usage/cost-center-statement?format=json`.
3. **Vérifiez les attributions de rôles et la piste d'audit** via `GET /v2/staff/me/permissions` et `GET /v2/staff-audit-logs`.
4. **Activez `teamScopedVisibility: true`**, vérifiez l'isolation entre pays, puis activez enfin **`requireTeamApiKeys: true`** lorsqu'aucune ancienne clé client n'est plus active dans les processus automatisés.

---

## Automatiser la configuration via MCP (`https://ai.verifik.co/mcp`)

Les assistants IA de développement et d'exploitation (Claude, Cursor, Gemini) peuvent provisionner toute la hiérarchie, créer des clés API d'équipe, consulter les journaux d'audit, créer des liens signés et télécharger les relevés CECO directement via le serveur MCP de Verifik, grâce à **24 outils Team/RBAC dédiés**. Consultez [API, matrice complète et référence MCP](/verifik-fr/team-and-access/api-and-permissions-reference#ai-agent--mcp-integration) pour la configuration du client et le catalogue complet des outils.
