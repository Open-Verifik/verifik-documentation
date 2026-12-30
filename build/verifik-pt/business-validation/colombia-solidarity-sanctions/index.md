# Colômbia — Sanções do setor solidário

> Lê sanções da Supersolidaria para uma cooperativa ou pessoa. Uma ausência limpa é HTTP 200 com isSanctioned false.
> Canonical docs: https://docs.verifik.co/verifik-pt/business-validation/colombia-solidarity-sanctions/

### Endpoint

**GET** `https://api.verifik.co/v2/co/supersolidaria/sanciones`

Um acerto inclui sanctionsCount e matches. Uma ausência limpa é HTTP 200 com isSanctioned false.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <seutoken>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | `string` | Conditional | — | NIT ou número. Alias nit. Example: `900123456`. |
| `businessName` | `string` | Conditional | — | Nome. Alias companyName e fullName. Example: `EJEMPLO SAS`. |
| `documentType` | `string` | No | — | Opcional: NIT, CC, CE, PAS, TI. |

### Example Query

```json
{
  "documentNumber": "900555111",
  "businessName": "EJEMPLO SAS",
  "documentType": "NIT"
}
```

### Sample Responses

#### 200 (Registro encontrado)

```json
{
  "data": {
    "documentNumber": "900555111",
    "businessName": "COOPERATIVA EJEMPLO",
    "isSanctioned": true,
    "status": "SANCIONADO",
    "sanctionsCount": 1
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
  "message": "Either documentNumber/nit or businessName/fullName must be provided."
}
```

#### 200 (Sem correspondência)

```json
{
  "data": {
    "documentNumber": "800000111",
    "isSanctioned": false,
    "status": "SIN SANCIONES REGISTRADAS",
    "sanctionsCount": 0,
    "matches": []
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

A consulta de **sanções solidárias** lê o boletim de sancionados da Supersolidaria. Envie um número ou um nome. `isSanctioned` é true só se houver sanção. Uma ausência limpa é HTTP 200 com `isSanctioned` false, `sanctionsCount` 0 e estado `SIN SANCIONES REGISTRADAS`. Esta rota não responde 404 nessa ausência.

## O que a chamada devolve

- `isSanctioned` e `sanctionsCount`
- `status`
- `matches`

## Casos de uso

- Filtre uma cooperativa antes de financiá-la.
- Registre uma checagem limpa como 200.
- Busque por NIT ou pelo nome sancionado.

---

## Referência da API

### Notas

- Uma ausência limpa é HTTP 200 com `isSanctioned` false.
- Envie pelo menos um valor de busca.
- Não mapeie esse 200 para 404.
- Envie um JWT Bearer no cabeçalho `Authorization`.
- O JSON de exemplo ilustra os campos. Uma chamada real devolve o registro dos valores enviados.
- Não envie um indicador de bypass de cache. Esta página documenta apenas os parâmetros de cliente.

---

## Sandbox

| Cenário | Parâmetros | Resultado |
| :--- | :--- | :--- |
| Registro na fonte | `documentNumber: "900555111"` | 200 com isSanctioned true num acerto. |
| Valor obrigatório ausente | Omita o número e o nome | 409 se nenhum valor for enviado. |
| Valor desconhecido | `documentNumber: "800000111"` | 200 com isSanctioned false. A ausência limpa não é 404. |

401 quando o token Bearer está ausente ou é rejeitado.

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/co/supersolidaria/sanciones
```

- Parâmetros de consulta: `documentNumber`, `businessName`, `documentType`
