# SIMIT — Suspensions de permis

> Vérifie dans le SIMIT colombien les suspensions ou annulations de permis de conduire par pièce d’identité.
> Canonical docs: https://docs.verifik.co/verifik-fr/vehicle-validation/colombia/simit-suspensiones/

### Endpoint

**GET** `https://api.verifik.co/v2/co/simit/suspensiones`

Interroge le SIMIT pour connaître les suspensions ou annulations du permis de conduire (et données associées lorsque la source les fournit). Identifie le titulaire avec documentType et documentNumber.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | No | — | Type de pièce du titulaire : CC, PA, CE, TI, RC, NIT, etc. |
| `documentNumber` | `string` | No | — | Numéro sans espaces ni ponctuation. Une longueur excessive peut renvoyer 409. Example: `123456789`. |

### Example Query

```json
{
  "documentType": "CC",
  "documentNumber": "123456789"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "documentType": "CC",
    "documentNumber": "123456789",
    "firstName": "JUAN CARLOS",
    "lastName": "PEREZ LOPEZ",
    "fullName": "JUAN CARLOS PEREZ LOPEZ",
    "suspensiones": [
      {
        "numeroResolucion": "RES-2024-000123",
        "fechaSuspension": "2024/03/15",
        "estado": "VIGENTE",
        "motivo": "Sanción por acumulación de puntos"
      }
    ]
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "April 8, 2026 11:00 PM"
  },
  "id": "IDNT1"
}
```

#### 404

```json
{
  "code": "NotFound",
  "message": "Record not found."
}
```

#### 409

```json
{
  "code": "MissingParameter",
  "message": "missing documentType. missing documentNumber"
}
```

### Remarques

- Le **SIMIT** est le registre national colombien des infractions et sanctions routières.
- La structure exacte de **`data`** dépend du téléchargement **SIMIT** (l’exemple est indicatif).

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/co/simit/suspensiones
```

- Paramètres de requête : `documentType`, `documentNumber`
