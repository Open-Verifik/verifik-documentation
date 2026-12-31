# Présentation de Team & Access et rôles système

> Guide complet du modèle RBAC du personnel de Verifik : acteurs, pipeline d'évaluation, 8 rôles intégrés, rôles personnalisés, politiques d'endpoints, demandes d'accès JIT et journal d'audit immuable.
> Canonical docs: https://docs.verifik.co/verifik-fr/team-and-access/overview-and-roles/

Les espaces de travail Verifik distinguent la responsabilité de la facturation (**propriétaire de l'espace de travail**) des opérateurs humains délégués (**personnel**) et des identifiants machine à portée limitée (**clés API de sous-équipe**). Chaque requête `/v2/...` protégée passe par un pipeline de contrôle d'accès déterministe à plusieurs niveaux qui combine **RBAC par module et action**, **listes d'autorisation/de blocage d'endpoints**, **portée et budgets mensuels des sous-équipes**, **politiques de centre de coûts (CECO)**, **autorisations temporaires juste-à-temps (JIT)** et **piste d'audit immuable**.

> **INFO: Rétrocompatibilité sans impact**
Les espaces de travail qui n'ont configuré ni politiques RBAC du personnel, ni rôles personnalisés, ni sous-équipes continuent de fonctionner sans aucune rupture :
- Les **propriétaires de l'espace de travail** et les **SuperAdmins** ne sont soumis à aucune limite de rôle, portée d'équipe ni blocage budgétaire du personnel.
- Les **comptes non configurés** (`ClientSettings` absent ou `staffAccessPolicy.teamScopedVisibility` désactivé) n'appliquent aucun filtrage par équipe en lecture ou en écriture.
- Les **anciens identifiants de rôle en espagnol** (`administrador`, `desarrollador`, `contabilidad`, `empleado`) sont convertis de façon transparente vers leurs préréglages système canoniques.
- Les **JWT de session d'utilisateurs finaux hors personnel** (par exemple les sessions de demandeurs SmartEnroll ou SmartAccess sans `staffId`) passent sans problème le middleware RBAC du personnel, tout en restant bloqués sur les endpoints `owner_only`.

---

## Acteurs et types de jetons

| Acteur / identifiant | Claims JWT caractéristiques | Comportement du rôle / de la portée | Cas d'usage typique |
| --- | --- | --- | --- |
| **Propriétaire de l'espace de travail** | `clientId` sans `staffId` ni `teamId` | Autorisations complètes (`*`) ; peut supprimer les paramètres de l'espace de travail et gérer toutes les équipes et tous les rôles | Créateur du compte, administrateur racine de la sécurité et de la facturation |
| **Membre du personnel** | `clientId` + `staffId` | Soumis aux autorisations effectives (rôle, dérogation, JIT), à la politique d'endpoints et à la portée d'équipe | Utilisateurs du portail, responsables pays, auditeurs |
| **Clé API d'équipe** | `clientId` + `teamId` | Lié au `monthlyBudget`, à l'`endpointPolicy`, au verrouillage CECO et à la propriété des ressources d'une seule sous-équipe | Microservices backend, processus par pays, scripts de lots |
| **JWT de session d'utilisateur final** | Jeton de session sans `staffId` (`appRegistrationId`, etc.) | Exempté des contrôles d'autorisations du personnel ; bloqué sur les actions d'administration `owner_only` | Parcours KYC, détection de vivacité et connexion de l'utilisateur final |

---

## Pipeline d'évaluation des accès

Chaque requête d'un membre du personnel authentifié ou d'une clé API d'équipe est évaluée dans un ordre strict avant tout appel aux registres en amont ou à la facturation :

```text
Incoming Request (Authorization: Bearer <JWT>)
   │
   ├─► 1. JWT Verification & Revocation Check
   │      (client JWTPhrase for owner tokens; staff JWTPhrase for staff tokens)
   │
   ├─► 2. Effective Permission Resolution (Staff)
   │      customPermissions || customRole.permissions || DEFAULT_MATRIX[role]
   │      + Active non-revoked temporaryGrants
   │      - Hard Owner-only guardrail (workspaceSettings.delete = false)
   │
   ├─► 3. Route Module/Action RBAC Check
   │      Requires (resource, action) → 403 insufficient_staff_permissions
   │
   ├─► 4. Endpoint Policy Evaluation (Staff > Team > Role)
   │      mode: "all" | "allowlist" | "blocklist" on /v2/... path
   │
   ├─► 5. Sub-Team Budget & CECO Lock Check (API lookups & SmartReports)
   │      - Active & monthly/feature budget OK → 403 team_paused / team_budget_exceeded
   │      - Valid x-cost-center vs allowedCostCenters → 400 cost_center_not_allowed_for_team
   │
   ├─► 6. Team-Scoped Visibility Filter (when teamScopedVisibility = true)
   │      Read union: primary team + additionalTeams + parentTeam descendants
   │      Cross-team mutation → 403 team_out_of_scope
   │
   └─► 7. Immutable Audit Trail (StaffAuditLog)
          Logs actor, action, resourceType, team, IP, userAgent, metadata
```

---

## Ordre de résolution des autorisations et garde-fous

Lors du calcul des autorisations effectives d'un membre du personnel (`GET /v2/staff/me/permissions`) :

1. **Rôle personnalisé (`customRole`)** : si le membre du personnel référence un `ClientRole`, la matrice normalisée de ce rôle sert de base ; sinon, le préréglage système intégré (`DEFAULT_MATRIX_CODES[role]`) est utilisé.
2. **Dérogation individuelle (`customPermissions`)** : lorsqu'il est défini directement sur l'enregistrement `Staff`, `customPermissions` remplace la matrice du rôle comme base.
3. **Autorisations temporaires (`temporaryGrants`)** : les autorisations actives et non révoquées dont `expiresAt` est dans le futur (ou `null` pour les autorisations permanentes) sont fusionnées de façon additive (`true` débloque la paire `(resource, action)` accordée sans élargir les autres modules).
4. **Compatibilité des anciens rôles personnalisés** : les rôles personnalisés créés avant l'introduction de `smartReportsResults` héritent automatiquement des indicateurs `smartReportsBatch`, sauf si `smartReportsResults` est configuré explicitement.
5. **Garde-fou réservé au propriétaire** : `workspaceSettings.delete` est toujours forcé à `false` pour tous les rôles et dérogations du personnel.
6. **Protection contre l'élévation de privilèges** : aucun membre du personnel (y compris `admin` ou `team_manager`) ne peut créer un rôle, attribuer un rôle ou accorder des dérogations dépassant ses propres autorisations effectives ; toute tentative déclenche `403 cannot_escalate_permissions`.

---

## Rôles système intégrés

Chaque membre du personnel invité reçoit l'un des **8 préréglages système intégrés et immuables** (ou un rôle personnalisé propre au locataire via `POST /v2/client-roles`) :

| Identifiant du rôle | Profil | Capacités principales | Principales restrictions et limites |
| --- | --- | --- | --- |
| `admin` | Administrateur de l'espace de travail | CRUD complet, exécution, approbation et export sur tous les modules opérationnels ; `team.readAll` + `team.manageOwnTeam` ; gestion des clés API | Ne peut pas supprimer les paramètres de l'espace de travail (`workspaceSettings.delete`) ni dépasser son propre plafond d'autorisations |
| `team_manager` | Responsable de pays / département | Gère le personnel, les sous-équipes enfants, les budgets mensuels, les demandes d'accès (`team.manageOwnTeam`), les opérations et l'export des relevés CECO (`billingUsage.export`) | Strictement limité à sa propre `team`, à `additionalTeams` et aux descendants de `parentTeam` ; aucun accès aux crédits/cartes de l'espace de travail, à la création de clés API ni aux équipes sœurs |
| `compliance_officer` | Examinateur KYC / KYB et flotte | Approuve/rejette les dossiers KYC et KYB, prend en charge les règles/alertes SmartFleet, exécute des vérifications, exporte des rapports de conformité | Pas de gestion des clés API, de modification de la facturation ni d'administration d'équipe |
| `developer` | Ingénieur d'intégration | SmartCheck Playground complet, projets/flux, modèles, webhooks (`manageKeys`), clés API (`create`/`delete`/`manageKeys`), consultations techniques | Pas d'approbation KYC/KYB manuelle ni de gestion de la facturation ou des équipes |
| `finance` | Facturation et comptabilité | Gère les crédits, cartes, abonnements, factures, centres de coûts (`CO`/`CECO`) et les exports de consommation et de relevés CECO | Aucun accès aux dossiers contenant des données personnelles (`SmartEnroll`, `SmartBusiness`), à l'API Playground ni aux clés API |
| `operator` | Opérations de vérification quotidiennes | Exécute les vérifications API, SmartScan, la biométrie, les préréglages et tâches SmartBatch, SmartLinks et les mises à jour opérationnelles de flotte | Ne peut pas gérer les équipes, la facturation ou les clés API, ni supprimer les configurations essentielles |
| `report_builder` | Concepteur de modèles de documents | Conçoit les modèles SmartReport et les configurations de lots (`smartReportsTemplates` et `smartReportsBatch`) | Aucun accès aux résultats de rapports exécutés (`smartReportsResults`), aux données personnelles des demandeurs, aux clés API ni à la facturation (`allowAccessRequests: false`) |
| `viewer` | Auditeur en lecture seule stricte | Consultation en lecture seule des tableaux de bord, dossiers, statuts de surveillance, synthèses de consommation et rapports sans données personnelles | Aucune modification, exécution, exportation ni commande d'administration |

### Conversion des anciens identifiants de rôle

| Ancien identifiant | Rôle canonique correspondant |
| --- | --- |
| `administrador` | `admin` |
| `desarrollador` | `developer` |
| `contabilidad` | `finance` |
| `empleado` | `operator` |
| *Toute chaîne non reconnue* | `viewer` (moindre privilège par sécurité) |

> **TIP: Besoin de la matrice complète des 27 modules ?**
Consultez [API, matrice des autorisations et référence MCP](/verifik-fr/team-and-access/api-and-permissions-reference) pour toutes les clés de ressource des modules, les codes d'action (`RCUDEAXKLM`), la liste des endpoints, le catalogue d'erreurs et les 24 outils MCP.

---

## Rôles personnalisés et politiques d'endpoints

Les administrateurs et propriétaires de l'espace de travail peuvent consulter tous les préréglages intégrés, en dupliquer un comme point de départ ou créer des rôles personnalisés avec des politiques d'URL par endpoint (`mode: "all" | "allowlist" | "blocklist"`).

#### cURL

```bash
# 1. Inspect the live catalog (resources, actions, built-in presets, custom roles)
curl -X GET https://api.verifik.co/v2/client-roles/catalog \
  -H "Authorization: Bearer $VERIFIK_JWT"

# 2. Duplicate a built-in role preset (for example report_builder or operator)
curl -X POST https://api.verifik.co/v2/client-roles/report_builder/duplicate \
  -H "Authorization: Bearer $VERIFIK_JWT" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Senior Template Designer",
    "slug": "senior-template-designer",
    "description": "Designs SmartReport templates with export preview access"
  }'

# 3. Create a custom role with an endpoint allowlist policy
curl -X POST https://api.verifik.co/v2/client-roles \
  -H "Authorization: Bearer $VERIFIK_JWT" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Colombia KYC Reviewer",
    "basedOn": "compliance_officer",
    "allowAccessRequests": true,
    "requestableResources": ["smartReportsResults", "smartBusinessRecords"],
    "endpointPolicy": {
      "mode": "allowlist",
      "features": ["/v2/co/cedula", "/v2/co/runt/vehiculo", "/v2/smart-reports"]
    }
  }'
```

#### JavaScript

```javascript
const headers = {
  Authorization: `Bearer ${process.env.VERIFIK_JWT}`,
  "Content-Type": "application/json",
};

// Create a country-restricted KYC Reviewer custom role
const response = await fetch("https://api.verifik.co/v2/client-roles", {
  method: "POST",
  headers,
  body: JSON.stringify({
    name: "Colombia KYC Reviewer",
    basedOn: "compliance_officer",
    allowAccessRequests: true,
    requestableResources: ["smartReportsResults", "smartBusinessRecords"],
    endpointPolicy: {
      mode: "allowlist",
      features: ["/v2/co/cedula", "/v2/co/runt/vehiculo", "/v2/smart-reports"],
    },
  }),
});

const { data } = await response.json();
console.log("Created role:", data._id);
```

---

## Demandes d'accès juste-à-temps (JIT) et révocation

Lorsqu'un membre du personnel atteint une ressource restreinte ou que le budget de sa sous-équipe est épuisé, Verifik renvoie `403` avec `canRequestAccess: true` (sauf si cela est désactivé sur le rôle, comme pour `report_builder` où `allowAccessRequests` vaut `false` par défaut).

1. **Soumettre une demande (`POST /v2/staff-access-requests`)** : `type` accepte `"resource_access"`, `"role_upgrade"` ou `"budget_increase"`, avec une durée demandée de `"24h"`, `"7d"`, `"30d"` ou `"permanent"`.
2. **Consulter ses propres demandes (`GET /v2/staff-access-requests/mine`)** ou les **annuler (`POST /v2/staff-access-requests/:id/cancel`)**.
3. **Approbation/rejet selon la portée** :
   - Les propriétaires de l'espace de travail et les administrateurs disposant de `team.readAll` examinent toutes les demandes de l'espace de travail.
   - Les responsables `team_manager` peuvent approuver ou rejeter les demandes **uniquement** pour le personnel de leurs propres sous-équipes, sous-équipes supplémentaires ou descendantes (sinon `403 team_out_of_scope`).
4. **Révocation immédiate** :
   - Appelez `POST /v2/staff-access-requests/:id/revoke` (ou `DELETE /v2/staff/:id/grants/:grantId`) pour faire expirer immédiatement une autorisation temporaire.
   - Appelez `POST /v2/staff/:id/revoke-session` pour renouveler le `JWTPhrase` du membre du personnel et invalider immédiatement tous ses JWT actifs.

#### cURL

```bash
# Staff submits a 7-day temporary access request
curl -X POST https://api.verifik.co/v2/staff-access-requests \
  -H "Authorization: Bearer $STAFF_JWT" \
  -H "Content-Type: application/json" \
  -d '{
    "type": "resource_access",
    "requestedResource": "smartReportsResults",
    "requestedAction": "read",
    "requestedDuration": "7d",
    "reason": "Temporary incident audit for Colombia November batch"
  }'

# Team Manager or Admin approves or revokes the request
curl -X POST https://api.verifik.co/v2/staff-access-requests/<REQUEST_ID>/approve \
  -H "Authorization: Bearer $MANAGER_JWT" \
  -H "Content-Type: application/json" \
  -d '{"reviewNotes": "Approved for Q4 reconciliation"}'

curl -X POST https://api.verifik.co/v2/staff-access-requests/<REQUEST_ID>/revoke \
  -H "Authorization: Bearer $MANAGER_JWT"
```

#### JavaScript

```javascript
// Approve a pending access request as a Team Manager or Admin
await fetch(
  `https://api.verifik.co/v2/staff-access-requests/${requestId}/approve`,
  {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.MANAGER_JWT}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ reviewNotes: "Approved for Q4 reconciliation" }),
  }
);

