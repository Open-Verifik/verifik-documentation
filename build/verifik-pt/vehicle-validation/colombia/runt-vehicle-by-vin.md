# RUNT — Veículo por VIN

> Consulta histórico e dados técnicos do veículo no RUNT Colômbia usando o VIN.
> Canonical docs: https://docs.verifik.co/verifik-pt/vehicle-validation/colombia/runt-vehicle-by-vin/

### Endpoint

**GET** `https://api.verifik.co/v2/co/runt/vehicle-by-vin`

Envie o vin na query para obter o histórico ampliado e o relatório técnico do veículo no RUNT colombiano. Útil quando não há placa ou para conferir identidade do veículo em vistorias.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `vin` | `string` | Yes | — | VIN de 17 caracteres (sem espaços; conforme cadastro no RUNT). Example: `JTEBH9FJ7DK091425`. |

### Example Query

```json
{
  "vin": "JTEBH9FJ7DK091425"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "informacionGeneral": {
      "estadoDelVehiculo": "ACTIVO",
      "marca": "TOYOTA",
      "linea": "PRADO",
      "modelo": "2013",
      "noVin": "JTEBH9FJ7DK091425",
      "noPlaca": "NET603",
      "organismoTransito": "SECRETARIA DISTRITAL DE MOVILIDAD DE BOGOTA"
    },
    "vin": "JTEBH9FJ7DK091425"
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "October 10, 2025 8:12 PM"
  },
  "id": "BJ24Z"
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
  "message": "missing vin"
}
```

## O que a API retorna?

- Seguradora e tipo de apólices (Responsabilidade Civil Contratual ou Extracontratual, não compreensiva / todo risco).

### Observações

- O **VIN** é o identificador alfanumérico de **17 caracteres** do veículo.
- A resposta pode incluir blocos como informações gerais, SOAT e histórico de inspeção, conforme retorno do **RUNT**.
- **`ACTIVO`** indica veículo com registro válido (exemplo).

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/co/runt/vehicle-by-vin
```

- Parâmetros de consulta: `vin`
