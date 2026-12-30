# Colômbia — Licença de segurança e saúde no trabalho (SST)

> Lê licenças de segurança e saúde no trabalho e carnês técnicos da Colômbia pelo número de identidade.
> Canonical docs: https://docs.verifik.co/verifik-pt/identity/colombia-sst-license/

### Endpoint

**GET** `https://api.verifik.co/v2/co/sst/licencia`

A resposta inclui fullName, profession, totalLicenses e licenses. Sem licença nem carnê é 404 NotFound.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <seutoken>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | `string` | Yes | — | Número de identidade colombiano, de 5 a 15 caracteres, para ler licenças SST e carnês técnicos. Example: `52111222`. |

### Example Query

```json
{
  "documentNumber": "52111222"
}
```

### Sample Responses

#### 200 (Registro encontrado)

```json
{
  "data": {
    "documentType": "CC",
    "documentNumber": "52111222",
    "fullName": "PEDRO DIAZ",
    "profession": "SEGURIDAD Y SALUD EN EL TRABAJO (SST)",
    "status": "VIGENTE",
    "isRegistered": true,
    "totalLicenses": 1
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

A consulta de **licença SST** lê licenças de segurança no trabalho e carnês de aplicador técnico para um número de identidade colombiano. `documentNumber` é obrigatório. Um acerto lista cada licença com tipo, resolução ou número do carnê e data.

## O que a chamada devolve

- `licenses[]` com `licenseType`, resolução ou número do carnê e `issueDate`
- `totalLicenses`
- `status` e `isRegistered`

## Casos de uso

- Revise a licença SST antes de um contratado entrar na obra.
- Veja a licença de pessoa natural e o carnê técnico.
- Guarde o número da resolução no dossiê do fornecedor.

---

## Referência da API

### Notas

- `documentNumber` é obrigatório.
- Uma identidade sem licença SST nem carnê técnico é HTTP 404.
- `documentType` opcional aceita `CC`, `CE`, `TI`, `PEP` ou `PPT`.
- Envie um JWT Bearer no cabeçalho `Authorization`.
- O JSON de exemplo ilustra os campos. Uma chamada real devolve o registro dos valores enviados.
- Não envie um indicador de bypass de cache. Esta página documenta apenas os parâmetros de cliente.

---

## Sandbox

| Cenário | Parâmetros | Resultado |
| :--- | :--- | :--- |
| Registro na fonte | `documentNumber: "52111222"` | 200 com uma ou mais licenças. |
| Valor obrigatório ausente | Omita `documentNumber` | 409 MissingParameter. |
| Valor desconhecido | `documentNumber: "000000000"` | 404 NotFound se nenhuma fonte tiver linha. |

401 quando o token Bearer está ausente ou é rejeitado.

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/co/sst/licencia
```

- Parâmetros de consulta: `documentNumber`
