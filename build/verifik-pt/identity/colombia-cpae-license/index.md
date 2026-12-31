# Colômbia — Matrícula de administração de empresas (CPAE)

> Consulte o cartão profissional de administração de empresas no CPAE pelo número de identidade.
> Canonical docs: https://docs.verifik.co/verifik-pt/identity/colombia-cpae-license/

### Endpoint

**GET** `https://api.verifik.co/v2/co/cpae`

A resposta inclui fullName, profession, entity, status, isRegistered e isActive. Um número desconhecido é 404 NotFound.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <seutoken>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | `string` | Yes | — | Número de identidade colombiano, de 5 a 15 caracteres. documentType pode ser CC, CE, TI, PEP ou PPT. Example: `80123456`. |

### Example Query

```json
{
  "documentType": "CC",
  "documentNumber": "52987654"
}
```

### Sample Responses

#### 200 (Registro encontrado)

```json
{
  "data": {
    "documentType": "CC",
    "documentNumber": "52987654",
    "fullName": "CARLOS RUIZ",
    "profession": "ADMINISTRACION DE EMPRESAS",
    "entity": "CONSEJO PROFESIONAL DE ADMINISTRACION DE EMPRESAS (CPAE)",
    "status": "VIGENTE",
    "isRegistered": true,
    "isActive": true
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
  "message": "\"documentNumber\" is required"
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

A consulta de **licença CPAE** lê o Consejo Profesional de Administración de Empresas. `documentNumber` é obrigatório. `documentType` opcional aceita `CC`, `CE`, `TI`, `PEP` ou `PPT`. Um acerto devolve o nome, a profissão e se o cartão está registrado e ativo.

## O que a chamada devolve

- `fullName` e `profession`
- `entity` — CPAE
- `status`, `isRegistered` e `isActive`

## Casos de uso

- Revise o cartão de administração na contratação.
- Confirme que o cartão segue ativo.
- Guarde o texto da profissão do CPAE no dossiê KYC.

---

## Referência da API

### Notas

- `documentNumber` é obrigatório.
- O CPAE responde 404 se o número não tiver cartão profissional.
- Não envie um nome no lugar do número do documento.
- Envie um JWT Bearer no cabeçalho `Authorization`.
- O JSON de exemplo ilustra os campos. Uma chamada real devolve o registro dos valores enviados.
- Não envie um indicador de bypass de cache. Esta página documenta apenas os parâmetros de cliente.

---

## Sandbox

| Cenário | Parâmetros | Resultado |
| :--- | :--- | :--- |
| Registro na fonte | `documentNumber: "52987654"` | 200 com profissão e bandeira ativa. |
| Valor obrigatório ausente | Omita `documentNumber` | 409 MissingParameter. |
| Valor desconhecido | `documentNumber: "000000000"` | 404 NotFound se o CPAE não tiver cartão. |

401 quando o token Bearer está ausente ou é rejeitado.

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/co/cpae
```

- Parâmetros de consulta: `documentNumber`
