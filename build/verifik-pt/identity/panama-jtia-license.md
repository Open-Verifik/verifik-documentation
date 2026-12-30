# Panamá — Licença de engenharia e arquitetura (JTIA)

> Verifique uma licença de engenharia, arquitetura ou técnico na JTIA por cédula, licença ou nome.
> Canonical docs: https://docs.verifik.co/verifik-pt/identity/panama-jtia-license/

### Endpoint

**GET** `https://api.verifik.co/v2/pa/professional/jtia`

Um acerto inclui a cédula normalizada, o nome, a licença e o estado.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <seutoken>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | `string` | Conditional | — | Cédula panamenha, também como cedula. A API a normaliza (por exemplo 8-224-2444). |
| `licenseNumber` | `string` | Conditional | — | Idoneidade ou licença. Alias: idoneidad. Example: `JTIA-100`. |
| `fullName` | `string` | Conditional | — | Nome, de 3 a 160 caracteres. Basta sozinho. Example: `ANA RUIZ`. |

### Example Query

```json
{
  "documentNumber": "8-224-2444",
  "licenseNumber": "JTIA-100",
  "fullName": "ANA RUIZ"
}
```

### Sample Responses

#### 200 (Registro encontrado)

```json
{
  "data": {
    "documentNumber": "8-0224-02444",
    "fullName": "ANA RUIZ",
    "licenseNumber": "JTIA-100",
    "status": "IDONEO"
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
  "message": "One of cedula/documentNumber, idoneidad/licenseNumber, or fullName must be provided."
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

A consulta de **licença JTIA** lê a idoneidade de engenheiros, arquitetos e técnicos. Envie `documentNumber` (ou `cedula`), `licenseNumber` (ou `idoneidad`) ou `fullName`. Uma cédula que não se normaliza responde 409. Sem linha na junta é 404 `NotFound`.

## O que a chamada devolve

- Cédula normalizada
- `licenseNumber` e `fullName`
- `status`

## Casos de uso

- Verifique um engenheiro antes de um alvará.
- Busque por cédula se não tiver a licença.
- Busque por nome se só tiver o contrato.

---

## Referência da API

### Notas

- Envie uma cédula, uma licença ou um nome.
- Uma cédula com forma inválida é 409.
- Sem linha JTIA é 404 `NotFound`.
- Envie um JWT Bearer no cabeçalho `Authorization`.
- O JSON de exemplo ilustra os campos. Uma chamada real devolve o registro dos valores enviados.
- Não envie um indicador de bypass de cache. Esta página documenta apenas os parâmetros de cliente.

---

## Sandbox

| Cenário | Parâmetros | Resultado |
| :--- | :--- | :--- |
| Registro na fonte | `documentNumber: "8-224-2444"` | 200 com a cédula normalizada e a licença. |
| Valor obrigatório ausente | Omita cédula, licença e nome | 409 MissingParameter. |
| Valor desconhecido | `documentNumber: "1-1-1"` | 409 se a cédula não se normalizar, ou 404 se a JTIA não tiver linha. |

401 quando o token Bearer está ausente ou é rejeitado.

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/pa/professional/jtia
```

- Parâmetros de consulta: `documentNumber`, `licenseNumber`, `fullName`
