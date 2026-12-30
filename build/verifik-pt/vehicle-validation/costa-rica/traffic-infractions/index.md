# Costa Rica — Infrações de trânsito

> Lê multas COSEVI por uma placa da Costa Rica de 3 a 6 caracteres.
> Canonical docs: https://docs.verifik.co/verifik-pt/vehicle-validation/costa-rica/traffic-infractions/

### Endpoint

**GET** `https://api.verifik.co/v2/cr/traffic-infractions`

Um acerto inclui plate, totalRecords e infractions com série, número, data, estado, autoridade e valores.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <seutoken>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `plate` | `string` | Yes | — | Placa, de 3 a 6 caracteres, sem espaços. Uma placa ausente ou com tamanho errado responde com o código 409:invalid_params. Example: `123456`. |

### Example Query

```json
{
  "plate": "123456"
}
```

### Sample Responses

#### 200 (Registro encontrado)

```json
{
  "data": {
    "plate": "123456",
    "totalRecords": "1",
    "infractions": [
      {
        "series": "1996",
        "number": "12052",
        "plate": "123456",
        "status": "CANCELADA",
        "totalAmount": "2000.00"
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
  "code": "409:invalid_params",
  "message": "\"plate\" length must be at least 3 characters long"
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

A consulta de **infrações de trânsito da Costa Rica** lê multas COSEVI de uma placa. `plate` é obrigatória e deve ter de 3 a 6 caracteres. Uma falha de validação responde HTTP 409 com o código `409:invalid_params`, não `MissingParameter`. Uma placa sem multas é 404 `NotFound`.

## O que a chamada devolve

- `plate` e `totalRecords`
- `infractions[]` com estado e valores

## Casos de uso

- Revise multas antes de registrar um veículo.
- Rejeite uma placa que não tenha de 3 a 6 caracteres.
- Leia o valor total de cada multa.

---

## Referência da API

### Notas

- `plate` deve ter de 3 a 6 caracteres.
- Placas inválidas respondem com o código `409:invalid_params`.
- Sem multas para essa placa é 404 `NotFound`.
- Envie um JWT Bearer no cabeçalho `Authorization`.
- O JSON de exemplo ilustra os campos. Uma chamada real devolve o registro dos valores enviados.
- Não envie um indicador de bypass de cache. Esta página documenta apenas os parâmetros de cliente.

---

## Sandbox

| Cenário | Parâmetros | Resultado |
| :--- | :--- | :--- |
| Registro na fonte | `plate: "123456"` | 200 com infrações. |
| Valor obrigatório ausente | Omita `plate` | 409 com o código `409:invalid_params`. |
| Valor desconhecido | `plate: "ABC"` | 404 NotFound se o COSEVI não tiver multa. |

401 quando o token Bearer está ausente ou é rejeitado.

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/cr/traffic-infractions
```

- Parâmetros de consulta: `plate`
