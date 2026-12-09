# 🇨🇦 Canadá — Vencimento placa Ontário

> Consulta de vencimento da etiqueta de placa de Ontário via GET /v2/ca/ontario/plate com plate e permitNumber.
> Canonical docs: https://docs.verifik.co/verifik-pt/vehicle-validation/canada/ontario-plate/

### Endpoint

**GET** `https://api.verifik.co/v2/ca/ontario/plate`

Envie uma solicitação GET com os parâmetros de consulta plate e permitNumber.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `plate` | `string` | Yes | — | Placa de passageiro de Ontário no formato ABCD123 (4 letras + 3 dígitos, sem espaços). Example: `BKTR456`. |
| `permitNumber` | `string` | Yes | — | Número do permiso no documento de registro de Ontário (8 caracteres). Example: `N9166001`. |

### Example Query

```json
{
  "plate": "BKTR456",
  "permitNumber": "N9166001"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "expired": false,
    "expiryDate": "2027-01-24T04:41:22.932Z",
    "permitNumber": "N9166001",
    "plateNumber": "BKTR456",
    "success": true
  },
  "signature": {
    "dateTime": "July 7, 2026 11:31 AM",
    "message": "Certified by Verifik.co"
  },
  "id": "8X9FD"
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
  "message": "missing plate\n"
}
```

Consulte o vencimento da etiqueta de placa de Ontário usando o **número da placa** e o **número do permiso do veículo** (cartão verde / documento de registro emitido por Ontário).

Campos típicos de resposta: `expired`, `plateNumber`, `permitNumber`, `expiryDate` e `success`. O indicador `expired` é `true` quando `expiryDate` é anterior à hora atual.

Use este serviço para confirmar rapidamente a validade da etiqueta de placa junto ao registo governamental de Ontário. Ideal para onboarding de frotas, conformidade e verificação de veículos.

## Referência da API

### Solicitação

#### Node.js

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v2/ca/ontario/plate", {
  params: { plate: "BKTR456", permitNumber: "N9166001" },
  headers: { Accept: "application/json", Authorization: `Bearer ${process.env.VERIFIK_TOKEN}` },
});
console.log(data);
```

#### Python

```python
import requests

url = "https://api.verifik.co/v2/ca/ontario/plate"
params = {"plate": "BKTR456", "permitNumber": "N9166001"}
headers = {"Accept": "application/json", "Authorization": "Bearer <token>"}
response = requests.get(url, params=params, headers=headers)
print(response.text)
```

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/ca/ontario/plate
```

- Query params: `plate`, `permitNumber`
