# API, matrice des autorisations et référence MCP

> Matrice complète des permissions RBAC (27 modules, 8 rôles), référence des endpoints REST, catalogue d'erreurs structurées et 24 outils MCP pour automatiser le contrôle d'accès.
> Canonical docs: https://docs.verifik.co/verifik-fr/team-and-access/api-and-permissions-reference/

Cette référence présente chaque clé de ressource, code d'action, endpoint REST, réponse d'erreur structurée et outil MCP du RBAC Staff et des Sub-Teams de Verifik.

---

## Légende des codes d'action

Verifik évalue les permissions par couple `(resource, action)` sur **27 ressources** et **10 actions précises** :

| Code | Clé d'action | Signification |
| --- | --- | --- |
| `R` | `read` | Consulter tableaux de bord, enregistrements, configurations ou journaux |
| `C` | `create` | Créer des enregistrements, invitations, équipes, préréglages ou exécutions |
| `U` | `update` | Modifier des enregistrements, modèles, rôles ou politiques d'équipe |
| `D` | `delete` | Supprimer des enregistrements, modèles ou équipes, ou révoquer des clés API |
| `E` | `execute` | Lancer des consultations payantes, SmartScan, de la biométrie ou SmartBatch |
| `A` | `approve` | Approuver ou rejeter dossiers KYC, entreprises KYB, alertes ou demandes d'accès JIT |
| `X` | `export` | Exporter des rapports CSV/XLSX, générer/envoyer/télécharger des PDF, créer des liens signés |
| `K` | `manageKeys` | Créer et gérer clés API, secrets de webhook ou clés d'espace de travail |
| `L` | `readAll` | Contourner l'isolation de lecture des Sub-Teams (`teamScopedVisibility`) dans tout l'espace de travail |
| `M` | `manageOwnTeam` | Gérer membres, sous-équipes, budgets et demandes JIT de ses équipes (`team_manager`) |

---

## Matrice par défaut complète : 27 ressources × 8 rôles

Chaque colonne correspond à `DEFAULT_MATRIX_CODES` dans le moteur d'autorisation de Verifik :

| Groupe | Clé de ressource | Admin | Responsable d'équipe | Conformité | Développeur | Finance | Opérateur | Concepteur de docs | Lecteur |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **Accueil** | `home` | `RU` | `RU` | `R` | `R` | `R` | `R` | `R` | `R` |
| **SmartCheck** | `smartCheckPlayground` | `RCUDE` | `RCUDE` | `RE` | `RCUDE` | — | `RCE` | — | — |
| **SmartCheck** | `smartCheckLists` | `RCUDE` | `RCUDE` | `RCE` | `RCUDE` | — | `RCUE` | — | `R` |
| **SmartCheck** | `smartCheckHistory` | `RX` | `RX` | `RX` | `R` | `RX` | `R` | — | `R` |
| **SmartReports** | `smartReportsTemplates` | `RCUDX` | `RCUDX` | `RX` | `RCUDX` | — | `R` | `RCUDX` | `R` |
| **SmartReports** | `smartReportsBatch` | `RCUDEX` | `RCUDEX` | `RCEX` | `RCUDE` | — | `RCEX` | `RCUD` | `R` |
| **SmartReports** | `smartReportsResults` | `RX` | `RX` | `RX` | `R` | — | `RX` | — | `R` |
| **SmartFleet** | `smartFleetAssets` | `RCUDEX` | `RCUDE` | `RX` | `RCUDE` | — | `RCUE` | — | `R` |
| **SmartFleet** | `smartFleetRules` | `RCUDAX` | `RCUDA` | `RAX` | `RCUD` | — | `RA` | — | `R` |
| **SmartEnroll** | `smartEnrollProjects` | `RCUD` | `RCUD` | `R` | `RCUD` | — | `R` | — | `R` |
| **SmartEnroll** | `smartEnrollRecords` | `RUDAX` | `RUAX` | `RUAX` | `RU` | — | `R` | — | `R` |
| **SmartEnroll** | `smartEnrollScan` | `RCUDE` | `RCUDE` | `RE` | `RCUDE` | — | `RCE` | — | `R` |
| **SmartEnroll** | `smartEnrollBiometrics` | `RCUDE` | `RCUDE` | `R` | `RCUDE` | — | `RCE` | — | `R` |
| **SmartBusiness** | `smartBusinessProjects` | `RCUDE` | `RCUDE` | `R` | `RCUDE` | — | `R` | — | `R` |
| **SmartBusiness** | `smartBusinessRecords` | `RUDAX` | `RUAX` | `RUAX` | `R` | — | `R` | — | `R` |
| **HumanAuthn** | `humanAuthn` | `RCUDE` | `RCUDE` | `R` | `RCUDE` | — | `R` | — | `R` |
| **Smart Access** | `smartAccess` | `RCUD` | `RCUD` | `R` | `RCUD` | — | `R` | — | `R` |
| **Smart Link** | `smartLinks` | `RCUDE` | `RCUDE` | `R` | `RCUDE` | — | `RCE` | — | `R` |
| **SmartMonitor** | `smartMonitorStatus` | `RCUD` | `RCUD` | `R` | `RCUD` | — | `R` | — | `R` |
| **SmartMonitor** | `smartMonitorWebhooks` | `RCUDK` | `RCUD` | — | `RCUDK` | — | — | — | — |
| **SmartTools** | `smartTools` | `RCE` | `RCE` | — | `RCE` | — | `RCE` | — | — |
| **Facturation et forfaits** | `billingCredits` | `RCUDX` | — | — | — | `RCUDX` | — | — | — |
| **Facturation et forfaits** | `billingSubscriptions` | `RCUD` | — | — | — | `RCUD` | — | — | — |
| **Facturation et forfaits** | `billingUsage` | `RCUDX` | `RX` | `R` | `R` | `RCUDX` | — | — | `R` |
| **Développeurs** | `apiKeys` | `RCDK` | — | — | `RCK` | — | — | — | — |
| **Espace de travail et équipe** | `team` | `RCUDALM` | `RCUDAM` | — | — | — | — | — | — |
| **Espace de travail et équipe** | `workspaceSettings` | `RUK` | `R` | `R` | `R` | `R` | `R` | `R` | `R` |

