# 🇨🇴 Colômbia — Detalhe de processo judicial

> Consulte detalhes de um processo na Colômbia pelo número (Rama Judicial).
> Canonical docs: https://docs.verifik.co/verifik-pt/legal/retrieve-details-of-a-legal-process-by-number/

### Endpoint

**GET** `https://api.verifik.co/v2/co/rama/proceso`

Inclua processNumber como último segmento do caminho. Normalmente o llaveProceso retornado em Processos judiciais.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `processNumber` | `string` | Yes | — | Parâmetro de rota (mín. 7 caracteres). |

### Sample Responses

#### 200

```json
{
  "data": {
    "processNumber": "18738473",
    "details": {},
    "subjects": [],
    "actions": []
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "August 30, 2022 1:26 PM"
  },
  "id": "ABC12"
}
```

#### 404

```json
{
  "code": "NotFound",
  "message": "Record not found."
}
```

#### 409

```json
{
  "code": "MissingParameter",
  "message": "\"processNumber\" length must be at least 7 characters long"
}
```

### Notas

- **`processNumber`** vai no **path** (o Explorer pode exibir como campo).
- **409** costuma indicar número ausente ou inválido.

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/co/rama/proceso
```

- Parâmetros de consulta: `processNumber`
