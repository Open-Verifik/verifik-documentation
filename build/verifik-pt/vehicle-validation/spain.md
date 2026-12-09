# Espanha

> Consulte dados de registro de veículos na Espanha pela placa (matrícula) via Verifik.
> Canonical docs: https://docs.verifik.co/verifik-pt/vehicle-validation/spain/

## Referência da API

### Endpoint

```
https://api.verifik.co/v2/es/vehicle
```

Retorna informações de veículo para uma placa de registro espanhola, incluindo campos como marca, modelo, ano e tipo de veículo quando há correspondência.

### Cabeçalhos

| Nome          | Valor              |
| ------------- | ------------------ |
| Content-Type  | `application/json` |
| Authorization | `Bearer <token>`   |

### Parâmetros

| Nome    | Tipo   | Obrigatório | Descrição                                  |
| ------- | ------ | ----------- | ------------------------------------------ |
| `plate` | string | Sim         | Placa a ser consultada (sem espaços).      |

### Requisição

#### JavaScript

```javascript
import axios from "axios";

const options = {
  method: "GET",
  url: "https://api.verifik.co/v2/es/vehicle",
  params: { plate: "5684CCD" },
  headers: {
    Accept: "application/json",
    Authorization: "Bearer <seu_token>",
  },
};

try {
  const { data } = await axios.request(options);
  console.log(data);
} catch (error) {
  console.error(error);
}
```

#### cURL

```bash
curl -X GET "https://api.verifik.co/v2/es/vehicle?plate=5684CCD" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer <seu_token>"
```

### Resposta

#### 200

```json
{
  "data": {
    "plate": "5684CCD",
    "brand": "MAKE",
    "model": "MODEL",
    "year": "2020",
    "vehicleType": "SEDAN"
  },
  "signature": {
    "dateTime": "April 8, 2026 11:00 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "VHCL1"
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
  "message": "plate format invalid."
}
```

## Casos de uso

- **Seguros e subscrição**: confirmar atributos do veículo a partir da placa.
- **Marketplaces e logística**: validar veículos de frota ou listados.
- **Conformidade**: apoiar verificações vinculadas a veículos registrados na Espanha.
