# Peru — Graus SUNEDU e RENACYT do CONCYTEC

> Verifique graus universitários peruanos e o registro de pesquisadores RENACYT do CONCYTEC.
> Canonical docs: https://docs.verifik.co/verifik-pt/identity/peru-renacyt/

### Endpoint

**GET** `https://api.verifik.co/v2/pe/education/renacyt`

Um acerto pode incluir o grau, o código RENACYT e o ORCID. Sem linha é 404 NotFound.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <seutoken>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | `string` | Conditional | — | DNI ou outro número. Alias: dni. documentType padrão é DNI. Também CE, PASAPORTE, PTP. Example: `12345678`. |
| `codigoRegistro` | `string` | Conditional | — | Código de registro RENACYT. Basta sozinho. Example: `REN-100`. |
| `orcid` | `string` | Conditional | — | ORCID, de 10 a 30 caracteres. Basta sozinho. Example: `0000-0002-1825-0097`. |
| `fullName` | `string` | Conditional | — | Nome do pesquisador. Basta sozinho. Example: `LUCIA QUISPE`. |

### Example Query

```json
{
  "documentType": "DNI",
  "documentNumber": "12345678",
  "codigoRegistro": "REN-100",
  "orcid": "0000-0002-1825-0097",
  "fullName": "LUCIA QUISPE"
}
```

### Sample Responses

#### 200 (Registro encontrado)

```json
{
  "data": {
    "documentType": "DNI",
    "documentNumber": "12345678",
    "fullName": "LUCIA QUISPE",
    "codigoRegistro": "REN-100",
    "orcid": "0000-0002-1825-0097"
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
  "message": "At least one of documentNumber (or dni), codigoRegistro, orcid, or fullName must be provided."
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

A consulta **RENACYT** lê graus SUNEDU e o registro de pesquisadores do CONCYTEC. Envie pelo menos um de `documentNumber` (alias `dni`), `codigoRegistro`, `orcid` ou `fullName`. Se enviar um número, `documentType` padrão é `DNI`.

## O que a chamada devolve

- Campos de grau e pesquisador
- `codigoRegistro` e `orcid` se existirem
- `fullName` e `documentNumber`

## Casos de uso

- Confirme um pesquisador antes de uma bolsa.
- Cruze um ORCID com um DNI.
- Leia o código RENACYT para um dossiê de contratação.

---

## Referência da API

### Notas

- Envie um documento, um código RENACYT, um ORCID ou um nome.
- Números de documento usam por padrão o tipo `DNI`.
- Sem linha no registro é 404 `NotFound`.
- Envie um JWT Bearer no cabeçalho `Authorization`.
- O JSON de exemplo ilustra os campos. Uma chamada real devolve o registro dos valores enviados.
- Não envie um indicador de bypass de cache. Esta página documenta apenas os parâmetros de cliente.

---

## Sandbox

| Cenário | Parâmetros | Resultado |
| :--- | :--- | :--- |
| Registro na fonte | `documentType: "DNI"`, `documentNumber: "12345678"` | 200 com campos de grau ou pesquisador. |
| Valor obrigatório ausente | Omita todos os valores de busca | 409 MissingParameter. |
| Valor desconhecido | `documentNumber: "00000000"` | 404 NotFound se nem SUNEDU nem RENACYT tiverem linha. |

401 quando o token Bearer está ausente ou é rejeitado.

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/pe/education/renacyt
```

- Parâmetros de consulta: `documentNumber`, `codigoRegistro`, `orcid`, `fullName`
