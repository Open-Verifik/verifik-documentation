# Colombie — Licence d'ingénierie chimique (CPIQ)

> Consulte une licence d'ingénierie chimique au CPIQ par numéro de document ou de licence. Un nom seul est rejeté.
> Canonical docs: https://docs.verifik.co/verifik-fr/identity/colombia-chemical-engineering-license/

### Endpoint

**GET** `https://api.verifik.co/v2/co/cpiq`

Une correspondance contient fullName, licenseNumber, resolutionNumber, status, sanctionType, isRegistered et hasSanctions. Sans ligne au CPIQ, c'est un 404 NotFound.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <votretoken>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | `string` | Conditional | — | Numéro d'identité. Obligatoire si licenseNumber est omis. Une requête avec seulement fullName répond 409. Example: `79876543`. |
| `licenseNumber` | `string` | Conditional | — | Numéro de matricule professionnelle du CPIQ. Obligatoire si documentNumber est omis. Example: `PQ-10293`. |

### Example Query

```json
{
  "documentNumber": "79876543",
  "licenseNumber": "PQ-10293"
}
```

### Sample Responses

#### 200 (Enregistrement trouvé)

```json
{
  "data": {
    "documentType": "CC",
    "documentNumber": "79876543",
    "fullName": "LUIS GOMEZ",
    "licenseNumber": "PQ-10293",
    "profession": "INGENIERIA QUIMICA",
    "status": "VIGENTE",
    "isRegistered": true,
    "hasSanctions": false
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
  "message": "Either documentNumber or licenseNumber must be provided"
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

La consultation de **licence CPIQ** lit le Consejo Profesional de Ingeniería Química. Envoyez `documentNumber` ou `licenseNumber`. Le module ne cherche pas par nom : `fullName` seul répond HTTP 409 avec `MissingParameter` et le message `Either documentNumber or licenseNumber must be provided`. Un résultat contient la licence, la résolution, le statut et les sanctions.

## Ce que l'appel renvoie

- `licenseNumber` et `resolutionNumber`
- `status` et `isActive`
- `sanctionType` et `hasSanctions`

## Cas d'usage

- Vérifiez un ingénieur chimiste par cédula ou licence CPIQ.
- Rejetez les recherches par nom seul avant le conseil.
- Lisez les dates de sanction lorsque le conseil les publie.

---

## Référence de l'API

### Remarques

- `fullName` n'est pas une clé de recherche sur cette route. Le nom seul répond 409.
- Envoyez `documentNumber` ou `licenseNumber`.
- Une ligne absente au CPIQ est un HTTP 404.
- Envoyez un JWT Bearer dans l'en-tête `Authorization`.
- Le JSON d'exemple illustre les champs. Un appel réel renvoie l'enregistrement des valeurs envoyées.
- N'envoyez pas d'indicateur de contournement du cache. Cette page ne documente que les paramètres client.

---

## Bac à sable

| Scénario | Paramètres | Résultat |
| :--- | :--- | :--- |
| Enregistrement à la source | `documentNumber: "79876543"` | 200 avec licence et champs de sanction. |
| Valeur obligatoire absente | `fullName: "LUIS GOMEZ"` uniquement | 409 parce qu'un nom seul n'est pas accepté. |
| Valeur inconnue | `documentNumber: "000000000"` | 404 NotFound si le CPIQ n'a pas de ligne. |

401 lorsque le jeton Bearer est absent ou refusé.

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/co/cpiq
```

- Paramètres de requête : `documentNumber`, `licenseNumber`
