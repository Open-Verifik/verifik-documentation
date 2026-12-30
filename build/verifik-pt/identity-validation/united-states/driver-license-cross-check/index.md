# Estados Unidos — Verificação cruzada do código de barras da carteira de motorista

> Autentique carteiras de motorista dos EUA comparando os dados decodificados do código de barras PDF417 AAMVA com o OCR da frente do cartão ou com os atributos de identidade declarados pelo usuário.
> Canonical docs: https://docs.verifik.co/verifik-pt/identity-validation/united-states/driver-license-cross-check/

### Endpoint

**POST** `https://api.verifik.co/v2/usa/driver-license/cross-check`

Compare os campos de identidade informados pelo usuário ou obtidos por OCR da frente com o conteúdo criptográfico e estruturado do código de barras AAMVA do verso.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `licenseNumber` | `string` | Yes | — | Número da carteira ou do documento impresso na frente do cartão (por exemplo, D1234567). |
| `firstName` | `string` | Yes | — | Nome da pessoa (por exemplo, JOHN). |
| `lastName` | `string` | Yes | — | Sobrenome da pessoa (por exemplo, DOE). |
| `backImage` | `string` | Conditional | — | Imagem codificada em base64 ou URL HTTPS pública do código de barras do verso. Obrigatória se rawBarcode for omitido. Example: `https://cdn.example.com/id-back-california.jpg`. |
| `rawBarcode` | `string` | Conditional | — | Conteúdo de texto bruto do código de barras PDF417 ANSI/AAMVA. Obrigatório se backImage for omitido. |
| `dateOfBirth` | `string` | No | — | Data de nascimento no formato YYYY-MM-DD (por exemplo, 1990-01-15). |
| `state` | `string` | No | — | Sigla de duas letras do estado dos EUA esperada (por exemplo, CA). |

### Example Request Body

```json
{
  "licenseNumber": "D1234567",
  "firstName": "JOHN",
  "lastName": "DOE",
  "dateOfBirth": "1990-01-15",
  "state": "CA",
  "backImage": "https://cdn.example.com/id-back-california.jpg"
}
```

### Sample Responses

#### 200 (Verified Match / Confirmed)

```json
{
  "data": {
    "verdict": "confirmed",
    "isAuthentic": true,
    "matchScore": 1,
    "fieldScores": {
      "licenseNumber": 1,
      "firstName": 1,
      "lastName": 1,
      "dateOfBirth": 1,
      "state": 1
    },
    "discrepancies": [],
    "barcodeData": {
      "iin": "636014",
      "issuerName": "California",
      "licenseNumber": "D1234567",
      "firstName": "JOHN",
      "lastName": "DOE",
      "dateOfBirth": "1990-01-15",
      "expirationDate": "2028-01-15",
      "isExpired": false,
      "isRealIdCompliant": true
    }
  },
  "signature": {
    "dateTime": "October 31, 2026 12:00 AM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 200 (Discrepancy / Tampering Suspected)

```json
{
  "data": {
    "verdict": "discrepancy",
    "isAuthentic": false,
    "matchScore": 0.65,
    "fieldScores": {
      "licenseNumber": 1,
      "firstName": 0.3,
      "lastName": 1,
      "dateOfBirth": 0,
      "state": 1
    },
    "discrepancies": [
      {
        "field": "dateOfBirth",
        "expected": "1990-01-15",
        "barcodeValue": "1985-06-20",
        "message": "Date of birth in barcode does not match input value."
      },
      {
        "field": "firstName",
        "expected": "JOHN",
        "barcodeValue": "JONATHAN",
        "message": "First name variation exceeds similarity threshold."
      }
    ],
    "barcodeData": {
      "iin": "636014",
      "issuerName": "California",
      "licenseNumber": "D1234567",
      "firstName": "JONATHAN",
      "lastName": "DOE",
      "dateOfBirth": "1985-06-20",
      "expirationDate": "2028-01-15",
      "isExpired": false,
      "isRealIdCompliant": true
    }
  },
  "signature": {
    "dateTime": "October 31, 2026 12:00 AM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 400 (Bad Request)

```json
{
  "code": "MissingParameter",
  "message": "licenseNumber, firstName, lastName, and either backImage or rawBarcode are required."
}
```

#### 500 (Internal Server Error)

```json
{
  "code": "InternalServerError",
  "message": "An error occurred while cross-referencing document fields. Please retry."
}
```

A **API de verificação cruzada de carteiras de motorista dos Estados Unidos** combate a fraude em documentos físicos e a criação de identidades sintéticas ao correlacionar matematicamente os dados da frente do documento com o código de barras 2D PDF417 AAMVA codificado no verso.

Em esquemas de fraude de identidade, os fraudadores costumam alterar o texto ou a foto da frente e deixar intacto o código de barras do verso, ou fabricar códigos de barras que não correspondem. Este serviço compara, subcampo a subcampo, número da carteira, nome completo, data de nascimento, jurisdição emissora e data de validade, gerando pontuações determinísticas de correspondência por campo, alertas de divergência e um veredito geral de autenticidade.

---

## Referência da API

### Notas

- **Defesa contra fraude e adulteração:** os fraudadores costumam alterar os dados da frente do cartão (como nomes ou ano de nascimento, para burlar restrições de idade) com softwares de edição de imagem, sem recodificar o complexo código de barras 2D do verso. A verificação cruzada detecta 100% dessas alterações feitas apenas na frente.
- **Classificação dos vereditos:** a propriedade `verdict` assume `"confirmed"` quando todos os campos críticos atingem limites de alta confiança, `"discrepancy"` quando um ou mais campos-chave divergem, ou `"invalid_barcode"` se o conteúdo do código de barras do verso estiver malformado ou ilegível.
- **Pontuação determinística por campo:** `fieldScores` fornece valores de confiança detalhados, de `0.0` (divergência total) a `1.0` (correspondência canônica exata), para cada identificador comparado.

---

## Testes no sandbox

Use os seguintes parâmetros de teste no modo Sandbox para simular cada cenário de resposta sem consumir créditos de produção:

| Cenário | Parâmetros a enviar | Status HTTP e resultado esperados |
| :--- | :--- | :--- |
| **Correspondência autêntica confirmada** | `licenseNumber: "D1234567"`, `firstName: "JOHN"`, `lastName: "DOE"`, `dateOfBirth: "1990-01-15"`, `state: "CA"` | `200 OK` — `verdict: "confirmed"`, `isAuthentic: true`, `matchScore: 1`, `discrepancies: []` |
| **Divergência: adulterado / falsificado** | `licenseNumber: "TAMPERED999"`, `firstName: "JOHN"`, `lastName: "DOE"`, `state: "CA"` | `200 OK` — `verdict: "mismatch"`, `isAuthentic: false`, `discrepancies: ["licenseNumber"]` |
| **Código de barras ilegível** | `licenseNumber: "UNREADABLE"` | `404 Not Found` — `code: "NotFound"`, `message: "unreadable_barcode"` |
| **Parâmetros ausentes** | Omita os campos obrigatórios da frente ou do código de barras | `409 Conflict` — `code: "MissingParameter"` |

Referência Markdown em texto simples

### Endpoint

```
POST https://api.verifik.co/v2/usa/driver-license/cross-check
```

- Parâmetros do corpo: `licenseNumber`, `firstName`, `lastName`, `backImage`, `rawBarcode`, `dateOfBirth`, `state`
