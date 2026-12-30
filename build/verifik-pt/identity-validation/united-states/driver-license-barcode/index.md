# Estados Unidos — Código de barras da carteira de motorista (AAMVA PDF417)

> Interprete e valide códigos de barras PDF417 de carteiras de motorista dos EUA conforme os padrões AAMVA, a partir de strings brutas do código de barras ou de imagens do verso do documento.
> Canonical docs: https://docs.verifik.co/verifik-pt/identity-validation/united-states/driver-license-barcode/

### Endpoint

**POST** `https://api.verifik.co/v2/usa/driver-license/barcode`

Interprete e extraia dados de identidade estruturados do conteúdo ou da imagem do código de barras no verso de uma carteira de motorista dos EUA.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `rawBarcode` | `string` | Conditional | — | String de texto PDF417 ANSI/AAMVA bruta, obtida por um leitor físico de código de barras 2D ou SDK do cliente. Obrigatória se backImage for omitido. |
| `backImage` | `string` | Conditional | — | String de imagem codificada em base64 ou URL HTTPS pública do verso da carteira de motorista. Obrigatória se rawBarcode for omitido. Example: `https://cdn.example.com/id-back-california.jpg`. |
| `licenseNumber` | `string` | No | — | Número esperado da carteira de motorista, para confirmar a correspondência durante a interpretação. |
| `state` | `string` | No | — | Sigla postal de duas letras do estado dos EUA esperada (por exemplo, CA, FL, NY, TX). |

### Example Request Body

```json
{
  "backImage": "https://cdn.example.com/id-back-california.jpg",
  "state": "CA"
}
```

### Sample Responses

#### 200 (Barcode Decoded Successfully)

```json
{
  "data": {
    "iin": "636014",
    "issuerName": "California",
    "state": "CA",
    "licenseNumber": "D1234567",
    "firstName": "JOHN",
    "middleName": "QUINCY",
    "lastName": "PUBLIC",
    "dateOfBirth": "1990-01-15",
    "age": 36,
    "expirationDate": "2028-01-15",
    "issueDate": "2023-01-15",
    "isExpired": false,
    "isRealIdCompliant": true,
    "address": {
      "street": "123 EL CAMINO REAL",
      "city": "SACRAMENTO",
      "state": "CA",
      "postalCode": "95814"
    },
    "licenseClass": "C",
    "endorsements": "NONE",
    "restrictions": "NONE",
    "sex": "M",
    "height": "5-10",
    "eyeColor": "BRO",
    "rawAamva": {
      "DCA": "C",
      "DCB": "NONE",
      "DCD": "NONE",
      "DBA": "20280115",
      "DCS": "PUBLIC",
      "DAC": "JOHN",
      "DAD": "QUINCY",
      "DBD": "20230115",
      "DBB": "19900115",
      "DBC": "1",
      "DAY": "BRO",
      "DAU": "070 in",
      "DAG": "123 EL CAMINO REAL",
      "DAI": "SACRAMENTO",
      "DAJ": "CA",
      "DAK": "958140000",
      "DAQ": "D1234567"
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
  "message": "Either rawBarcode or backImage must be provided."
}
```

#### 422 (Unprocessable Entity)

```json
{
  "code": "UnreadableBarcode",
  "message": "Could not detect or decode a valid AAMVA PDF417 barcode from the provided image. Please ensure sufficient lighting and focus."
}
```

#### 500 (Internal Server Error)

```json
{
  "code": "InternalServerError",
  "message": "An error occurred while processing the barcode data. Please retry."
}
```

A **API de código de barras de carteiras de motorista dos Estados Unidos** decodifica, padroniza e valida o código de barras bidimensional PDF417 presente no verso das carteiras de motorista e de identidade emitidas pelos 50 estados dos EUA, pelo Distrito de Colúmbia e pelos territórios dos EUA.

Projetada para atender ao Card Design Standard (CDS) da American Association of Motor Vehicle Administrators (**AAMVA**), a API extrai dados demográficos, identificadores do documento, datas de validade, indicadores de conformidade com o REAL ID e subarquivos de dados legíveis por máquina, a partir da saída bruta do leitor ou de imagens de câmera.

---

## Referência da API

### Notas

- **AAMVA Issuer Identification Number (IIN):** o prefixo numérico de 6 dígitos identifica a jurisdição emissora (por exemplo, `636014` indica a Califórnia, `636010` a Flórida e `636001` Nova York) segundo os padrões oficiais de administração de veículos.
- **Verificação REAL ID:** documentos com `isRealIdCompliant: true` atendem aos padrões legais federais do REAL ID Act para embarque em voos domésticos e acesso a prédios federais.
- **Cálculo de idade e validade:** o endpoint calcula automaticamente a idade da pessoa a partir da data de nascimento decodificada e determina em tempo real o booleano `isExpired` em relação à data UTC atual.

---

## Testes no sandbox

Use os seguintes parâmetros de teste no modo Sandbox para simular cada cenário de resposta sem consumir créditos de produção:

| Cenário | Parâmetros a enviar | Status HTTP e resultado esperados |
| :--- | :--- | :--- |
| **Código de barras REAL ID válido da Califórnia** | `licenseNumber: "D1234567"`, `state: "CA"` (ou `rawBarcode` de exemplo) | `200 OK` — `verdict: "decoded"`, `firstName: "JOHN"`, `lastName: "DOE"`, `iin: "636014"`, `issuerName: "California"`, `isRealIdCompliant: true` |
| **Código de barras ilegível / inválido** | `licenseNumber: "UNREADABLE"` or `rawBarcode: "INVALID"` | `404 Not Found` — `code: "NotFound"`, `message: "unreadable_barcode"` |
| **Parâmetros ausentes** | Omita `rawBarcode`, `backImage` e `licenseNumber` | `409 Conflict` — `code: "MissingParameter"` |

Referência Markdown em texto simples

### Endpoint

```
POST https://api.verifik.co/v2/usa/driver-license/barcode
```

- Parâmetros do corpo: `rawBarcode`, `backImage`, `licenseNumber`, `state`
