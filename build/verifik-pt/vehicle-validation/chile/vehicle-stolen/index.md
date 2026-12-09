# 🇨🇱 Chile — Veículo roubado

> Consulte se um veículo chileno tem um registro ativo de roubo ou furto (encargo por robo o hurto).
> Canonical docs: https://docs.verifik.co/verifik-pt/vehicle-validation/chile/vehicle-stolen/

Consulte se um veículo chileno tem um **registro ativo de roubo ou furto** (*encargo por robo o hurto*).

Payload assinado quando a consulta responde:

- **`plate`** — Placa chilena (Patente), **4–7** caracteres alfanuméricos
- **`hasTheftReport`** — `true` quando há encargo ativo; `false` caso contrário
- **`description`** — texto de status (ex. `NO REGISTRA ENCARGO Vigentes`)
- **`theftReport`** — objeto do registro: **`typeCode`**, **`plateOriginal`**, **`plateFormatted`**, **`reportDate`**, **`partiallyResolved`**, **`items`**
- **`items[]`** — peças roubadas: **`name`**, **`description`**, **`serial`**, **`resolvedDate`**, **`delivered`**, **`deliveryDate`**, **`type`**
- Resposta **assinada** Verifik

Use para **subscrição de seguros**, **onboarding de frotas** e **due diligence** antes de registrar ou financiar um veículo chileno.

### Endpoint

```
GET v2/cl/vehicle-stolen
```

Campos típicos: **`plate`**, **`hasTheftReport`**, **`description`** e **`theftReport`**. Um veículo sem encargo ativo ainda retorna **HTTP 200**.

### Cabeçalhos

| Name | Value |
| --- | --- |
| Accept | `application/json` |
| Authorization | `Bearer <token>` |

### Parâmetros

| Name | Type | Required | Description | Example |
| --- | --- | --- | --- | --- |
| `plate` | string | **Yes** | Placa chilena (Patente), 4–7 caracteres alfanuméricos. | `PTKX93` |

### Requisição

#### Node.js

```javascript
const { data } = await axios.get("https://api.verifik.co/v2/cl/vehicle-stolen", {
  params: { plate: "PTKX93" },
  headers: {
    Accept: "application/json",
    Authorization: `Bearer ${process.env.VERIFIK_TOKEN}`,
  },
});
console.log(data);
```

#### Python

```python
url = "https://api.verifik.co/v2/cl/vehicle-stolen"
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
params = {"plate": "PTKX93"}
r = requests.get(url, headers=headers, params=params)
print(r.json())
```

### Resposta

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

### Notes

- **Sem registro ativo** retorna **HTTP 200** com **`hasTheftReport: false`** — não é um 404.
- **Modo sandbox:** a placa **`PTKX93`** retorna um perfil sem encargo; **`NG8245`** retorna um registro de roubo.
- Formato de placa inválido retorna **409** `invalid_plate_format`.
- A **disponibilidade** do registro depende do ambiente; falhas podem retornar **409** por timeout.
