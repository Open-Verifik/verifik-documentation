# Fasecolda — Sinistres (assurance)

> Historique de sinistres et réclamations véhicule via Fasecolda en Colombie.
> Canonical docs: https://docs.verifik.co/verifik-fr/vehicle-validation/colombia/fasecolda-claims-verification/

### Endpoint

**GET** `https://api.verifik.co/v2/co/fasecolda/sinister`

Interroge l’historique d’accidents et de sinistres d’assurance (sinister) auprès de Fasecolda. Transmettez la plaque colombienne en paramètre plate.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `plate` | `string` | Yes | — | Plaque du véhicule, sans espaces ni points. Example: `ABC123`. |

### Example Query

```json
{
  "plate": "ABC123"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "plate": "KDK605",
    "sinister": [
      {
        "id": "1",
        "accidentDate": "20/01/2015",
        "protection": "Pérdida Menor Cuantía"
      },
      {
        "id": "2",
        "accidentDate": "17/08/2012",
        "protection": "Pérdida Menor Cuantía"
      },
      {
        "id": "3",
        "accidentDate": "16/01/2017",
        "protection": "Pérdida Menor Cuantía"
      }
    ]
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "February 9, 2024 7:43 PM"
  },
  "id": "PFDB2"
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
  "message": "missing plate"
}
```

### Remarques

- **Sinister** renvoie ici aux sinistres / dossiers d’assurance au sens colombien.
- **Pérdida Menor Cuantía** correspond à une perte de faible montant.
- Chaque ligne peut contenir un identifiant, la date d’accident et le type de protection.

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/co/fasecolda/sinister
```

- Paramètres de requête : `plate`
