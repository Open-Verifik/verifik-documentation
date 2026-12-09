# Verificação de certificado — Registro Civil (Chile)

> Verifique um certificado do Registro Civil do Chile (SRCEI) com folio e código verificador via GET /v2/cl/registro-civil/certificado. Retorna metadados do PDF e antecedentes de registros de condenações quando disponíveis.
> Canonical docs: https://docs.verifik.co/verifik-pt/background-check/chile-certificate-verify/

## Referência da API

### Endpoint

```
GET https://api.verifik.co/v2/cl/registro-civil/certificado
```

Verifica um certificado do **Registro Civil (SRCEI)** usando o **folio** e o **código verificador** (`Código Verificador`).

### Cabeçalhos (Headers)

| Nome           | Valor              |
| -------------- | ------------------ |
| Accept         | `application/json` |
| Authorization  | `Bearer <token>`   |

### Parâmetros

| Nome                | Tipo   | Obrigatório | Descrição                                           |
| ------------------- | ------ | ----------- | --------------------------------------------------- |
| `folio`             | string | **Sim**     | Folio do certificado (10–15 car.). Ex.: `50070080804`. |
| `verificationCode`  | string | **Sim**     | Código verificador. Ex.: `2aacbb9a636a`.            |

### Requisição (Request)

#### JavaScript

```javascript
import axios from 'axios';

const { data } = await axios.get('https://api.verifik.co/v2/cl/registro-civil/certificado', {
  params: { folio: '50070080804', verificationCode: '2aacbb9a636a' },
  headers: { Accept: 'application/json', Authorization: 'Bearer <seu_token>' },
});
console.log(data);
```

#### Python

```python
import http.client

conn = http.client.HTTPSConnection("api.verifik.co")
headers = {"Accept": "application/json", "Authorization": "Bearer <seu_token>"}
conn.request("GET", "/v2/cl/registro-civil/certificado?folio=50070080804&verificationCode=2aacbb9a636a", headers=headers)
print(conn.getresponse().read().decode("utf-8"))
```

### Resposta (Response)

#### 200

```json
{
  "data": {
    "response": "Certificado verificado correctamente",
    "urlPDF": "https://www.registrocivil.cl/OficinaInternet/verificacion/sandbox-50070080804.pdf",
    "pdfBase64": "JVBERi0xLjMKJeLjz9MKMSAwIG9iago8PC9UeXBlL0NhdGFsb2cv...",
    "verificationCode": "2aacbb9a636a",
    "folio": "50070080804",
    "details": {
      "name": "JUAN CARLOS PEREZ GONZALEZ",
      "run": "12.345.678-9",
      "dateOfBirth": "15/08/1985",
      "registers": [
        {
          "register": "Registro General de Condenas",
          "run": "12.345.678-9",
          "fines": "No registra anotaciones"
        }
      ]
    }
  },
  "signature": {
    "dateTime": "June 23, 2026 10:00 AM",
    "message": "Certified by Verifik.co"
  }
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
  "message": "missing folio\n. missing verificationCode\n"
}
```

### Notas

- `folio`: **10 a 15** caracteres.
- Em **modo sandbox**: `folio=50070080804`, `verificationCode=2aacbb9a636a`; `folio=9004040100001` → **404**.
