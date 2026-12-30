# SIBGA - Avaliação comercial do veículo

> Valor comercial oficial do Ministerio de Transporte (SIBGA) para uma placa colombiana, homologado automaticamente a partir do RUNT.
> Canonical docs: https://docs.verifik.co/verifik-pt/vehicle-validation/colombia/sibga-vehicle-valuation/

### Endpoint

**GET** `https://api.verifik.co/v2/co/sibga/valuation`

Envie plate como parâmetro de consulta. documentType e documentNumber são opcionais e devem ser enviados juntos. period é o ano tributável, de 2016 até o ano corrente, e assume o ano corrente se for omitido. A resposta inclui o valor comercial, a tabela por ano-modelo, o registro SIBGA homologado e um sinal de revisão quando uma pessoa…

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `plate` | `string` | Yes | — | Placa colombiana, 5–9 caracteres alfanuméricos. Example: `CUT984`. |
| `documentType` | `string` | No | — | Tipo de documento do proprietário. Um de CC, CE, PA, NIT. Obrigatório junto com documentNumber. |
| `documentNumber` | `string` | No | — | Número do documento do proprietário, sem espaços nem pontuação. Obrigatório junto com documentType. Example: `63535790`. |
| `period` | `number` | No | — | Ano tributável, de 2016 até o ano corrente. Se omitido, usa-se o ano corrente. Example: `2026`. |

### Example Query

```json
{
  "plate": "CUT984",
  "documentType": "CC",
  "documentNumber": "63535790",
  "period": "2026"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "plate": "CUT984",
    "period": 2026,
    "model": 2012,
    "valuation": {
      "commercialValue": 12180000,
      "currency": "COP",
      "period": 2026,
      "model": 2012
    },
    "valuesByModel": [
      {
        "model": 2025,
        "commercialValue": 45200000
      },
      {
        "model": 2012,
        "commercialValue": 12180000
      },
      {
        "model": 2001,
        "commercialValue": 6100000
      }
    ],
    "matched": {
      "avalId": "63441603",
      "vehicleType": {
        "id": "1",
        "name": "AUTOMOVILES"
      },
      "vehicleClass": {
        "id": "1",
        "name": "AUTOMOVIL"
      },
      "brand": {
        "id": "128",
        "name": "KIA"
      },
      "line": {
        "id": "26457",
        "name": "RIO UB EX"
      },
      "cylinderCapacity": "1400",
      "score": 1
    },
    "confidence": {
      "overall": "exact",
      "line": {
        "score": 1,
        "tier": "exact"
      },
      "brand": {
        "score": 1,
        "tier": "exact"
      },
      "vehicleClass": {
        "score": 1,
        "tier": "exact"
      }
    },
    "needsReview": false,
    "reviewReason": null,
    "alternatives": [],
    "certificateUrl": "https://web.mintransporte.gov.co/Sibga/Home/GenerarCertificado?id=63441603&modelo=2012&periodo=2026",
    "runtSource": {
      "plate": "CUT984",
      "marca": "KIA",
      "linea": "RIO UB EX",
      "modelo": "2012",
      "cilindraje": "1396",
      "claseVehiculo": "AUTOMOVIL",
      "tipoServicio": "Particular"
    },
    "source": "SIBGA"
  },
  "signature": {
    "dateTime": "October 9, 2026 5:00 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "ABCDE"
}
```

#### 200 (sem avaliação)

