# Equador — Local de votação

> Lê o local CNE de uma cédula equatoriana de 10 dígitos com documentType CCEC.
> Canonical docs: https://docs.verifik.co/verifik-pt/identity/ecuador/votacion/

### Endpoint

**GET** `https://api.verifik.co/v2/ec/votacion`

Os campos incluem fullName, province, canton, parish e pollingTable. Uma cédula desconhecida é 404 NotFound. Um dígito ruim é 409 InvalidDocumentNumber.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <seutoken>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | Deve ser CCEC. |
| `documentNumber` | `string` | Yes | — | Cédula equatoriana de 10 dígitos, com o dígito verificador. A província deve ser 01–24 ou 30. Um número ruim responde 409 InvalidDocumentNumber. Example: `1700000019`. |

### Example Query

```json
{
  "documentType": "CCEC",
  "documentNumber": "1700000019"
}
```

### Sample Responses

#### 200 (Registro encontrado)

```json
{
  "data": {
    "documentType": "CCEC",
    "documentNumber": "1700000019",
    "fullName": "MARIA ELENA LOPEZ",
    "province": "PICHINCHA",
    "canton": "QUITO",
    "parish": "INAQUITO",
    "pollingTable": "1"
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
  "message": "\"documentType\" is required"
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

A consulta de **local de votação do Equador** lê o padrón do CNE. `documentType` deve ser `CCEC` e `documentNumber` deve ser uma cédula de 10 dígitos cuja província seja 01–24 ou 30 e cujo dígito verificador seja válido. A resposta inclui o nome mais província, cantão, paróquia e junta (`pollingTable`).

## O que a chamada devolve

- `province`, `canton` e `parish`
- `pollingTable` — a junta
- `fullName`

## Casos de uso

- Mostre ao eleitor o local.
- Rejeite uma cédula cujo dígito falha.
- Guarde a junta com o dossiê de identidade.

---

## Referência da API

### Notas

- `documentType` deve ser `CCEC`.
- A cédula tem 10 dígitos com província e dígito válidos.
- Números desconhecidos são 404 `NotFound`.
- Envie um JWT Bearer no cabeçalho `Authorization`.
- O JSON de exemplo ilustra os campos. Uma chamada real devolve o registro dos valores enviados.
- Não envie um indicador de bypass de cache. Esta página documenta apenas os parâmetros de cliente.

---

## Sandbox

| Cenário | Parâmetros | Resultado |
| :--- | :--- | :--- |
| Registro na fonte | `documentType: "CCEC"`, `documentNumber: "1700000019"` | 200 com província, cantão, paróquia e junta. |
| Valor obrigatório ausente | Omita `documentType` | 409 MissingParameter. |
| Valor desconhecido | `documentNumber: "1700000092"` | 404 NotFound se o padrón não tiver linha. |

401 quando o token Bearer está ausente ou é rejeitado.

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/ec/votacion
```

- Parâmetros de consulta: `documentType`, `documentNumber`
