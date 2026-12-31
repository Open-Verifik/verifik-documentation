# 🇺🇸 Estados Unidos — Veículo por VIN

> Decodificação de veículo nos EUA por VIN de 17 caracteres (NHTSA). GET /v2/usa/vehicle-by-vin.
> Canonical docs: https://docs.verifik.co/verifik-pt/vehicle-validation/united-states/vehicle-by-vin/

### Endpoint

**GET** `https://api.verifik.co/v2/usa/vehicle-by-vin`

Informe o vin na consulta (exatamente 17 caracteres).

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `vin` | `string` | Yes | — | VIN de 17 caracteres (letras e números, sem espaços). Example: `1G3AK47A7CM535209`. |

### Example Query

```json
{
  "vin": "1G3AK47A7CM535209"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "make": "OLDSMOBILE",
    "model": "Cutlass",
    "modelYear": "1982",
    "vehicleType": "PASSENGER CAR",
    "vin": "1G3AK47A7CM535209"
  },
  "signature": {
    "dateTime": "October 10, 2025 7:10 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "KFOFL"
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
  "message": "Validation error message for VIN."
}
```

#### 500

```json
{
  "code": "InternalServerError",
  "message": "Server error."
}
```

Este serviço decodifica um **VIN de 17 caracteres** para veículos do mercado norte-americano e devolve atributos estruturados (marca, modelo, ano, motor, classe da carroceria e campos relacionados) a partir de dados estilo **NHTSA VPIC**.

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/usa/vehicle-by-vin
```

- Parâmetros de consulta: `vin`
