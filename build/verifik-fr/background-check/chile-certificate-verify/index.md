# Vérification de certificat — Registro Civil (Chili)

> Vérifie un certificat du Registro Civil du Chili (SRCEI) avec folio et code de vérification via GET /v2/cl/registro-civil/certificado.
> Canonical docs: https://docs.verifik.co/verifik-fr/background-check/chile-certificate-verify/

## Référence de l'API

### Endpoint

```
GET https://api.verifik.co/v2/cl/registro-civil/certificado
```

Vérifie un certificat du **Registro Civil (SRCEI)** avec le **folio** et le **code de vérification** (`Código Verificador`).

### En-têtes (Headers)

| Nom           | Valeur             |
| ------------- | ------------------ |
| Accept        | `application/json` |
| Authorization | `Bearer <token>`   |

### Paramètres

| Nom                | Type   | Requis  | Description                                           |
| ------------------ | ------ | ------- | ----------------------------------------------------- |
| `folio`            | string | **Oui** | Folio du certificat (10–15 car.). Ex. : `50070080804`. |
| `verificationCode` | string | **Oui** | Code de vérification. Ex. : `2aacbb9a636a`.           |

### Requête (Request)

#### JavaScript

```javascript
import axios from 'axios';

const { data } = await axios.get('https://api.verifik.co/v2/cl/registro-civil/certificado', {
  params: { folio: '50070080804', verificationCode: '2aacbb9a636a' },
  headers: { Accept: 'application/json', Authorization: 'Bearer <votre_token>' },
});
console.log(data);
```

#### Python

```python
import http.client

conn = http.client.HTTPSConnection("api.verifik.co")
headers = {"Accept": "application/json", "Authorization": "Bearer <votre_token>"}
conn.request("GET", "/v2/cl/registro-civil/certificado?folio=50070080804&verificationCode=2aacbb9a636a", headers=headers)
print(conn.getresponse().read().decode("utf-8"))
```

### Réponse (Response)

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

### Notes

- `folio` : **10 à 15** caractères.
- En **mode sandbox** : `folio=50070080804`, `verificationCode=2aacbb9a636a` ; `folio=9004040100001` → **404**.
