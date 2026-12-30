# LATAM — Score unifié d'éducation et de licence

> Note les diplômes et licences professionnelles de Colombie, Pérou, Panama, Mexique ou Chili. country est obligatoire plus une identité.
> Canonical docs: https://docs.verifik.co/verifik-fr/identity/latam-education-score/

### Endpoint

**GET** `https://api.verifik.co/v2/score/education`

La réponse contient educationScore de 0 à 100, educationTier, highestLevel, hasActiveLicense, hasSanctions et credentials.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <votretoken>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `country` | `string` | Yes | — | Obligatoire. CO, PE, PA, MX, CL, ou le nom anglais COLOMBIA, PERU, PANAMA, MEXICO, CHILE. |
| `documentNumber` | `string` | Conditional | — | Une identité est requise : ce numéro, licenseNumber, fullName, ou firstName et lastName ensemble. Example: `80123456`. |
| `licenseNumber` | `string` | Conditional | — | Licence professionnelle. Compte comme l'identité obligatoire. Example: `AN205-27910`. |
| `fullName` | `string` | Conditional | — | Nom complet. Compte comme l'identité obligatoire. Example: `ANA PEREZ`. |

### Example Query

```json
{
  "country": "CO",
  "documentNumber": "80123456",
  "licenseNumber": "AN205-27910",
  "fullName": "ANA PEREZ"
}
```

### Sample Responses

#### 200 (Enregistrement trouvé)

```json
{
  "data": {
    "country": "CO",
    "documentNumber": "80123456",
    "educationScore": 70,
    "educationTier": "LICENSED_PROFESSIONAL",
    "highestLevel": "UNIVERSITY",
    "hasActiveLicense": true,
    "totalCredentials": 1,
    "credentials": []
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
  "validationError": "At least one of documentNumber, licenseNumber, fullName, or (firstName + lastName) is required"
}
```

#### 404 (Introuvable)

```json
{
  "code": "NotFound",
  "message": "Record not found."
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

Le **score d'éducation** réunit diplômes et licences professionnelles en un score pour `CO`, `PE`, `PA`, `MX` ou `CL` (les noms de pays en anglais sont acceptés). `country` est obligatoire. Vous devez aussi envoyer une identité : `documentNumber`, `licenseNumber`, `fullName`, ou `firstName` et `lastName`. Un 409 porte `{ "validationError": "..." }`, pas `MissingParameter`. Un pays non pris en charge est aussi un 409.

## Ce que l'appel renvoie

- `educationScore` et `educationTier`
- `highestLevel` et `hasActiveLicense`
- `credentials` et `checkedSources`

## Cas d'usage

- Classez une embauche entre sources de diplôme et de licence.
- Exigez un pays avant de noter.
- Lisez les sanctions comme une baisse du score.

---

## Référence de l'API

### Remarques

- `country` est obligatoire.
- Le 409 utilise `validationError`, pas `MissingParameter`.
- Les pays pris en charge sont CO, PE, PA, MX et CL.
- Envoyez un JWT Bearer dans l'en-tête `Authorization`.
- Le JSON d'exemple illustre les champs. Un appel réel renvoie l'enregistrement des valeurs envoyées.
- N'envoyez pas d'indicateur de contournement du cache. Cette page ne documente que les paramètres client.

---

## Bac à sable

| Scénario | Paramètres | Résultat |
| :--- | :--- | :--- |
| Enregistrement à la source | `country: "CO"`, `documentNumber: "80123456"` | 200 avec educationScore et niveau. |
| Valeur obligatoire absente | Omettez `country` | 409 `{ validationError }` si country ou l'identité manque. |
| Valeur inconnue | `country: "US"`, `documentNumber: "1"` | 409 si le code pays n'est pas pris en charge. |

401 lorsque le jeton Bearer est absent ou refusé.

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/score/education
```

- Paramètres de requête : `country`, `documentNumber`, `licenseNumber`, `fullName`
