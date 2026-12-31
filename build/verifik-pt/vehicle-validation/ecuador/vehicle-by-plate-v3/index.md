# Equador — Veículo por placa (v3)

> Lê um veículo equatoriano por placa em GET /v3/ec/vehiculo/placa, com identificação, revision e technicalSheet.
> Canonical docs: https://docs.verifik.co/verifik-pt/vehicle-validation/ecuador/vehicle-by-plate-v3/

### Endpoint

**GET** `https://api.verifik.co/v3/ec/vehiculo/placa`

Espere plate, campos de identificação, revision e technicalSheet. Uma placa desconhecida é 404 NotFound.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <seutoken>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `plate` | `string` | Yes | — | Placa equatoriana. Obrigatória. Example: `ABC1234`. |

### Example Query

```json
{
  "plate": "ABC1234"
}
```

### Sample Responses

#### 200 (Registro encontrado)

```json
{
  "data": {
    "plate": "ABC1234",
    "vin": "9BWZZZ377VT004251",
    "brand": "CHEVROLET",
    "model": "SAIL",
    "year": "2020",
    "color": "BLANCO",
    "revision": {
      "lastInspectionYear": "2024",
      "inspections": []
    },
    "technicalSheet": {
      "engine": {},
      "performance": {},
      "dimensions": {}
    }
  },
  "signature": {
    "dateTime": "November 27, 2026 12:00 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 409 (Parâmetro ausente)

```json
{
  "code": "MissingParameter",
  "message": "\"plate\" is required"
}
```

#### 404 (Não encontrado)

```json
{
  "code": "NotFound",
  "message": "Record not found."
}
```

#### 401 (Não autorizado)

```json
{
  "code": "UNAUTHORIZED",
  "message": "Authentication required"
}
```

#### 500 (Fonte indisponível)

```json
{
  "code": "InternalServerError",
  "message": "The official source is temporarily unavailable. Please retry shortly."
}
```

A consulta de **veículo v3 do Equador** é `GET /v3/ec/vehiculo/placa`. `plate` é obrigatória. O corpo inclui campos de identificação (`vin`, `brand`, `model`, `year`, `color` e dados da placa), um objeto `revision` com datas de inspeção e um `technicalSheet` com motor, desempenho e dimensões.

## O que a chamada devolve

- Identificação: `vin`, `brand`, `model`, `year`, `color`
- `revision` com inspeções
- `technicalSheet.engine`, `performance` e `dimensions`

## Casos de uso

- Confirme um veículo antes do seguro.
- Leia o último ano de inspeção.
- Guarde o VIN com a placa.

---

## Referência da API

### Notas

- O caminho é versão 3: `/v3/ec/vehiculo/placa`.
- `plate` é o único parâmetro obrigatório.
- Uma placa desconhecida é 404 `NotFound`.
- Envie um JWT Bearer no cabeçalho `Authorization`.
- O JSON de exemplo ilustra os campos. Uma chamada real devolve o registro dos valores enviados.
- Não envie um indicador de bypass de cache. Esta página documenta apenas os parâmetros de cliente.

---

## Sandbox

| Cenário | Parâmetros | Resultado |
| :--- | :--- | :--- |
| Registro na fonte | `plate: "ABC1234"` | 200 com identificação, revision e technicalSheet. |
| Valor obrigatório ausente | Omita `plate` | 409 MissingParameter. |
| Valor desconhecido | `plate: "ZZZ0000"` | 404 NotFound se a placa for desconhecida. |

401 quando o token Bearer está ausente ou é rejeitado.

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v3/ec/vehiculo/placa
```

- Parâmetros de consulta: `plate`
