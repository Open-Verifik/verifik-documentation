# 🇨🇴 Colombie — RUES dossier complet (v3)

> Dossier complet RUES (Colombie) par NIT et catégorie d'enregistrement. GET /v3/co/rues-complete.
> Canonical docs: https://docs.verifik.co/verifik-fr/business-validation/rues-complete-v3/

### Endpoint

**GET** `https://api.verifik.co/v3/co/rues-complete`

Même chemin sur l’application : GET https://verifik.app/v3/co/rues-complete

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | Doit être NIT. |
| `documentNumber` | `string` | Yes | — | NIF ; les caractères non alphanumériques sont supprimés côté serveur. Example: `1121329661`. |
| `category` | `string` | Yes | — | Obligatoire. RM, PROP, RUNEOL, RNT, ESAL, RESAL, JUEGOS, EXTRANJERAS. |

### Example Query

```json
{
  "documentType": "NIT",
  "documentNumber": "1121329661",
  "category": "RM"
}
```

Cet endpoint renvoie un **dossier complet** depuis le registre **RUES** (*Registro Único Empresarial y Social*) pour un **NIT** et une **ligne de registre** (`category`). Pour un **résumé** plus léger, utilisez **`GET /v3/co/rues`** (documentation en anglais : [Colombia RUES (v3)](https://docs.verifik.co/business-validation/colombia-rues-v3)).

## Référence API

### Remarques

- Seuls les paramètres ci-dessus sont acceptés. **`municipality`**, **`chamber`** et **`page`** ne font **pas** partie de **`GET /v3/co/rues-complete`**.
- Exemples de réponses détaillées : [RUES Complete Business Validation (v3)](https://docs.verifik.co/business-validation/rues-complete-v3) (EN).

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v3/co/rues-complete
```

- Paramètres de requête : `documentType`, `documentNumber`, `category`