// Immediately revoke a staff member's active JWT sessions
await fetch(`https://api.verifik.co/v2/staff/${staffId}/revoke-session`, {
  method: "POST",
  headers: { Authorization: `Bearer ${process.env.MANAGER_JWT}` },
});
```

---

## Piste d'audit immuable RBAC et équipes

Chaque modification sensible pour la sécurité enregistre un document `StaffAuditLog` immuable contenant l'identité de l'acteur, la ressource cible, le contexte de sous-équipe, l'adresse IP, l'agent utilisateur et les métadonnées structurées des différences.

- **Endpoint** : `GET https://api.verifik.co/v2/staff-audit-logs`
- **Autorisation requise** : `team.read`
- **Visibilité limitée** : les administrateurs globaux (`team.readAll`) consultent tous les journaux de l'espace de travail ; les appelants `team_manager` ne voient que les événements liés aux sous-équipes qu'ils gèrent (`team` + `additionalTeams` + descendantes) ou déclenchés par eux-mêmes.
- **Paramètres de requête** :
  - `team` : filtrer par ObjectId de sous-équipe
  - `action` : filtrer par action d'événement exacte (par exemple `staff.update`, `staff.invite`, `team.create`, `team.api_key_create`, `access_request.approve`, `smart_report.signed_download`)
  - `resourceType`: `staff` | `team` | `clientRole` | `staffAccessRequest` | `clientSettings` | `smartReport` | `smartReportTemplate` | `batchConfiguration`
  - `startDate`, `endDate` : bornes de date/heure ISO-8601
  - `page`, `limit` : pagination (`limit <= 200`)
  - `format` : `json` (par défaut) ou `csv` (neutralise les préfixes de formule de tableur `=`, `+`, `-`, `@`, tabulation, CR)

```json
{
  "data": [
    {
      "_id": "6741f09a2b3c4d5e6f708111",
      "client": "674011112222333344445555",
      "team": "6740aaaa1111222233334444",
      "actorType": "staff",
      "actorEmail": "latam-lead@company.com",
      "action": "access_request.approve",
      "resourceType": "staffAccessRequest",
      "resourceId": "6741ef102b3c4d5e6f708001",
      "ipAddress": "198.51.100.12",
      "createdAt": "2026-11-27T18:22:10.412Z"
    }
  ],
  "meta": { "page": 1, "limit": 50, "total": 1 }
}
```

## Étapes suivantes

- [Sous-équipes, hiérarchie et visibilité limitée](/verifik-fr/team-and-access/sub-teams-and-visibility)
- [Guide de configuration d'entreprise multi-pays](/verifik-fr/team-and-access/multi-country-setup-guide)
- [API, matrice complète et référence MCP](/verifik-fr/team-and-access/api-and-permissions-reference)
