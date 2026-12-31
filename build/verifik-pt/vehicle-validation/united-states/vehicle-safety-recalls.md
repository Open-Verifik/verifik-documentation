# Estados Unidos — Recalls de segurança de veículos

> Consulte recalls oficiais de segurança automotiva, campanhas de segurança e investigações de defeitos de veículos dos EUA por VIN ou marca/modelo/ano.
> Canonical docs: https://docs.verifik.co/verifik-pt/vehicle-validation/united-states/vehicle-safety-recalls/

### Endpoint

**GET** `https://api.verifik.co/v2/usa/vehicle/recalls`

Consulte recalls de segurança em aberto e campanhas de defeitos por VIN ou pela combinação de marca/modelo/ano do veículo.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `vin` | `string` | Conditional | — | Número de identificação do veículo padronizado de 17 caracteres (por exemplo, 5YJSA1E26MF123456). Obrigatório se make, model e modelYear não forem informados. |
| `make` | `string` | Conditional | — | Marca do fabricante do veículo (por exemplo, TESLA, FORD, TOYOTA). Obrigatório se vin não for informado. |
| `model` | `string` | Conditional | — | Nome do modelo do veículo (por exemplo, MODEL S, F-150, CAMRY). Obrigatório se vin não for informado. |
| `modelYear` | `string` | Conditional | — | Ano-modelo de fabricação com 4 dígitos (por exemplo, 2021). Obrigatório se vin não for informado. |

### Example Query

```json
{
  "vin": "5YJSA1E26MF123456"
}
```

### Sample Responses

#### 200 (Active Recalls Found)

```json
{
  "data": {
    "vin": "5YJSA1E26MF123456",
    "make": "TESLA",
    "model": "MODEL S",
    "modelYear": "2021",
    "recallsCount": 2,
    "hasRecalls": true,
    "recalls": [
      {
        "campaignNumber": "21V001000",
        "component": "FORWARD COLLISION AVOIDANCE",
        "summary": "The forward-facing cameras may experience intermittent communication loss.",
        "consequence": "Intermittent camera communication may disable safety assist features, increasing crash risk.",
        "remedy": "The manufacturer will inspect and deploy an over-the-air firmware update free of charge.",
        "reportReceivedDate": "2021-01-15"
      },
      {
        "campaignNumber": "21V002000",
        "component": "SEAT BELTS:FRONT:RETRACTOR",
        "summary": "Front row seat belt shoulder anchors may not have been secured properly during assembly.",
        "consequence": "An unanchored seat belt may not adequately restrain an occupant in a collision.",
        "remedy": "Dealers will inspect and tighten the anchor fasteners to proper torque specification.",
        "reportReceivedDate": "2021-06-20"
      }
    ]
  },
  "signature": {
    "dateTime": "October 31, 2026 12:00 AM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 200 (No Open Recalls)

```json
{
  "data": {
    "vin": "1HGCR2F83HA000000",
    "make": "HONDA",
    "model": "ACCORD",
    "modelYear": "2017",
    "recallsCount": 0,
    "hasRecalls": false,
    "recalls": []
  },
  "signature": {
    "dateTime": "October 31, 2026 12:00 AM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 400 (Bad Request)

```json
{
  "code": "MissingParameter",
  "message": "Either vin or the combination of (make, model, modelYear) must be provided."
}
```

#### 500 (Internal Server Error)

```json
{
  "code": "InternalServerError",
  "message": "The official vehicle safety authority service is temporarily unavailable. Please retry shortly."
}
```

A **API de recalls de segurança de veículos dos Estados Unidos** consulta os registros federais oficiais de segurança veicular para obter campanhas de segurança ativas, correções de defeitos não realizadas e recalls de fabricantes que afetam veículos em circulação nas estradas americanas.

Seja para consultar um carro específico pelo seu número de identificação único de 17 caracteres (VIN) ou para analisar uma frota comercial inteira por marca, modelo e ano-modelo, este endpoint fornece resumos de defeitos, consequências de risco, ações corretivas e números de identificação de campanhas diretamente da autoridade oficial de segurança veicular.

---

## Referência da API

### Notas

- **Normas federais de segurança:** as campanhas de recall refletem determinações oficiais de defeitos e notificações de segurança coordenadas pela autoridade oficial de segurança veicular, de acordo com os Federal Motor Vehicle Safety Standards (FMVSS).
- **Gestão de frotas e subscrição:** seguradoras, financeiras de veículos e gestores de frotas usam este endpoint para identificar veículos que precisam de reparos urgentes antes de aprovar contratos de leasing ou emitir apólices comerciais.
- **Isenção do custo de reparo:** pela lei federal dos EUA, os reparos de recalls de segurança são feitos gratuitamente pelas concessionárias autorizadas da marca, independentemente do histórico de propriedade ou da situação da garantia do veículo.

---

## Testes no sandbox

Use os seguintes parâmetros de teste no modo Sandbox para simular cada cenário de resposta sem consumir créditos de produção:

| Cenário | Parâmetros a enviar | Status HTTP e resultado esperados |
| :--- | :--- | :--- |
| **Veículo com recalls (por VIN de 17 caracteres)** | `vin: "5YJSA1E26MF123456"` | `200 OK` — `make: "TESLA"`, `model: "MODEL S"`, `modelYear: "2021"`, `recallsCount: 2`, `hasRecalls: true` |
| **Veículo com recalls (por marca/modelo/ano)** | `make: "TESLA"`, `model: "MODEL S"`, `modelYear: "2021"` | `200 OK` — `recallsCount: 2`, `hasRecalls: true`, detalhes completos das campanhas de recall |
| **VIN não encontrado** | `vin: "00000000000000000"` | `404 Not Found` — `code: "NotFound"` |
| **Parâmetros ausentes** | Omita `vin` e `make`/`model`/`modelYear` | `409 Conflict` — `code: "MissingParameter"` |

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/usa/vehicle/recalls
```

- Parâmetros de consulta: `vin`, `make`, `model`, `modelYear`
