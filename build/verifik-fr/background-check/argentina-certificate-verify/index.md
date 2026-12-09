# Certificat de casier judiciaire (Argentine)

> Vérifie un certificat DNREC de casier judiciaire argentin avec le code de demande (Solicitud) et le code de sécurité (Cod. Segur.) du PDF via GET /v2/ar/dnrec/antecedentes.
> Canonical docs: https://docs.verifik.co/verifik-fr/background-check/argentina-certificate-verify/

## Référence de l'API

### Endpoint

```
GET https://api.verifik.co/v2/ar/dnrec/antecedentes
```

Vérifie un certificat **DNREC** de casier judiciaire argentin à l'aide du **code de demande** (`Solicitud`) et du **code de sécurité** (`Cod. Segur.`) imprimés sur le PDF officiel.

### En-têtes (Headers)

| Nom           | Valeur             |
| ------------- | ------------------ |
| Accept        | `application/json` |
| Authorization | `Bearer <token>`   |

### Paramètres

| Nom            | Type   | Requis  | Description                                              |
| -------------- | ------ | ------- | -------------------------------------------------------- |
| `requestCode`  | string | **Oui** | Code de demande (`Solicitud`). Ex. : `02118499487`.      |
| `securityCode` | string | **Oui** | Code de sécurité (`Cod. Segur.`). Ex. : `371488F861`.    |

### Requête (Request)

#### JavaScript

```javascript
import axios from 'axios';

const options = {
  method: 'GET',
  url: 'https://api.verifik.co/v2/ar/dnrec/antecedentes',
  params: { requestCode: '02118499487', securityCode: '371488F861' },
  headers: { Accept: 'application/json', Authorization: 'Bearer <votre_token>' },
};

const { data } = await axios.request(options);
console.log(data);
```

#### Python

```python
import http.client

conn = http.client.HTTPSConnection("api.verifik.co")
headers = {"Accept": "application/json", "Authorization": "Bearer <votre_token>"}
conn.request("GET", "/v2/ar/dnrec/antecedentes?requestCode=02118499487&securityCode=371488F861", headers=headers)
print(conn.getresponse().read().decode("utf-8"))
```

### Réponse (Response)

#### 200

```json
{
  "data": {
    "urlPDF": "https://www.dnrec.jus.gov.ar/ConsultaCAP/Certificado.aspx?solic=02118499487&segur=371488F861",
    "pdfBase64": "JVBERi0xLjMKJeLjz9MKMSAwIG9iago8PC9UeXBlL0NhdGFsb2cv...",
    "requestCode": "02118499487",
    "securityCode": "371488F861",
    "details": {
      "name": "MARIA ELENA LOPEZ",
      "dni": "27123456",
      "dateOfBirth": "15/03/1985",
      "nationality": "ARGENTINA",
      "procedureCode": "DNREC01",
      "issueDate": "10 de junio de 2024",
      "criminalRecordStatement": "No registra antecedentes penales a informar por esta Reparticion"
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
  "message": "missing requestCode\n. missing securityCode\n"
}
```

### Notes

- Les deux paramètres sont obligatoires ; sinon **409** `MissingParameter`.
- En **mode sandbox** : `requestCode=02118499487`, `securityCode=371488F861` ; `requestCode=90040401` → **404**.