> **INFO: Réservé au propriétaire**
`workspaceSettings.delete` est retiré lors de la normalisation et ne peut **jamais** être accordé à un rôle Staff (`admin` compris). Supprimer un paramètre d'espace de travail exige un jeton **Workspace Owner**.

---

## Référence rapide des endpoints de l'API REST

URL de base : `https://api.verifik.co` (routes `/v2/...` identiques sur `https://ai.verifik.co` avec Bearer JWT).

### Personnel et sessions

| Méthode | Chemin | Description |
| --- | --- | --- |
| `GET` | `/v2/staff/me/permissions` | Consulter la matrice effective, les équipes et les politiques CECO et de demande de l'appelant |
| `GET` | `/v2/staff` | Lister le personnel de l'espace de travail (limité pour `team_manager`) |
| `POST` | `/v2/staff` | Inviter un membre du personnel (`role`, `customRole`, `team`, `additionalTeams`) |
| `POST` | `/v2/staff/reinvite` | Renvoyer l'e-mail d'invitation du personnel |
| `GET` | `/v2/staff/:id` | Afficher un membre du personnel |
| `PUT` | `/v2/staff/:id` | Mettre à jour le rôle, `team`, `additionalTeams` ou `customPermissions` |
| `POST` | `/v2/staff/:id/revoke-session` | Renouveler `JWTPhrase` pour invalider tous les jetons actifs |
| `DELETE` | `/v2/staff/:id/grants/:grantId` | Révoquer immédiatement une autorisation temporaire |
| `DELETE` | `/v2/staff/:id` | Supprimer un membre du personnel |

### Rôles personnalisés et catalogue système

| Méthode | Chemin | Description |
| --- | --- | --- |
| `GET` | `/v2/client-roles/resources` | Lister les 27 ressources et les 10 actions |
| `GET` | `/v2/client-roles/catalog` | Obtenir ressources, rôles prédéfinis et rôles personnalisés |
| `GET` | `/v2/client-roles` | Lister les rôles personnalisés |
| `POST` | `/v2/client-roles` | Créer un rôle personnalisé (`permissions`, `endpointPolicy`, `allowAccessRequests`) |
| `POST` | `/v2/client-roles/:id/duplicate` | Dupliquer un rôle prédéfini ou personnalisé |
| `PUT` | `/v2/client-roles/:id` | Mettre à jour un rôle personnalisé |
| `DELETE` | `/v2/client-roles/:id` | Supprimer un rôle personnalisé (réaffectation facultative) |

### Sous-équipes, budgets, clés API et affectations

| Méthode | Chemin | Description |
| --- | --- | --- |
| `GET` | `/v2/teams` | Lister les Sub-Teams (`parentTeam`, dépenses, effectifs) |
| `GET` | `/v2/teams/:id` | Afficher les détails d'une Sub-Team |
| `POST` | `/v2/teams` | Créer une sous-équipe (`parentTeam`, `monthlyBudget`, verrouillages CECO, `endpointPolicy`) |
| `PUT` | `/v2/teams/:id` | Mettre à jour paramètres, membres ou hiérarchie de la Sub-Team |
| `POST` | `/v2/teams/:id/boost` | Ajouter un complément de budget ponctuel ou mensuel récurrent |
| `POST` | `/v2/teams/:id/api-keys` | Créer un JWT de clé API limité à une Sub-Team (`{ clientId, teamId }`) |
| `POST` | `/v2/teams/:id/assign` | Affecter des ressources en masse ou définir `visibility: "workspace"` (`team.readAll`) |
| `DELETE` | `/v2/teams/:id` | Supprimer une sous-équipe (rattache les équipes enfants, nettoie `additionalTeams`) |

