# 🇨🇴 Medellín - Amendes de transit

> Consultez les amendes et comparendos locaux pour les véhicules immatriculés à Medellín via GET /v2/co/medellin/vehicle/fines.
> Canonical docs: https://docs.verifik.co/verifik-fr/vehicle-validation/colombia/medellin-vehicle-fines/

### Endpoint

**GET** `https://api.verifik.co/v2/co/medellin/vehicle/fines`

Ce service renvoie les amendes et comparendos locaux pour une plaque à Medellín, Colombie, incluant les infractions, montants et infracteurs lorsque disponibles. Utilisez-le pour la conformité municipale, la gestion de flotte et la due diligence limitée aux registres de mobilité de Medellín.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `plate` | `string` | Yes | — | Plaque (5–8 caractères), sans espaces ni points. Example: `ABC10001`. |

### Example Query

```json
{
  "plate": "ABC10001"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "plate": "ABC10001",
    "informacionComparendo": [
      {
        "numeroComparendo": "MDL202400000001",
        "placa": "ABC10001",
        "fecha": "15/01/2024",
        "valor": 180000,
        "estado": "Pendiente",
        "codigoInfraccion": "C29",
        "descripcionInfraccion": "Transitar en sitios prohibidos."
      }
    ],
    "valorTotalAdeudado": 180000,
    "valorTotalPago": 0
  },
  "signature": {
    "dateTime": "January 16, 2024 3:44 PM",
    "message": "Certified by Verifik.co"
  }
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
  "message": "\"plate\" is required"
}
```

### Remarques

- **Sandbox :** plaques **`ABC10001`**–**`ABC10010`** renvoient des fixtures ; **`ERR404`** → **404**.
- Couvre **Medellín uniquement** ; pour SIMIT national voir [SIMIT - Amendes](/vehicle-validation/colombia/simit-fines).
- La **disponibilité** du portail municipal peut varier ; des pannes peuvent renvoyer des erreurs **5xx**.

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/co/medellin/vehicle/fines
```

- Paramètres de requête : `plate`
