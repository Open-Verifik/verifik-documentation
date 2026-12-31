# LATAM — Score unificado de educação e licença

> Pontua graus e licenças profissionais de Colômbia, Peru, Panamá, México ou Chile. country é obrigatório mais uma identidade.
> Canonical docs: https://docs.verifik.co/verifik-pt/identity/latam-education-score/

### Endpoint

**GET** `https://api.verifik.co/v2/score/education`

A resposta inclui educationScore de 0 a 100, educationTier, highestLevel, hasActiveLicense, hasSanctions e credentials.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <seutoken>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `country` | `string` | Yes | — | Obrigatório. CO, PE, PA, MX, CL, ou o nome em inglês COLOMBIA, PERU, PANAMA, MEXICO, CHILE. |
| `documentNumber` | `string` | Conditional | — | Uma identidade é obrigatória: este número, licenseNumber, fullName, ou firstName e lastName juntos. Example: `80123456`. |
| `licenseNumber` | `string` | Conditional | — | Licença profissional. Conta como a identidade obrigatória. Example: `AN205-27910`. |
| `fullName` | `string` | Conditional | — | Nome completo. Conta como a identidade obrigatória. Example: `ANA PEREZ`. |

### Example Query

```json
{
  "country": "CO",
  "documentNumber": "80123456",
  "licenseNumber": "AN205-27910",
  "fullName": "ANA PEREZ"
}
```

### Sample Responses

#### 200 (Registro encontrado)

```json
{
  "data": {
    "country": "CO",
    "documentNumber": "80123456",
    "educationScore": 70,
    "educationTier": "LICENSED_PROFESSIONAL",
    "highestLevel": "UNIVERSITY",
    "hasActiveLicense": true,
    "totalCredentials": 1,
    "credentials": []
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
  "validationError": "At least one of documentNumber, licenseNumber, fullName, or (firstName + lastName) is required"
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

O **score de educação** junta graus universitários e licenças profissionais num pontuação para `CO`, `PE`, `PA`, `MX` ou `CL` (nomes de país em inglês são aceitos). `country` é obrigatório. Também deve enviar uma identidade: `documentNumber`, `licenseNumber`, `fullName`, ou `firstName` e `lastName`. Um 409 traz `{ "validationError": "..." }`, não `MissingParameter`. Um país não suportado também é 409.

## O que a chamada devolve

- `educationScore` e `educationTier`
- `highestLevel` e `hasActiveLicense`
- `credentials` e `checkedSources`

## Casos de uso

- Ordene uma contratação entre fontes de grau e licença.
- Exija um país antes de pontuar.
- Leia sanções como uma redução do score.

---

## Referência da API

### Notas

- `country` é obrigatório.
- O 409 usa `validationError`, não `MissingParameter`.
- Os países suportados são CO, PE, PA, MX e CL.
- Envie um JWT Bearer no cabeçalho `Authorization`.
- O JSON de exemplo ilustra os campos. Uma chamada real devolve o registro dos valores enviados.
- Não envie um indicador de bypass de cache. Esta página documenta apenas os parâmetros de cliente.

---

## Sandbox

| Cenário | Parâmetros | Resultado |
| :--- | :--- | :--- |
| Registro na fonte | `country: "CO"`, `documentNumber: "80123456"` | 200 com educationScore e nível. |
| Valor obrigatório ausente | Omita `country` | 409 `{ validationError }` se faltar country ou a identidade. |
| Valor desconhecido | `country: "US"`, `documentNumber: "1"` | 409 se o código do país não for suportado. |

401 quando o token Bearer está ausente ou é rejeitado.

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/score/education
```

- Parâmetros de consulta: `country`, `documentNumber`, `licenseNumber`, `fullName`
