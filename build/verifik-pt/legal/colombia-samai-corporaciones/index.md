# Colômbia — Corporações SAMAI

> Liste os códigos de corporação SAMAI usados para buscar casos administrativos.
> Canonical docs: https://docs.verifik.co/verifik-pt/legal/colombia-samai-corporaciones/

### Endpoint

**GET** `https://api.verifik.co/v2/co/samai/corporaciones`

Sem parâmetros de consulta. Use um código devolvido na busca de processos SAMAI.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Sample Responses

#### 200

Catálogo de corporações.

```json
{
  "data": [
    {
      "code": "1100103",
      "name": "Consejo de Estado"
    }
  ],
  "signature": {
    "dateTime": "January 2, 2027 8:00 AM",
    "message": "Certified by Verifik.co"
  },
  "id": "DOC12"
}
```

#### 409 fonte

Fonte indisponível.

```json
{
  "code": "Conflict",
  "message": "source_unavailable"
}
```

#### 402 créditos

Créditos insuficientes.

```json
{
  "code": "PaymentRequired",
  "message": "insufficient_credits"
}
```

Este endpoint devolve o catálogo de corporações SAMAI como `code` e `name`. Envie `code` como `corporacion` na [busca de processos SAMAI](/verifik-pt/legal/colombia-samai-procesos).

Consultas reais custam **$0.10** quando a busca é bem-sucedida. Falhas e resultados não encontrados não são cobrados.

### Endpoint

```http
GET https://api.verifik.co/v2/co/samai/corporaciones
```

O catálogo é um array. Um catálogo vazio ainda é uma resposta bem-sucedida se a fonte não devolver linhas.

### Cabeçalhos

| Parâmetro | Valor | Descrição |
| --- | --- | --- |
| Accept | `application/json` | Formato da resposta. |
| Authorization | `Bearer <token>` | JWT do cliente. |

### Parâmetros

| Parâmetro | Tipo | Obrigatório | Descrição | Exemplo |
| --- | --- | --- | --- | --- |
| — | — | Não | Sem parâmetros. | — |

### Requisição

#### Node.js

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v2/co/samai/corporaciones", {
	headers: {
		Accept: "application/json",
		Authorization: `Bearer ${process.env.VERIFIK_TOKEN}`,
	},
});
console.log(data);
```

#### Python

```python
import os, requests

url = "https://api.verifik.co/v2/co/samai/corporaciones"
params = None
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
r = requests.get(url, headers=headers, params=params)
print(r.json())
```

#### cURL

```bash
curl -sS -X GET "https://api.verifik.co/v2/co/samai/corporaciones" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer $VERIFIK_TOKEN"
```

### Resposta

#### 200

```json
{
  "data": [
    {
      "code": "1100103",
      "name": "Consejo de Estado"
    }
  ],
  "signature": {
    "dateTime": "January 2, 2027 8:00 AM",
    "message": "Certified by Verifik.co"
  },
  "id": "DOC12"
}
```

#### 409 fonte

```json
{
  "code": "Conflict",
  "message": "source_unavailable"
}
```

#### 402 créditos

```json
{
  "code": "PaymentRequired",
  "message": "insufficient_credits"
}
```

## Sandbox

Um token de sandbox devolve o exemplo abaixo e não desconta créditos. A validação da solicitação continua valendo.

O sandbox devolve uma corporação de exemplo: `1100103` / `Consejo de Estado`.

### Observações

- Não há parâmetros de consulta.
- Preço: $0.10 por consulta real bem-sucedida.
- Use o código na [busca de processos SAMAI](/verifik-pt/legal/colombia-samai-procesos).
