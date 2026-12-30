# Colômbia — Sistema integrado de informação societária (SIIS)

> Lê os registros SIIS da Supersociedades por NIT ou razão social. Uma sociedade fora do SIIS é HTTP 200 com found false.
> Canonical docs: https://docs.verifik.co/verifik-pt/business-validation/colombia-siis/

### Endpoint

**GET** `https://api.verifik.co/v2/co/supersociedades/siis`

Um registro inclui status, ciiu, endereço, financialSummary e filings. found false significa que a sociedade não está no SIIS. Ambos são HTTP 200.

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
| `businessName` | `string` | Conditional | — | Nome, de 2 a 200 caracteres. Alias companyName e fullName. Obrigatório sem número. Example: `INDUSTRIAS EJEMPLO SAS`. |
| `documentType` | `string` | No | — | Opcional: NIT, CC, CE, PAS ou TI. |

### Example Query

```json
{
  "documentNumber": "900673447",
  "businessName": "INDUSTRIAS EJEMPLO SAS",
  "documentType": "NIT"
}
```

### Sample Responses

#### 200 (Registro encontrado)

```json
{
  "data": {
    "documentNumber": "900673447",
    "businessName": "EJEMPLO SAS",
    "found": true,
    "status": "ACTIVA",
    "inLiquidationOrReorganization": false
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
    "found": false,
    "status": "NO REGISTRADA EN SIIS SUPERSOCIEDADES",
    "filings": []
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

A consulta **SIIS** lê os registros societários supervisionados pela Supersociedades. Envie um NIT ou uma razão social. `found` é true se houver registro e false se a sociedade simplesmente não estiver no SIIS. Essa ausência limpa é HTTP 200, com estado `NO REGISTRADA EN SIIS SUPERSOCIEDADES`. Use `inLiquidationOrReorganization` para um alerta concursal.

## O que a chamada devolve

- `found` e `inLiquidationOrReorganization`
- `ciiu`, setor e cidade
- `financialSummary` se houver registro
- `filings` — vazio numa ausência limpa

## Casos de uso

- Traga o último registro SIIS antes de estender crédito.
- Marque uma sociedade já em reorganização.
- Registre um fora-do-SIIS como 200, não como página ausente.

---

## Referência da API

### Notas

- Envie um NIT ou um nome.
- `found` false é uma ausência limpa bem-sucedida.
- Não mapeie esse corpo para HTTP 404.
- Envie um JWT Bearer no cabeçalho `Authorization`.
- O JSON de exemplo ilustra os campos. Uma chamada real devolve o registro dos valores enviados.
- Não envie um indicador de bypass de cache. Esta página documenta apenas os parâmetros de cliente.

---

## Sandbox

| Cenário | Parâmetros | Resultado |
| :--- | :--- | :--- |
| Registro na fonte | `documentNumber: "900673447"` | 200 e found é true num acerto. |
| Valor obrigatório ausente | Omita o número e o nome | 409 se nenhum valor for enviado. |
| Valor desconhecido | `documentNumber: "800000111"` | 200 e found é false numa ausência limpa. Isso não é 404. |

401 quando o token Bearer está ausente ou é rejeitado.

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/co/supersociedades/siis
```

- Parâmetros de consulta: `documentNumber`, `businessName`, `documentType`
