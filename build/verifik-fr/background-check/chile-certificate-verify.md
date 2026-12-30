# Vérification de certificat — Registro Civil (Chili)

> Vérifie un certificat du Registro Civil du Chili (SRCEI) avec folio et code de vérification via GET /v2/cl/registro-civil/certificado.
> Canonical docs: https://docs.verifik.co/verifik-fr/background-check/chile-certificate-verify/

### Endpoint

**GET** `https://api.verifik.co/v2/cl/registro-civil/certificado`

Vérifie un certificat du Registro Civil (SRCEI) avec le folio et le code de vérification (Código Verificador).

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `folio` | `string` | Yes | — | Folio du certificat (10–15 car.). Ex. : 50070080804. |
| `verificationCode` | `string` | Yes | — | Code de vérification. Ex. : 2aacbb9a636a. |

### Example Query

```json
{
  "folio": "50070080804",
  "verificationCode": "2aacbb9a636a"
}
```

### Sample Responses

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

## Référence de l'API

### Remarques

- `folio` : **10 à 15** caractères.
- En **mode sandbox** : `folio=50070080804`, `verificationCode=2aacbb9a636a` ; `folio=9004040100001` → **404**.

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/cl/registro-civil/certificado
```

- Paramètres de requête : `folio`, `verificationCode`