```json
{
  "data": {
    "plate": "QTO942",
    "period": 2026,
    "model": 2026,
    "valuation": null,
    "valuesByModel": [
      {
        "model": 2025,
        "commercialValue": 180000000
      }
    ],
    "matched": {
      "avalId": "94222603",
      "vehicleType": {
        "id": "5",
        "name": "ELECTRICOS"
      },
      "vehicleClass": {
        "id": "726",
        "name": "AUTOMOVIL"
      },
      "brand": {
        "id": "223",
        "name": "TESLA"
      },
      "line": {
        "id": "47175",
        "name": "MODEL Y"
      },
      "cylinderCapacity": null,
      "score": 0.925
    },
    "confidence": {
      "overall": "high",
      "line": {
        "score": 0.95,
        "tier": "high"
      },
      "brand": {
        "score": 1,
        "tier": "exact"
      },
      "vehicleClass": {
        "score": 0.8,
        "tier": "high"
      }
    },
    "needsReview": true,
    "reviewReason": "model_not_valued_in_period",
    "alternatives": [],
    "certificateUrl": null,
    "runtSource": {
      "plate": "QTO942",
      "marca": "TESLA",
      "linea": "MODELO Y",
      "modelo": "2026",
      "claseVehiculo": "CAMIONETA"
    },
    "source": "SIBGA"
  },
  "signature": {
    "dateTime": "October 9, 2026 5:00 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "ABCDE"
}
```

#### 404

```json
{
  "code": "NotFound",
  "message": "Record_not_found"
}
```

#### 409

```json
{
  "code": "MissingParameter",
  "message": "\"plate\" is required"
}
```

Devolve o valor comercial oficial do **Ministerio de Transporte (SIBGA)** para um veículo colombiano. A Verifik consulta a placa no **RUNT** e homologa marca, linha, classe, combustível e cilindrada com o catálogo SIBGA. Não é preciso manter uma tabela de equivalências.

Envie só a placa, ou a placa com o documento do proprietário. Com documento, o RUNT é consultado por placa e proprietário, como em [Veículo por placa (completo)](/verifik-pt/vehicle-validation/colombia/runt-vehicle-by-plate). Sem documento, a consulta segue [Veículo somente pela placa](/verifik-pt/vehicle-validation/colombia/runt-vehicle-by-plate-only).

Use para subscrição de seguros, crédito e avaliação de frotas quando a base tributável tiver de vir do SIBGA.

## O que esta API devolve

- **`valuation`** — valor comercial em **COP** para o ano-modelo. `null` quando o SIBGA não avalia esse ano (veículos mais novos que o período são avaliados pela fatura)
- **`valuesByModel`** — valor comercial de cerca de **25** anos-modelo, até o ano anterior ao período
- **`matched`** — tipo, classe, marca, linha, cilindrada SIBGA e o **`avalId`** do certificado
- **`confidence`** — força da homologação da linha, da marca e da classe (`exact`, `high`, `medium`, `low` ou `none`)
- **`needsReview`** / **`reviewReason`** — quando a homologação é fraca, o SIBGA rejeitou a busca, nenhuma linha correspondeu ou o ano-modelo não está avaliado
- **`alternatives`** — outras linhas do catálogo consideradas, com pontuação
- **`certificateUrl`** — PDF oficial do SIBGA quando há valor
- **`runtSource`** — marca, linha, modelo, classe e cilindrada do RUNT usados na homologação
- Uma resposta **assinada** pela Verifik

## Referência da API

### Observações

- O código do AppFeature é **`colombia_api_vehicle_valuation_sibga`**.
- Um corpo com **`valuation: null`** continua sendo **HTTP 200**. Leia **`reviewReason`**: `model_not_valued_in_period`, `low_confidence_match`, `no_matching_line` ou `sibga_search_rejected`.
- **`documentType`** e **`documentNumber`** devem ser enviados juntos, ou ambos omitidos.
- Classes não suportadas, como um semirreboque, devolvem **404**.
- No sandbox, as placas **`AA123BA`–`AA123BF`**, **`AA123BH`** e **`AA123BI`** devolvem veículos distintos com valor. **`AA123BG`** devolve **200** com `reviewReason: model_not_valued_in_period`. **`AA123BJ`** e **`ERR40401`** devolvem **404**. O documento **`90040401`** devolve **404** e **`90050001`** devolve **500**.
- Consultas RUNT relacionadas: [veículo por placa](/verifik-pt/vehicle-validation/colombia/runt-vehicle-by-plate) e [veículo somente pela placa](/verifik-pt/vehicle-validation/colombia/runt-vehicle-by-plate-only).

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/co/sibga/valuation
```

- Parâmetros de consulta: `plate`, `documentType`, `documentNumber`, `period`