### Demandes d'accès, journaux d'audit, CECO et liens signés

| Méthode | Chemin | Description |
| --- | --- | --- |
| `POST` | `/v2/staff-access-requests` | Envoyer une demande JIT (`resource_access`, `role_upgrade`, `budget_increase`) |
| `GET` | `/v2/staff-access-requests/mine` | Lister ses propres demandes d'accès |
| `GET` | `/v2/staff-access-requests` | Lister les demandes en attente et passées de l'espace ou de l'équipe |
| `POST` | `/v2/staff-access-requests/:id/approve` | Approuver la demande et activer l'autorisation ou le budget |
| `POST` | `/v2/staff-access-requests/:id/reject` | Rejeter une demande en attente |
| `POST` | `/v2/staff-access-requests/:id/cancel` | Annuler sa propre demande en attente |
| `POST` | `/v2/staff-access-requests/:id/revoke` | Révoquer immédiatement une autorisation temporaire approuvée |
| `GET` | `/v2/staff-audit-logs` | Consulter ou exporter la piste d'audit immuable RBAC et équipes (`json` ou `csv`) |
| `PUT` | `/v2/client-settings/:id` | Configurer `staffAccessPolicy` (`teamScopedVisibility`, `requireTeamApiKeys`) |
| `GET` / `POST` | `/v2/cost-centers` | Lister ou créer des centres de coûts (CECO) |
| `GET` | `/v2/usage/cost-center-statement` | Relevé de consommation mensuel par CECO et sous-équipe (`json`, `csv`, `xlsx`) |
| `POST` | `/v2/smart-reports/:id/signed-link` | Générer une URL de téléchargement PDF signée HMAC de courte durée (max. `86400` s) |
| `GET` | `/v2/smart-reports/:id/download` | Télécharger le PDF (paramètres HMAC `sig` + `exp`, ou Bearer JWT) |

---

## Référence des erreurs structurées

| HTTP | `message` d'erreur / motif | Quand elle survient et comment la résoudre |
| --- | --- | --- |
| `403` | `insufficient_staff_permissions` | L'appelant n'a pas `(resource, action)`. Inclut le booléen `canRequestAccess` pour que l'interface ou les agents sachent si `POST /v2/staff-access-requests` est autorisé (`false` pour `report_builder`). |
| `403` | `owner_only` | L'opération exige Workspace Owner ou SuperAdmin (par exemple supprimer `ClientSettings`). |
| `403` | `cannot_escalate_permissions` | Un membre du Staff a tenté de créer ou d'attribuer des permissions supérieures aux siennes. |
| `403` | `team_out_of_scope` | Lecture, écriture, invitation ou approbation entre équipes hors du périmètre `team` + `additionalTeams` + `parentTeam` de l'appelant. |
| `403` | `team_api_key_required` | L'espace de travail a `staffAccessPolicy.requireTeamApiKeys: true` et l'appelant a utilisé un jeton client simple au lieu d'une clé API de Sub-Team. |
| `403` | `team_paused` | Le `status` de la Sub-Team cible est `"paused"`. Réactivez-la pour permettre à nouveau les exécutions. |
| `403` | `team_budget_exceeded` | Plafond mensuel de crédits de l'équipe atteint en mode `"hard"`. La réponse inclut les informations pour demander ou appliquer `POST /v2/teams/:id/boost`. |
| `403` | `team_feature_budget_exceeded` | Plafond par préfixe d'endpoint (`featureBudgets`) atteint pour l'équipe cible. |
| `400` | `cost_center_not_allowed_for_team` | L'en-tête `x-cost-center` demandé n'est pas dans `allowedCostCenters` / `defaultCostCenter` de la Sub-Team alors que `enforceCostCenter: true`. |

---

## Intégration des agents IA et de MCP {#ai-agent--mcp-integration}

Toutes les opérations sur les équipes, rôles, Staff, demandes d'accès, journaux d'audit, centres de coûts, relevés CECO et liens signés sont publiées comme outils MCP authentifiés par Bearer sur **`https://ai.verifik.co/mcp`**, afin que des agents comme Claude, Cursor, Gemini et Grok automatisent la mise en place multi-pays en toute sécurité.

