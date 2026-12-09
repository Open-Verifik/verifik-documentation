# Verificación Empresarial Paraguaya

> Servicio de validación empresarial paraguayo
> Canonical docs: https://docs.verifik.co/verifik-es/validacion-empresarial/paraguay/

### Endpoint

**GET** `https://api.verifik.co/v2/py/company`

Recuperar datos de empresa paraguaya por identificador.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | Tipo de documento. Parámetro permitido: RUC. |
| `documentNumber` | `string` | Yes | — | Identificador de empresa. Example: `80033331`. |

### Example Query

```json
{
  "documentType": "RUC",
  "documentNumber": "80033331"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "businessName": "CONDOMINIO MANUEL ADOLFO FERREIRA BRUSQUETTI Y OTRO",
    "documentNumber": "80033331",
    "documentType": "RUC",
    "fullRUC": "80033331-4"
  },
  "signature": {
    "dateTime": "October 10, 2025 5:32 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "NI85Y"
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
  "message": "documentType must be one of: [RUC]"
}
```

#### 409 (2)

```json
{
  "code": "MissingParameter",
  "message": "missing documentNumber\n"
}
```

#### 409 (3)

```json
{
  "code": "MissingParameter",
  "message": "missing documentType\n"
}
```

### Notas

- Contacta al soporte para campos completos del dataset.

Referencia Markdown en texto plano

### Endpoint

```
GET https://api.verifik.co/v2/py/company
```

- Query params: `documentType`, `documentNumber`
