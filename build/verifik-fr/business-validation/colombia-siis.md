# Colombie — Système intégré d'information sociétaire (SIIS)

> Lit les dépôts SIIS de Supersociedades par NIT ou raison sociale. Une société absente du SIIS est un HTTP 200 avec found à false.
> Canonical docs: https://docs.verifik.co/verifik-fr/business-validation/colombia-siis/

### Endpoint

**GET** `https://api.verifik.co/v2/co/supersociedades/siis`

Un dépôt contient status, ciiu, l'adresse, financialSummary et filings. found à false signifie que la société n'est pas dans le SIIS. Les deux sont des HTTP 200.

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
| `businessName` | `string` | Conditional | — | Nom, 2 à 200 caractères. Alias companyName et fullName. Obligatoire sans numéro. Example: `INDUSTRIAS EJEMPLO SAS`. |
| `documentType` | `string` | No | — | Facultatif : NIT, CC, CE, PAS ou TI. |

### Example Query

```json
{
  "documentNumber": "900673447",
  "businessName": "INDUSTRIAS EJEMPLO SAS",
  "documentType": "NIT"
}
```

### Sample Responses

#### 200 (Enregistrement trouvé)

```json
{
  "data": {
    "documentNumber": "900673447",
    "businessName": "EJEMPLO SAS",
    "found": true,
    "status": "ACTIVA",
    "inLiquidationOrReorganization": false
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
    "found": false,
    "status": "NO REGISTRADA EN SIIS SUPERSOCIEDADES",
    "filings": []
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

La consultation **SIIS** lit les dépôts sociétaires supervisés par Supersociedades. Envoyez un NIT ou une raison sociale. `found` vaut true s'il existe un dépôt et false si la société n'est simplement pas dans le SIIS. Cette absence nette est un HTTP 200, avec le statut `NO REGISTRADA EN SIIS SUPERSOCIEDADES`. Utilisez `inLiquidationOrReorganization` pour une alerte de procédure collective.

## Ce que l'appel renvoie

- `found` et `inLiquidationOrReorganization`
- `ciiu`, secteur et ville
- `financialSummary` s'il y a un dépôt
- `filings` — vide en cas d'absence nette

## Cas d'usage

- Récupérez le dernier dépôt SIIS avant d'accorder un crédit.
- Signalez une société déjà en réorganisation.
- Enregistrez un absent-du-SIIS comme 200, pas comme une page manquante.

---

## Référence de l'API

### Remarques

- Envoyez un NIT ou un nom.
- `found` à false est une absence nette réussie.
- Ne mappez pas ce corps sur un HTTP 404.
- Envoyez un JWT Bearer dans l'en-tête `Authorization`.
- Le JSON d'exemple illustre les champs. Un appel réel renvoie l'enregistrement des valeurs envoyées.
- N'envoyez pas d'indicateur de contournement du cache. Cette page ne documente que les paramètres client.

---

## Bac à sable

| Scénario | Paramètres | Résultat |
| :--- | :--- | :--- |
| Enregistrement à la source | `documentNumber: "900673447"` | 200 et found vaut true en cas de correspondance. |
| Valeur obligatoire absente | Omettez le numéro et le nom | 409 si aucune valeur n'est envoyée. |
| Valeur inconnue | `documentNumber: "800000111"` | 200 et found vaut false en cas d'absence nette. Ce n'est pas un 404. |

401 lorsque le jeton Bearer est absent ou refusé.

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/co/supersociedades/siis
```

- Paramètres de requête : `documentNumber`, `businessName`, `documentType`
