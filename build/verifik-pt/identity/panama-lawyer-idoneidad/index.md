# Panamá — Idoneidade de advogado

> Verifique o número de idoneidade de um advogado no Panamá.
> Canonical docs: https://docs.verifik.co/verifik-pt/identity/panama-lawyer-idoneidad/

### Endpoint

**GET** `https://api.verifik.co/v2/pa/lawyer/idoneidad`

Um acerto inclui o nome, o número de idoneidade e o estado. Um número desconhecido é 404 NotFound.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <seutoken>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `idoneidad` | `string` | Conditional | — | Número de idoneidade do advogado, de 1 a 10 dígitos. Alias: licenseNumber. Um dos dois é obrigatório. Example: `12345`. |
| `issueDate` | `string` | No | — | Data de emissão opcional em DD-MM-YYYY. Example: `01-02-2010`. |

### Example Query

```json
{
  "idoneidad": "12345",
  "issueDate": "01-02-2010"
}
```

### Sample Responses

#### 200 (Registro encontrado)

```json
{
  "data": {
    "idoneidad": "12345",
    "fullName": "JUAN PEREZ",
    "status": "IDONEO",
    "issueDate": "01-02-2010"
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
  "message": "idoneidad or licenseNumber is required."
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

A consulta de **idoneidade de advogado** lê o certificado da ordem panamenha pelo número. Envie `idoneidad` ou o alias `licenseNumber` com 1 a 10 dígitos. `issueDate` opcional usa `DD-MM-YYYY`. Sem número é 409 `MissingParameter`.

## O que a chamada devolve

- Número de idoneidade e nome
- `status`

## Casos de uso

- Confirme um advogado antes de uma petição.
- Cruze a data de emissão se a tiver.
- Rejeite uma idoneidade não numérica.

---

## Referência da API

### Notas

- Envie `idoneidad` ou `licenseNumber`.
- Só dígitos, de 1 a 10.
- Números desconhecidos são 404 `NotFound`.
- Envie um JWT Bearer no cabeçalho `Authorization`.
- O JSON de exemplo ilustra os campos. Uma chamada real devolve o registro dos valores enviados.
- Não envie um indicador de bypass de cache. Esta página documenta apenas os parâmetros de cliente.

---

## Sandbox

| Cenário | Parâmetros | Resultado |
| :--- | :--- | :--- |
| Registro na fonte | `idoneidad: "12345"` | 200 com o registro do advogado. |
| Valor obrigatório ausente | Omita `idoneidad` e `licenseNumber` | 409 MissingParameter. |
| Valor desconhecido | `idoneidad: "999999"` | 404 NotFound se o número for desconhecido. |

401 quando o token Bearer está ausente ou é rejeitado.

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/pa/lawyer/idoneidad
```

- Parâmetros de consulta: `idoneidad`, `issueDate`
