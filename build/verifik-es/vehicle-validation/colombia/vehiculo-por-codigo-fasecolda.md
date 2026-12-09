# Valores de Vehículos por Código

> Obtén valores e información de vehículos Fasecolda por código con la API de Verifik. Accede a datos completos de vehículos para Colombia.
> Canonical docs: https://docs.verifik.co/verifik-es/vehicle-validation/colombia/vehiculo-por-codigo-fasecolda/

### Endpoint

**GET** `https://api.verifik.co/v2/co/fasecolda/values-by-code`

Obtén valores e información de vehículos Fasecolda por código con la API de Verifik. Accede a datos completos de vehículos para Colombia.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `codeFasecolda` | `string` | Yes | — | Código Fasecolda del vehículo. Example: `12345`. |

### Example Query

```json
{
  "codeFasecolda": "12345"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "codeFasecolda": "12345",
    "value": "50000000",
    "brand": "TOYOTA",
    "model": "COROLLA",
    "year": "2023"
  },
  "signature": {
    "dateTime": "January 16, 2024 3:44 PM",
    "message": "Certified by Verifik.co"
  }
}
```

Este servicio te permite obtener valores e información de vehículos Fasecolda por código en Colombia.

Referencia Markdown en texto plano

### Endpoint

```
GET https://api.verifik.co/v2/co/fasecolda/values-by-code
```

- Query params: `codeFasecolda`
