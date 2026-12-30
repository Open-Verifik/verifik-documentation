# Colômbia — PEP missões no exterior

> Filtre funcionários de missões e consulados da Colômbia no exterior.
> Canonical docs: https://docs.verifik.co/verifik-pt/background-check/colombia-pep-foreign-missions/

### Endpoint

**GET** `https://api.verifik.co/v2/co/pep/misiones-exterior`

Um acerto põe isPEP em true e isForeignMissionOfficial em true. Quem simplesmente não está neste diretório é HTTP 200 com isPEP false e matches vazio. Isso não é 404.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <seutoken>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `fullName` | `string` | Conditional | — | Nome. Basta sozinho. partyName, entityName ou country também são aceitos quando o diretório os tem. Example: `MARIA LOPEZ`. |
| `documentNumber` | `string` | Conditional | — | Identificador de 4 a 30 caracteres. Example: `80123456`. |
| `documentType` | `string` | No | — | Opcional: CC, NIT, CE, PAS, TI, CD. |

### Example Query

```json
{
  "fullName": "MARIA LOPEZ",
  "documentNumber": "80123456",
  "documentType": "CC"
}
```

### Sample Responses

#### 200 (Registro encontrado)

```json
{
  "data": {
    "fullName": "MARIA LOPEZ",
    "documentNumber": "80123456",
    "isPEP": true,
    "isForeignMissionOfficial": true,
    "matches": [
      {
        "fullName": "MARIA LOPEZ"
      }
    ]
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
  "message": "At least one search parameter (documentNumber, fullName, partyName, entityName, or country) must be provided."
}
```

#### 200 (Sem correspondência)

```json
{
  "data": {
    "fullName": "CLEAN NAME",
    "isPEP": false,
    "isForeignMissionOfficial": false,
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

Filtre funcionários de missões e consulados da Colômbia no exterior.

## O que a chamada devolve

- `isPEP`
- `isForeignMissionOfficial`
- `fullName` e `documentNumber`
- `matches` vazio numa ausência limpa

## Casos de uso

- Filtre um diretório PEP da Colômbia antes da admissão.
- Guarde quem não está listado como HTTP 200.
- Busque por nome ou por número.

---

## Referência da API

### Notas

- Uma ausência limpa é HTTP 200 com `isPEP` false.
- Envie pelo menos um valor de busca.
- Não mapeie esse 200 para 404.
- Envie um JWT Bearer no cabeçalho `Authorization`.
- O JSON de exemplo ilustra os campos. Uma chamada real devolve o registro dos valores enviados.
- Não envie um indicador de bypass de cache. Esta página documenta apenas os parâmetros de cliente.

---

## Sandbox

| Cenário | Parâmetros | Resultado |
| :--- | :--- | :--- |
| Registro na fonte | `fullName: "MARIA LOPEZ"` | 200 com isPEP true num acerto. |
| Valor obrigatório ausente | Omita todos os valores de busca | 409 se nenhum valor for enviado. |
| Valor desconhecido | `fullName: "CLEAN NAME"` | 200 com isPEP false. A ausência limpa não é 404. |

401 quando o token Bearer está ausente ou é rejeitado.

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/co/pep/misiones-exterior
```

- Parâmetros de consulta: `fullName`, `documentNumber`, `documentType`
