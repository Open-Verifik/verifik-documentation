# Certificat de casier judiciaire (Argentine)

> Vérifie un certificat DNREC de casier judiciaire argentin avec le code de demande (Solicitud) et le code de sécurité (Cod. Segur.) du PDF via GET /v2/ar/dnrec/antecedentes.
> Canonical docs: https://docs.verifik.co/verifik-fr/background-check/argentina-certificate-verify/

### Endpoint

**GET** `https://api.verifik.co/v2/ar/dnrec/antecedentes`

Vérifie un certificat DNREC de casier judiciaire argentin à l'aide du code de demande (Solicitud) et du code de sécurité (Cod. Segur.) imprimés sur le PDF officiel.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `requestCode` | `string` | Yes | — | Code de demande (Solicitud). Ex. : 02118499487. |
| `securityCode` | `string` | Yes | — | Code de sécurité (Cod. Segur.). Ex. : 371488F861. |

### Example Query

```json
{
  "requestCode": "02118499487",
  "securityCode": "371488F861"
}
```

### Sample Responses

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

## Référence de l'API

### Remarques

- Les deux paramètres sont obligatoires ; sinon **409** `MissingParameter`.
- En **mode sandbox** : `requestCode=02118499487`, `securityCode=371488F861` ; `requestCode=90040401` → **404**.

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/ar/dnrec/antecedentes
```

- Paramètres de requête : `requestCode`, `securityCode`
