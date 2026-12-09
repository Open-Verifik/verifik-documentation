# Verificación empresarial en Costa Rica (NITE)

> Consulta KYB en Costa Rica: GET /v2/cr/company con documentType NITE y documentNumber para registro y cumplimiento.
> Canonical docs: https://docs.verifik.co/verifik-es/validacion-empresarial/costa-rica/

### Endpoint

**GET** `https://api.verifik.co/v2/cr/company`

Envía documentType con valor NITE y el documentNumber del contribuyente; la respuesta devuelve identificadores y datos de registro disponibles para KYB.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | Tipo de documento. Valor permitido: NITE. |
| `documentNumber` | `string` | Yes | — | Identificador de la empresa (NITE). Example: `3101122876`. |

### Example Query

```json
{
  "documentType": "NITE",
  "documentNumber": "3101122876"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "businessName": "ENLACES CASUALES COSTA RICA SOCIEDAD ANONIMA",
    "documentNumber": "3101122876",
    "documentType": "NITE"
  },
  "signature": {
    "dateTime": "October 10, 2025 5:18 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "U6IYC"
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
  "message": "documentType must be one of: [NITE]"
}
```

#### 401

```json
{
  "message": "Authentication required",
  "code": "UNAUTHORIZED"
}
```

#### 500

```json
{
  "code": "InternalServerError",
  "message": "Server error."
}
```

Consulta registros de empresas costarricenses usando el **NITE** (*Número de Identificación Tributaria de Empresas*) para onboarding de proveedores, cumplimiento y prevención de fraude.

## Referencia de API

### Notas

- Contacta al soporte para el detalle completo de campos del dataset.

Referencia Markdown en texto plano

### Endpoint

```
GET https://api.verifik.co/v2/cr/company
```

- Query params: `documentType`, `documentNumber`
