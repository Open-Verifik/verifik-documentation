# RUNT — Veículo (registro básico)

> Consulta registro e características básicas do veículo no RUNT Colômbia com placa e documento do titular.
> Canonical docs: https://docs.verifik.co/verifik-pt/vehicle-validation/colombia/runt-vehiculo/

### Endpoint

**GET** `https://api.verifik.co/v2/co/runt/vehiculo`

Obtém dados do veículo no RUNT com placa e identificação do titular (documentType + documentNumber). Foco em cadastro e dados básicos; o relatório completo está em /v2/co/runt/vehicle-by-plate. Parâmetro opcional audit pode ser aceito como string booleana.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | Tipo de documento do titular: CC, CE, PA, NIT. |
| `documentNumber` | `string` | Yes | — | Número sem espaços nem pontuação. Example: `123456789`. |
| `plate` | `string` | Yes | — | Placa (validação da API: 5–9 caracteres). Example: `ABC123`. |

### Example Query

```json
{
  "documentType": "CC",
  "documentNumber": "123456789",
  "plate": "ABC123"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "documentNumber": "31527228",
    "documentType": "CC",
    "plate": "WHH662",
    "vehicle": {
      "marca": "MAZDA",
      "linea": "T 45",
      "modelo": "1999",
      "noPlaca": "WHH662",
      "estadoDelVehiculo": "ACTIVO",
      "tipoServicio": "Público",
      "organismoTransito": "STRIA DE TTOyTTE MEDELLIN"
    }
  },
  "signature": {
    "dateTime": "October 10, 2025 8:10 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "GVMFW"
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
  "message": "missing documentType. missing documentNumber. missing plate"
}
```

### Observações

- Histórico completo: **`GET /v2/co/runt/vehicle-by-plate`**.
- Versão simplificada: **`GET /v2/co/runt/vehicle-by-plate-simplified`**.

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/co/runt/vehiculo
```

- Parâmetros de consulta: `documentType`, `documentNumber`, `plate`