> **WARNING: Bearer JWT requis sur MCP**
Les outils MCP `TeamRBAC` exigent votre propre Bearer JWT Verifik (`VERIFIK_JWT`) et ne sont jamais exposés sans authentification ni via les routes de facturation anonymes x402.

#### Configuration MCP pour Claude / Cursor / Gemini

```json
{
  "mcpServers": {
    "verifik": {
      "url": "https://ai.verifik.co/mcp",
      "headers": {
        "Authorization": "Bearer YOUR_VERIFIK_JWT"
      }
    }
  }
}
```

#### Appel JSON-RPC direct

```bash
curl -X POST https://ai.verifik.co/mcp \
  -H "Authorization: Bearer $VERIFIK_JWT" \
  -H "Content-Type: application/json" \
  -d '{
    "jsonrpc": "2.0",
    "id": 1,
    "method": "tools/call",
    "params": {
      "name": "usage_cost_center_statement",
      "arguments": { "period": "2026-11", "format": "json" }
    }
  }'
```

### Catalogue complet des 24 outils MCP Team et RBAC

| Catégorie | Nom de l'outil MCP | Correspondance HTTP | Objectif |
| --- | --- | --- | --- |
| **Sous-équipes** | `teams_list` | `GET /v2/teams` | Lister les Sub-Teams, dépenses mensuelles et membres |
| **Sous-équipes** | `teams_create` | `POST /v2/teams` | Créer une sous-équipe (`parentTeam`, verrouillage CECO, budget, politique) |
| **Sous-équipes** | `teams_update` | `PUT /v2/teams/{id}` | Mettre à jour hiérarchie, budget, verrou CECO ou membres de la Sub-Team |
| **Sous-équipes** | `teams_delete` | `DELETE /v2/teams/{id}` | Supprimer une Sub-Team (réaffectation facultative) |
| **Sous-équipes** | `teams_assign_resources` | `POST /v2/teams/{id}/assign` | Affecter des ressources en masse ou définir `visibility: "workspace"` |
| **Sous-équipes** | `teams_create_api_key` | `POST /v2/teams/{id}/api-keys` | Créer un JWT de clé API de Sub-Team `{ clientId, teamId }` |
| **Rôles** | `roles_catalog` | `GET /v2/client-roles/catalog` | Obtenir ressources, 8 rôles système et rôles personnalisés |
| **Rôles** | `roles_create` | `POST /v2/client-roles` | Créer un rôle personnalisé |
| **Rôles** | `roles_update` | `PUT /v2/client-roles/{id}` | Mettre à jour un rôle personnalisé |
| **Rôles** | `roles_duplicate` | `POST /v2/client-roles/{id}/duplicate` | Dupliquer un rôle prédéfini ou personnalisé |
| **Rôles** | `roles_delete` | `DELETE /v2/client-roles/{id}` | Supprimer un rôle personnalisé |
| **Personnel** | `staff_list` | `GET /v2/staff` | Lister le personnel de l'espace ou de l'équipe |
| **Personnel** | `staff_invite` | `POST /v2/staff` | Inviter du personnel avec rôle, `team` et `additionalTeams` |
| **Personnel** | `staff_update` | `PUT /v2/staff/{id}` | Mettre à jour rôle, `team`, `additionalTeams` ou exceptions |
| **Personnel** | `staff_my_permissions` | `GET /v2/staff/me/permissions` | Consulter la matrice RBAC effective et la politique de l'appelant |
| **Demandes d'accès** | `access_requests_list` | `GET /v2/staff-access-requests` | Lister les demandes d'accès JIT en attente et passées |
| **Demandes d'accès** | `access_requests_approve` | `POST /v2/staff-access-requests/{id}/approve` | Approuver la demande et activer l'autorisation ou le complément |
| **Demandes d'accès** | `access_requests_reject` | `POST /v2/staff-access-requests/{id}/reject` | Rejeter une demande d'accès en attente |
| **Demandes d'accès** | `access_requests_revoke` | `POST /v2/staff-access-requests/{id}/revoke` | Révoquer immédiatement une autorisation temporaire active |
| **Centres de coûts** | `cost_centers_list` | `GET /v2/cost-centers` | Lister les codes CECO actifs |
| **Centres de coûts** | `cost_centers_create` | `POST /v2/cost-centers` | Créer un code de centre de coûts |
| **Consommation** | `usage_cost_center_statement` | `GET /v2/usage/cost-center-statement` | Exporter le relevé mensuel par CECO + sous-équipe (`json`/`csv`) |
| **Audit** | `staff_audit_logs_list` | `GET /v2/staff-audit-logs` | Interroger les événements d'audit RBAC immuables, par équipe |
| **SmartReports** | `smart_report_create_signed_link` | `POST /v2/smart-reports/{id}/signed-link` | Générer un lien PDF signé HMAC de courte durée (24 h max.) |
