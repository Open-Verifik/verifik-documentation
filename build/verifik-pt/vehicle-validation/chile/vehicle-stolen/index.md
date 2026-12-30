# 🇨🇱 Chile — Veículo roubado

> Consulte se um veículo chileno tem um registro ativo de roubo ou furto (encargo por robo o hurto).
> Canonical docs: https://docs.verifik.co/verifik-pt/vehicle-validation/chile/vehicle-stolen/

### Endpoint

**GET** `https://api.verifik.co/v2/cl/vehicle-stolen`

Campos típicos: plate, hasTheftReport, description e theftReport. Um veículo sem encargo ativo ainda retorna HTTP 200.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `plate` | `string` | Yes | — | Placa chilena (Patente), 4–7 caracteres alfanuméricos. Example: `PTKX93`. |

### Example Query

```json
{
  "plate": "PTKX93"
}
```

### Sample Responses

#### 200 Sem registro ativo

```json
{
  "data": {
    "description": "NO REGISTRA ENCARGO Vigentes",
    "hasTheftReport": false,
    "plate": "PTKX93",
    "theftReport": {
      "typeCode": 0,
      "plateOriginal": "PTKX93",
      "plateFormatted": null,
      "reportDate": "",
      "partiallyResolved": false,
      "items": []
    }
  },
  "signature": {
    "dateTime": "September 3, 2026 5:00 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 200 Registro de roubo

```json
{
  "data": {
    "description": "REGISTRA ENCARGO Vigentes",
    "hasTheftReport": true,
    "plate": "NG8245",
    "theftReport": {
      "typeCode": 1,
      "plateOriginal": "NG8245",
      "plateFormatted": "NG☆82·45",
      "reportDate": "22-07-2026 11:40:45",
      "partiallyResolved": false,
      "items": [
        {
          "name": null,
          "description": "Patente Delantera",
          "serial": "NG.8245",
          "resolvedDate": null,
          "delivered": "No",
          "deliveryDate": null,
          "type": 1
        },
        {
          "name": null,
          "description": "VIN",
          "serial": "KMHVF21NPSU188119",
          "resolvedDate": null,
          "delivered": "No",
          "deliveryDate": null,
          "type": 3
        },
        {
          "name": null,
          "description": "MOTOR",
          "serial": "G4EKS443358",
          "resolvedDate": null,
          "delivered": "No",
          "deliveryDate": null,
          "type": 4
        }
      ]
    }
  },
  "signature": {
    "dateTime": "September 3, 2026 5:00 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 409

```json
{
  "code": "MissingParameter",
  "message": "missing plate\n"
}
```

Consulte se um veículo chileno tem um **registro ativo de roubo ou furto** (*encargo por robo o hurto*).

Payload assinado quando a consulta responde:

- **`plate`** — Placa chilena (Patente), **4–7** caracteres alfanuméricos
- **`hasTheftReport`** — `true` quando há encargo ativo; `false` caso contrário
- **`description`** — texto de status (ex. `NO REGISTRA ENCARGO Vigentes`)
- **`theftReport`** — objeto do registro: **`typeCode`**, **`plateOriginal`**, **`plateFormatted`**, **`reportDate`**, **`partiallyResolved`**, **`items`**
- **`items[]`** — peças roubadas: **`name`**, **`description`**, **`serial`**, **`resolvedDate`**, **`delivered`**, **`deliveryDate`**, **`type`**
- Resposta **assinada** Verifik

Use para **subscrição de seguros**, **onboarding de frotas** e **due diligence** antes de registrar ou financiar um veículo chileno.

### Observações

- **Sem registro ativo** retorna **HTTP 200** com **`hasTheftReport: false`** — não é um 404.
- **Modo sandbox:** a placa **`PTKX93`** retorna um perfil sem encargo; **`NG8245`** retorna um registro de roubo.
- Formato de placa inválido retorna **409** `invalid_plate_format`.
- A **disponibilidade** do registro depende do ambiente; falhas podem retornar **409** por timeout.

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/cl/vehicle-stolen
```

- Parâmetros de consulta: `plate`
