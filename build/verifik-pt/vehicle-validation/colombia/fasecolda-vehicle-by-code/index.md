# Fasecolda — Valores por código

> Consulte valores comerciais, ficha técnica e preços por ano via código Fasecolda.
> Canonical docs: https://docs.verifik.co/verifik-pt/vehicle-validation/colombia/fasecolda-vehicle-by-code/

### Endpoint

**GET** `https://api.verifik.co/v2/co/fasecolda/values-by-code`

Recupera atributos e valores comerciais do veículo na Fasecolda usando o parâmetro codeFasecolda (código de catálogo).

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `codeFasecolda` | `string` | Yes | — | Código Fasecolda da configuração do veículo. Example: `08032036`. |

### Example Query

```json
{
  "codeFasecolda": "08032036"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "absShow": "NO",
    "airbags": "0",
    "airconditioningShow": "SI",
    "axles": "2",
    "bcpp": "64200",
    "brakes": "DISCO/TAMBOR",
    "capacityLoad": "0",
    "capacityPassengers": "5",
    "category": "LIVIANO PASAJEROS",
    "class": "AUTOMOVIL",
    "country": "COL",
    "cylinderCapacity": "1598",
    "doors": "5",
    "electricChairs": "0",
    "electricGlasses": "0",
    "electricMirrors": "0",
    "explorersShow": "NO",
    "foodSystem": "NO APLICA",
    "fuel": "GASOLINA",
    "groupUpdate": "1",
    "homoloCode": "08001151",
    "importedShow": "NO",
    "line1": "SANDERO [FL]",
    "line2": "AUTHENTIQUE",
    "line3": "MT 1600CC 8V AA",
    "long": "4057",
    "marke": "RENAULT",
    "novelty": "A",
    "observation": "",
    "plate": "ABC123",
    "power": "90",
    "rearSuspension": "NO APLICA",
    "reverseCameraShow": "NO",
    "segmentCylinder": "L",
    "segmentSize": "B",
    "sensorsShow": "NO",
    "service": "PARTICULAR",
    "sunroofShow": "NO",
    "tachometer": "NO APLICA",
    "traction": "DELANTERA",
    "transmission": "4X2",
    "typeAddress": "HIDRÁULICA",
    "typeAirConditioning": "MANUAL",
    "typeBox": "MECANICA",
    "typeHeadlights": "HALOGENO",
    "typology": "HATCHBACK",
    "upholsteryLeatherShow": "NO",
    "valueModel": [
      {
        "modelo": "2016",
        "valor": 34500,
        "estado": "USADO",
        "modeloId": 47,
        "idEstado": 1
      },
      {
        "modelo": "2015",
        "valor": 32800,
        "estado": "USADO",
        "modeloId": 46,
        "idEstado": 1
      }
    ],
    "weight": "1108"
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "October 12, 2023 7:38 PM"
  },
  "id": "mhlt7"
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
  "message": "missing codeFasecolda"
}
```

### Notas

- O código Fasecolda identifica modelo e versão/equipamento.
- O nível de detalhe costuma corresponder ao serviço por placa (`values-by-plate`).
- Valores em pesos colombianos (COP).
- **`bcpp`**: preço comercial de base.
- **`estado: "USADO"`**: exemplo de valor para veículo usado.

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/co/fasecolda/values-by-code
```

- Parâmetros de consulta: `codeFasecolda`
