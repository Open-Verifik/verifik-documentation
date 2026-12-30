# RUNT — Permis de conduire

> Vérifiez auprès du RUNT colombien le statut, les catégories et la validité du permis par pièce d’identité.
> Canonical docs: https://docs.verifik.co/verifik-fr/vehicle-validation/colombia/runt-drivers-license/

### Endpoint

**GET** `https://api.verifik.co/v2/co/runt/conductor`

Interroge le RUNT pour le permis de conduire avec documentType et documentNumber. La réponse peut inclure statut, catégories, certificats, demandes et indication de sanctions.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | No | — | Un de CC, TI, CE, PA, PPT. Voir le tableau — PA est le passeport, PPT ne l’est pas. |
| `documentNumber` | `string` | No | — | Numéro sans espaces ni ponctuation. Example: `123456789`. |
| `primerApellido` | `string` | No | — | Premier nom de famille (2 caractères minimum). Obligatoire pour PA. Optionnel pour CC, TI, CE et PPT. L’omettre : Verifik trouve le nom (Premium). L’envoyer : prix Basic, le même que v3. Pour PA, envoyez toujours primerApellido. |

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
    "documentNumber": "63535709",
    "fullName": "ARLETH PATRICIA RUEDA CORREA",
    "driverStatus": "ACTIVO",
    "citizenStatus": "ACTIVA",
    "licenses": [
      {
        "category": "B1",
        "status": "ACTIVA",
        "dueDate": "19/09/2034",
        "expeditionDate": "19/09/2024"
      }
    ],
    "infractions": {
      "tieneMultas": "NO"
    }
  },
  "signature": {
    "dateTime": "October 10, 2025 7:29 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "3R2V0"
}
```

#### 200 (TI, fictif)

Valeurs fictives. Une réponse réelle reprend les mêmes champs.

```json
{
  "data": {
    "documentType": "TI",
    "documentNumber": "1002003001",
    "fullName": "ANA MARIA EJEMPLO FICTICIO",
    "driverStatus": "ACTIVO",
    "citizenStatus": "ACTIVA",
    "licenses": [
      {
        "category": "A2",
        "status": "ACTIVA",
        "dueDate": "01/06/2034",
        "expeditionDate": "01/06/2024"
      }
    ]
  },
  "signature": {
    "dateTime": "January 15, 2026 12:00 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "EXAMP"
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

### Types de document

N’envoyez pas `PPT` lorsque RUNT affiche **`P.`** — c’est un **passeport (`PA`)**. `PPT` est un permis d’immigration.

| Code | Nom complet | Titulaire | Libellé RUNT | `primerApellido` |
| --- | --- | --- | --- | --- |
| **`CC`** | *Cédula de Ciudadanía* | Citoyens colombiens (pièce nationale) | `C.` | Optionnel |
| **`TI`** | *Tarjeta de Identidad* | Tarjeta de identidad colombienne | — | Optionnel. Sans nom : mêmes données que `GET /v2/co/rui`, puis la consultation conducteur. Prix catalogue conducteur + prix catalogue RUI. |
| **`CE`** | *Cédula de Extranjería* | Résidents étrangers en Colombie | `E.` | Optionnel |
| **`PA`** | *Pasaporte* (passeport) | Titulaires de passeport | `P.` | **Obligatoire** |
| **`PPT`** | *Permiso por Protección Temporal* | Permis temporaire vénézuélien — **pas un passeport** | `Y.` | Optionnel |

### Remarques

- La structure dépend du retour **RUNT**.
- Types de document validés sur cet endpoint : **`CC`**, **`TI`**, **`CE`**, **`PA`** (passeport), **`PPT`**.
- `primerApellido` est obligatoire pour **`PA`** et optionnel pour **`CC`**, **`TI`**, **`CE`**, **`PPT`**.
- `TI` sans `primerApellido` est facturé au prix catalogue conducteur plus le prix catalogue RUI. Un échec de la recherche du nom renvoie 409, sans facturation RUI.
- Envoyer `primerApellido` sur v2 facture le prix Basic, le même que v3.

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/co/runt/conductor
```

- Paramètres de requête : `documentType`, `documentNumber`, `primerApellido`
