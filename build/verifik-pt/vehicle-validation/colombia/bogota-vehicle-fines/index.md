# Bogotá — Multas de veículo

> Consulta multas e autuações de trânsito em Bogotá (Colômbia) pela placa.
> Canonical docs: https://docs.verifik.co/verifik-pt/vehicle-validation/colombia/bogota-vehicle-fines/

### Endpoint

**GET** `https://api.verifik.co/v2/co/bogota/vehicle/fines`

Permite consultar multas associadas a um veículo em Bogotá, Colômbia, usando a placa (plate). A resposta traz tipo, estado, número, datas e informações de pagamento.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `plate` | `string` | Yes | — | Placa a consultar, sem espaços nem pontos. Example: `ABC123`. |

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
    "fines": [
      {
        "type": "Comparendo - comparendera",
        "status": "vigente",
        "number": "11001000000035429360",
        "plate": "ABC123",
        "impositionDate": "14/11/2022",
        "notificationDate": "14/11/2022",
        "balance": "468500",
        "discountValue": "0",
        "pendingBalance": "549500",
        "interest": "81000",
        "total": "549500",
        "totalCollections": "0",
        "impositionMedium": "Control en vía apoyado en dispositivos móviles",
        "courseAttendanceMessage": null,
        "installmentNumber": "0",
        "installmentStatus": null,
        "installmentCount": "0",
        "documentType": "C",
        "documentNumber": "123456789",
        "name": "MATEO VERIFIK",
        "moratoryInterest": "0"
      }
    ],
    "plate": "ABC123"
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "July 3, 2024 4:03 PM"
  },
  "id": "Y5GS6"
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

### Notas

- O status **vigente** indica que a multa está ativa e deve ser paga.
- O campo **`total`** pode incluir o valor original mais juros acumulados.
- Use o campo **`number`** para identificar multas específicas para pagamento ou recurso.

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/co/bogota/vehicle/fines
```

- Parâmetros de consulta: `plate`
