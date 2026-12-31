# Colômbia — Matrícula de engenharia química (CPIQ)

> Consulte a matrícula de engenharia química no CPIQ por número de documento ou de licença. Um nome sozinho é rejeitado.
> Canonical docs: https://docs.verifik.co/verifik-pt/identity/colombia-chemical-engineering-license/

### Endpoint

**GET** `https://api.verifik.co/v2/co/cpiq`

Uma correspondência inclui fullName, licenseNumber, resolutionNumber, status, sanctionType, isRegistered e hasSanctions. Sem linha no CPIQ é 404 NotFound.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <seutoken>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | `string` | Conditional | — | Número de identidade. Obrigatório se omitir licenseNumber. Um pedido só com fullName responde 409. Example: `79876543`. |
| `licenseNumber` | `string` | Conditional | — | Número da matrícula profissional do CPIQ. Obrigatório se omitir documentNumber. Example: `PQ-10293`. |

### Example Query

```json
{
  "documentNumber": "79876543",
  "licenseNumber": "PQ-10293"
}
```

### Sample Responses

#### 200 (Registro encontrado)

```json
{
  "data": {
    "documentType": "CC",
    "documentNumber": "79876543",
    "fullName": "LUIS GOMEZ",
    "licenseNumber": "PQ-10293",
    "profession": "INGENIERIA QUIMICA",
    "status": "VIGENTE",
    "isRegistered": true,
    "hasSanctions": false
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
  "message": "Either documentNumber or licenseNumber must be provided"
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

A consulta de **licença CPIQ** lê o Consejo Profesional de Ingeniería Química. Envie `documentNumber` ou `licenseNumber`. O módulo não busca por nome: só `fullName` responde HTTP 409 com `MissingParameter` e a mensagem `Either documentNumber or licenseNumber must be provided`. Um acerto inclui licença, resolução, estado e sanções.

## O que a chamada devolve

- `licenseNumber` e `resolutionNumber`
- `status` e `isActive`
- `sanctionType` e `hasSanctions`

## Casos de uso

- Verifique um engenheiro químico por cédula ou licença CPIQ.
- Rejeite buscas só por nome antes do conselho.
- Leia datas de sanção quando o conselho as publica.

---

## Referência da API

### Notas

- `fullName` não é chave de busca nesta rota. Só o nome responde 409.
- Envie `documentNumber` ou `licenseNumber`.
- Uma linha ausente no CPIQ é HTTP 404.
- Envie um JWT Bearer no cabeçalho `Authorization`.
- O JSON de exemplo ilustra os campos. Uma chamada real devolve o registro dos valores enviados.
- Não envie um indicador de bypass de cache. Esta página documenta apenas os parâmetros de cliente.

---

## Sandbox

| Cenário | Parâmetros | Resultado |
| :--- | :--- | :--- |
| Registro na fonte | `documentNumber: "79876543"` | 200 com licença e campos de sanção. |
| Valor obrigatório ausente | Somente `fullName: "LUIS GOMEZ"` | 409 porque um nome sozinho não é aceito. |
| Valor desconhecido | `documentNumber: "000000000"` | 404 NotFound se o CPIQ não tiver linha. |

401 quando o token Bearer está ausente ou é rejeitado.

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/co/cpiq
```

- Parâmetros de consulta: `documentNumber`, `licenseNumber`
