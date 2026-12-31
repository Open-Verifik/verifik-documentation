# 🇨🇴 Colombie — CNI avec données étendues

> CC avec date d’émission en DD/MM/YYYY (données étendues).
> Canonical docs: https://docs.verifik.co/verifik-fr/identity/colombia-full-id/

### Endpoint

**GET** `https://api.verifik.co/v2/co/cedula/extra`

documentType=CC, documentNumber, date d’émission date (DD/MM/YYYY). Même schéma en POST.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | CC uniquement. |
| `documentNumber` | `string` | Yes | — | Numéro sans espaces. Example: `123456789`. |
| `date` | `string` | Yes | — | Date d’émission JJ/MM/AAAA. Example: `10/10/2020`. |

### Example Query

```json
{
  "documentType": "CC",
  "documentNumber": "123456789",
  "date": "10/10/2020"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "documentType": "CC",
    "documentNumber": "123456789",
    "fullName": "MATEO VERIFIK",
    "gender": "HOMBRE",
    "isAlive": true
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "August 23, 2022 11:42 AM"
  }
}
```

#### 404 (Non trouvé)

```json
{
  "code": "NotFound",
  "message": "Record not found."
}
```

#### 409 (Indisponible / Paramètre manquant)

```json
{
  "code": "Conflict",
  "message": "Endpoint_out_of_service"
}
```

#### 409 (Indisponible / Paramètre manquant) (2)

```json
{
  "code": "MissingParameter",
  "message": "date format required: DD/MM/YYYY\n"
}
```

### Remarques

- **`date`** = date d’**émission**, pas de naissance.
- **Sémantique 404 vs 409** : 404 est strictement réservé aux documents inexistants confirmés. En cas de panne de la source gouvernementale, l'API renvoie **409 `Endpoint_out_of_service`** sans facturation.
- Données sensibles possibles.

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/co/cedula/extra
```

- Paramètres de requête : `documentType`, `documentNumber`, `date`
