# 🇨🇴 Medellín - Multas de trânsito

> Consulte multas e comparendos locais para veículos em Medellín via GET /v2/co/medellin/vehicle/fines.
> Canonical docs: https://docs.verifik.co/verifik-pt/vehicle-validation/colombia/medellin-vehicle-fines/

### Endpoint

**GET** `https://api.verifik.co/v2/co/medellin/vehicle/fines`

Este serviço retorna multas e comparendos locais para uma placa em Medellín, Colômbia, incluindo infrações, valores e infratores quando disponíveis. Use para conformidade municipal, gestão de frota e due diligence limitada aos registros de mobilidade de Medellín.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `plate` | `string` | Yes | — | Placa (5–8 caracteres), sem espaços ou pontos. Example: `ABC10001`. |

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

### Notas

- **Sandbox:** placas **`ABC10001`**–**`ABC10010`** retornam fixtures fixos; **`ERR404`** → **404**.
- Cobre **somente Medellín**; para SIMIT nacional veja [SIMIT - Multas](/vehicle-validation/colombia/simit-fines).
- A **disponibilidade** do portal municipal pode variar; indisponibilidades podem retornar erros **5xx**.

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/co/medellin/vehicle/fines
```

- Parâmetros de consulta: `plate`
