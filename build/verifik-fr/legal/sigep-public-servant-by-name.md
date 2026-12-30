# 🇨🇴 Colombie — SIGEP par nom

> Recherche dans le répertoire SIGEP par nom complet (fonction publique / contractants).
> Canonical docs: https://docs.verifik.co/verifik-fr/legal/sigep-public-servant-by-name/

### Endpoint

**GET** `https://api.verifik.co/v2/co/sigep/name`

Paramètre fullName. Avec numéro de document, préférez SIGEP par document.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `fullName` | `string` | Yes | — | Nom complet à rechercher. Example: `FRANCIA ELENA MARQUEZ MINA`. |

### Example Query

```json
{
  "fullName": "FRANCIA ELENA MARQUEZ MINA"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "fullName": "FRANCIA ELENA MARQUEZ MINA",
    "legend": "",
    "records": []
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "October 27, 2025 8:46 AM"
  },
  "id": "4ROH0"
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
  "message": "missing fullName\n"
}
```

### Remarques

- **`fullName`** requis (sinon **409**).
- **200** avec **`records`** vide possible.
- Indisponibilité SIGEP : **409** `Endpoint_out_of_service`.

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/co/sigep/name
```

- Paramètres de requête : `fullName`
