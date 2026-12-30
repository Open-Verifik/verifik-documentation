# Colômbia — Concordatas e liquidações financeiras

> Filtre concordatas e liquidações da Superintendencia Financiera. Uma ausência limpa é HTTP 200 com inConcordatoOrLiquidation false.
> Canonical docs: https://docs.verifik.co/verifik-pt/business-validation/colombia-financial-insolvency/

### Endpoint

**GET** `https://api.verifik.co/v2/co/superfinanciera/concordatos`

Um acerto inclui status, entityType e inConcordatoOrLiquidation true. Uma ausência limpa mantém HTTP 200 e a bandeira false.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <seutoken>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | `string` | Conditional | — | NIT ou número. Alias nit. Obrigatório sem nome. Example: `900123456`. |
| `businessName` | `string` | Conditional | — | Nome. Alias companyName e fullName. Obrigatório sem número. Example: `EJEMPLO SAS`. |
| `documentType` | `string` | No | — | Opcional: NIT, CC, CE, PAS, TI. |

### Example Query

```json
{
  "documentNumber": "860000001",
  "businessName": "EJEMPLO SAS",
  "documentType": "NIT"
}
```

### Sample Responses

#### 200 (Registro encontrado)

```json
{
  "data": {
    "documentNumber": "860000001",
    "businessName": "FINANCIERA EJEMPLO SA",
    "inConcordatoOrLiquidation": true,
    "status": "EN LIQUIDACION FORZOSA ADMINISTRATIVA",
    "entityType": "Sociedad comisionista"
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
  "message": "missing parameter"
}
```

#### 200 (Sem correspondência)

```json
{
  "data": {
    "documentNumber": "800000111",
    "matches": [],
    "inConcordatoOrLiquidation": false,
    "status": "ACTIVA / SIN PROCESO DE CONCORDATO O LIQUIDACION"
  },
  "signature": {
    "dateTime": "November 27, 2026 12:00 PM",
    "message": "Certified by Verifik.co"
  }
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

A consulta de **insolvência financeira** lê concordatas e liquidações da Superintendencia Financiera. Envie um NIT ou um nome. `inConcordatoOrLiquidation` é true só se houver um processo. Uma sociedade sem processo continua HTTP 200, com a bandeira false. Esta rota não usa 404 nessa ausência limpa.

## O que a chamada devolve

- `inConcordatoOrLiquidation`
- `status` e `entityType`
- `matches` vazio numa ausência limpa

## Casos de uso

- Interrompa a admissão de uma entidade já em liquidação.
- Guarde uma triagem limpa como 200.
- Busque por NIT ou razão social.

---

## Referência da API

### Notas

- Uma ausência limpa é HTTP 200 com `inConcordatoOrLiquidation` false.
- Envie um número ou um nome.
- Não mapeie esse 200 para 404.
- Envie um JWT Bearer no cabeçalho `Authorization`.
- O JSON de exemplo ilustra os campos. Uma chamada real devolve o registro dos valores enviados.
- Não envie um indicador de bypass de cache. Esta página documenta apenas os parâmetros de cliente.

---

## Sandbox

| Cenário | Parâmetros | Resultado |
| :--- | :--- | :--- |
| Registro na fonte | `documentNumber: "860000001"` | 200 com inConcordatoOrLiquidation true num acerto. |
| Valor obrigatório ausente | Omita o número e o nome | 409 se nenhum valor for enviado. |
| Valor desconhecido | `documentNumber: "800000111"` | 200 com inConcordatoOrLiquidation false. Uma ausência limpa não é 404. |

401 quando o token Bearer está ausente ou é rejeitado.

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/co/superfinanciera/concordatos
```

- Parâmetros de consulta: `documentNumber`, `businessName`, `documentType`
