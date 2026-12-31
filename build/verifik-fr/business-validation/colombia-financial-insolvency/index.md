# Colombie — Concordats et liquidations financières

> Filtrez les concordats et liquidations de la Superintendencia Financiera. Une absence nette est un HTTP 200 avec inConcordatoOrLiquidation à false.
> Canonical docs: https://docs.verifik.co/verifik-fr/business-validation/colombia-financial-insolvency/

### Endpoint

**GET** `https://api.verifik.co/v2/co/superfinanciera/concordatos`

Une correspondance contient status, entityType et inConcordatoOrLiquidation à true. Une absence nette reste en HTTP 200 avec l'indicateur à false.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <votretoken>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | `string` | Conditional | — | NIT ou numéro. Alias nit. Obligatoire sans nom. Example: `900123456`. |
| `businessName` | `string` | Conditional | — | Nom. Alias companyName et fullName. Obligatoire sans numéro. Example: `EJEMPLO SAS`. |
| `documentType` | `string` | No | — | Facultatif : NIT, CC, CE, PAS, TI. |

### Example Query

```json
{
  "documentNumber": "860000001",
  "businessName": "EJEMPLO SAS",
  "documentType": "NIT"
}
```

### Sample Responses

#### 200 (Enregistrement trouvé)

```json
{
  "data": {
    "documentNumber": "860000001",
    "businessName": "FINANCIERA EJEMPLO SA",
    "inConcordatoOrLiquidation": true,
    "status": "EN LIQUIDACION FORZOSA ADMINISTRATIVA",
    "entityType": "Sociedad comisionista"
  },
  "signature": {
    "dateTime": "November 27, 2026 12:00 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 409 (Paramètre manquant)

```json
{
  "code": "MissingParameter",
  "message": "missing parameter"
}
```

#### 200 (Sans correspondance)

```json
{
  "data": {
    "documentNumber": "800000111",
    "matches": [],
    "inConcordatoOrLiquidation": false,
    "status": "ACTIVA / SIN PROCESO DE CONCORDATO O LIQUIDACION"
  },
  "signature": {
    "dateTime": "November 27, 2026 12:00 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 401 (Non autorisé)

```json
{
  "code": "UNAUTHORIZED",
  "message": "Authentication required"
}
```

#### 500 (Source indisponible)

```json
{
  "code": "InternalServerError",
  "message": "The official source is temporarily unavailable. Please retry shortly."
}
```

La consultation d'**insolvabilité financière** lit les concordats et liquidations de la Superintendencia Financiera. Envoyez un NIT ou un nom. `inConcordatoOrLiquidation` vaut true seulement s'il y a une procédure. Une société sans procédure reste un HTTP 200, avec l'indicateur à false. Cette route n'utilise pas 404 pour cette absence nette.

## Ce que l'appel renvoie

- `inConcordatoOrLiquidation`
- `status` et `entityType`
- `matches` vide en cas d'absence nette

## Cas d'usage

- Arrêtez l'entrée en relation d'une entité déjà en liquidation.
- Conservez un filtrage net comme 200.
- Cherchez par NIT ou raison sociale.

---

## Référence de l'API

### Remarques

- Une absence nette est un HTTP 200 avec `inConcordatoOrLiquidation` à false.
- Envoyez un numéro ou un nom.
- Ne mappez pas ce 200 sur un 404.
- Envoyez un JWT Bearer dans l'en-tête `Authorization`.
- Le JSON d'exemple illustre les champs. Un appel réel renvoie l'enregistrement des valeurs envoyées.
- N'envoyez pas d'indicateur de contournement du cache. Cette page ne documente que les paramètres client.

---

## Bac à sable

| Scénario | Paramètres | Résultat |
| :--- | :--- | :--- |
| Enregistrement à la source | `documentNumber: "860000001"` | 200 avec inConcordatoOrLiquidation à true en cas de correspondance. |
| Valeur obligatoire absente | Omettez le numéro et le nom | 409 si aucune valeur n'est envoyée. |
| Valeur inconnue | `documentNumber: "800000111"` | 200 avec inConcordatoOrLiquidation à false. Une absence nette n'est pas un 404. |

401 lorsque le jeton Bearer est absent ou refusé.

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/co/superfinanciera/concordatos
```

- Paramètres de requête : `documentNumber`, `businessName`, `documentType`
