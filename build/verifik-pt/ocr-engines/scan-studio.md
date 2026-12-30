# Scan Studio

> O Scan Studio oferece uma solução simples e eficiente para extrair informações essenciais de documentos digitalizados por meio de tecnologia de ponta de reconhecimento óptico de caracteres (OCR). Com OCR avançado, o Scan Studio extrai e interpreta com precisão dados de uma grande variedade de documentos digitalizados e entrega as informações extraídas como texto OCR estruturado, acompanhado dos rótulos correspondentes para facilitar a integração e o uso.
> Canonical docs: https://docs.verifik.co/verifik-pt/ocr-engines/scan-studio/

> **WARNING: Descontinuado — Migre para o Scan Agent**
**O Scan Studio foi descontinuado e substituído pelo [Scan Agent](/verifik-pt/ocr-engines/scan-agent) (`POST /v2/ocr/scan-agent`).** Novas integrações devem usar o **Scan Agent** para obter maior precisão global em documentos, verificações cruzadas nativas de MRZ e do código de barras PDF417 colombiano e integração simples com SmartScan e Vivacidade de documentos.

### Endpoint

**POST** `https://api.verifik.co/v3/ocr/scan-studio`

Endpoint legado de OCR do Scan Studio. Para todas as novas integrações, use o Scan Agent (POST /v2/ocr/scan-agent).

- Descontinuado — Use o Scan Agent
- Campos normalizados e pontuações de confiança
- v2 descontinuada (remoção em 25 de novembro de 2026)

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `image` | `string` | Yes | — | Imagem codificada em Base64 ou URL HTTPS onde a imagem do documento está hospedada. Example: `/9j/4AAQSkZJRgABAQEASA....AAD/4gIoS=`. |
| `documentType` | `string` | Yes | — | The document type to extract structured OCR fields from. Supported values: `CC`, `RUT`, `PA`, `ENSAPA`, `DNI`, `CCVE`, `RIFVE`, `TLCC`. Values: `CC`, `RUT`, `PA`, `ENSAPA`, `DNI`, `CCVE`, `RIFVE`, `TLCC`. |

### Example Request Body

```json
{
  "image": "/9j/4AAQSkZJRgABAQEASA....AAD/4gIoS=",
  "documentType": "CCVE"
}
```

### Sample Responses

#### 200 OK (v3)

Extração de OCR v3 estruturada com valores normalizados, polígonos delimitadores e confiança por campo.

```json
{
  "data": {
    "age": "39",
    "client": "68f18d25aafc7dbd2a0bd416",
    "country": "Venezuela",
    "documentCategory": "ID",
    "documentNumber": "18.016.774",
    "documentType": "CCVE",
    "firstNameMatchPercentage": 0,
    "fullNameMatchPercentage": 0,
    "gender": "Male",
    "imageValidated": false,
    "infoValidationSupported": true,
    "inputMethod": "NOT_SET",
    "lastNameMatchPercentage": 0,
    "namesMatch": false,
    "nationality": "VENEZOLANO",
    "OCRExtraction": {
      "details": {
        "fields": [
          {
            "id": "0",
            "type": "civilStatus",
            "mentionText": "SOLTERO",
            "confidence": 0.999997,
            "textAnchor": {
              "textSegments": [
                {
                  "startIndex": "167",
                  "endIndex": "174"
                }
              ]
            },
            "pageAnchor": {
              "pageRefs": [
                {
                  "boundingPoly": {
                    "normalizedVertices": [
                      {
                        "x": 0.45555556,
                        "y": 0.57798165
                      },
                      {
                        "x": 0.54444444,
                        "y": 0.57798165
                      },
                      {
                        "x": 0.54444444,
                        "y": 0.603211
                      },
                      {
                        "x": 0.45555556,
                        "y": 0.603211
                      }
                    ]
                  }
                }
              ]
            }
          },
          {
            "id": "1",
            "type": "dateOfBirth",
            "mentionText": "15/02/1986",
            "confidence": 0.9999982,
            "normalizedValue": {
              "text": "1986-02-15",
              "dateValue": {
                "year": 1986,
                "month": 2,
                "day": 15
              }
            }
          },
          {
            "id": "2",
            "type": "documentNumber",
            "mentionText": "18.016.774",
            "confidence": 0.99998796
          },
          {
            "id": "5",
            "type": "firstName",
            "mentionText": "JOSE DEL CARMEN",
            "confidence": 0.999974
          },
          {
            "id": "8",
            "type": "lastName",
            "mentionText": "TOVAR RATTIA",
            "confidence": 0.99997365
          },
          {
            "id": "9",
            "type": "nationality",
            "mentionText": "VENEZOLANO",
            "confidence": 0.9999981
          }
        ]
      },
      "documentType": "CCVE",
      "civilStatus": "SOLTERO",
      "gender": "Male",
      "dateOfBirth": "15/02/1986",
      "age": 39,
      "documentNumber": "18.016.774",
      "expeditionDate": "22/02/2023",
      "expireDate": "02/2033",
      "firstName": "JOSE DEL CARMEN",
      "fullName": "JOSE DEL CARMEN TOVAR RATTIA",
      "issuingOffice": "117",
      "lastName": "TOVAR RATTIA",
      "nationality": "VENEZOLANO",
      "country": "Venezuela",
      "category": "ID"
    },
    "requiresBackSide": false,
    "scoreValidated": false,
    "status": "ACTIVE_BUT_UNVERIFIED",
    "type": "ocr",
    "url": "https://cdn.verifik.co/ocr/68f18d25aafc7dbd2a0bd416/1761260917592-png",
    "validationMethod": "SCAN_STUDIO",
    "_id": "68fab57f46bb6a2e90510c8b",
    "updatedAt": "2025-10-23T23:08:47.863Z",
    "createdAt": "2025-10-23T23:08:47.863Z",
    "__v": 0
  },
  "signature": {
    "dateTime": "October 23, 2025 11:08 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "GR48F"
}
```

#### 400 Invalid Request

Payload da requisição malformado ou imagem ilegível.

```json
{
  "error": "Invalid request"
}
```

#### 409 Invalid Document Type

documentType está ausente ou não consta na lista de valores aceitos.

```json
{
  "code": "MissingParameter",
  "message": "documentType must be one of: [CC,RUT,PA,ENSAPA,DNI,CCVE,RIFVE,TLCC]"
}
```

> **WARNING: Aviso de descontinuação**
**A versão 2 da API do Scan Studio foi descontinuada e será removida em 25 de novembro de 2026.** Migre para o novo endpoint v3 (`POST https://api.verifik.co/v3/ocr/scan-studio`) para continuar com suporte e recursos aprimorados.

## Principais diferenças entre v2 e v3

| Recurso | Versão 2 | Versão 3 |
|---------|-----------|-----------|
| **Estrutura dos campos** | Campos organizados no objeto `fields` com `kind`, `value`, `content`, `confidence` | Campos organizados em array com `type`, `mentionText`, `confidence`, `textAnchor`, `pageAnchor` |
| **Regiões delimitadoras** | Usa coordenadas `polygon` com valores absolutos em pixels | Usa `normalizedVertices` com coordenadas relativas (0–1) |
| **Pontuações de confiança** | Uma única confiança por campo | Pontuação de confiança aprimorada e mais precisa |
| **Campos adicionais** | Campos básicos do documento | Campos adicionais como `country`, `documentCategory`, `nationality` |
| **Valores normalizados** | Somente texto bruto extraído | Inclui `normalizedValue` para datas e outros dados estruturados |
| **Estrutura da resposta** | Inclui os campos `age`, `gender` | Também inclui os campos `age`, `gender`, além de `country`, `documentCategory` |
| **Identificação dos campos** | Usa os nomes dos campos como chaves | Usa `id` e `type` para melhor identificação dos campos |

### Benefícios da migração

- **Maior precisão**: precisão de OCR aprimorada com melhor pontuação de confiança
- **Melhor estrutura**: dados de campos mais organizados com coordenadas normalizadas
- **Dados adicionais**: extração mais abrangente das informações do documento
- **Preparado para o futuro**: desenvolvimento ativo e suporte para a v3

### Recursos

- **Modelos pré-treinados**: usa modelos pré-treinados desenvolvidos pela Verifik para um desempenho excepcional
- **Alta precisão**: precisão superior na extração de dados, com pontuação de confiança para cada campo
- **Dados estruturados**: retorna dados de campos organizados com regiões delimitadoras e níveis de confiança
- **Vários tipos de documento**: aceita diversos documentos de identidade e outros emitidos pelo governo
- **Processo de validação**: todas as informações extraídas passam por validação e verificação rigorosas
- O parâmetro `cropFace` ajuda a melhorar a precisão ao focar no conteúdo do documento.

### Exemplos de documentos de identidade

- [Documento de identidade colombiano](https://cdn.verifik.co/ocr/64404b1f9856cc8cebd762e7/1690232072151-image.jpeg)
- [INE do México](https://cdn.verifik.co/ocr/64404b1f9856cc8cebd762e7/1690301869522-image.png)

---

## Versão 2 (descontinuada)

> **DANGER: Descontinuado**
**Esta versão foi descontinuada e será removida em 25 de novembro de 2026.** Migre para a v3 para continuar com suporte.

Ver a referência do endpoint legado da versão 2 (POST /v2/ocr/scan-studio)

**Endpoint:** `POST https://api.verifik.co/v2/ocr/scan-studio`

O endpoint legado v2 aceita os mesmos parâmetros `image` e `documentType` (`CC`, `RUT`, `PA`, `ENSAPA`, `DNI`, `CCVE`, `RIFVE`, `TLCC`) e retorna `OCRExtraction.details.fields` indexado pelo nome do campo, junto com um objeto de aviso `deprecation` que aponta para `https://api.verifik.co/v3/ocr/scan-studio`.

#### Node.js (v2)

```javascript
const response = await fetch("https://api.verifik.co/v2/ocr/scan-studio", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    Authorization: `Bearer ${process.env.VERIFIK_TOKEN}`,
  },
  body: JSON.stringify({
    image: "/9j/4AAQSkZJRgABAQEASA....AAD/4gIoS=",
    documentType: "CC",
  }),
});
console.log(await response.json());
```

#### 200 Response (v2)

```json
{
  "data": {
    "age": "39",
    "client": "68f18d25aafc7dbd2a0bd416",
    "documentCategory": "Unknown",
    "documentNumber": "18.016.774",
    "documentType": "CCVE",
    "gender": "Male",
    "nationality": "VENEZOLANO",
    "OCRExtraction": {
      "details": {
        "docType": "VE",
        "confidence": 0.987,
        "fields": {
          "documentNumber": { "kind": "string", "value": "18.016.774", "confidence": 0.941 },
          "lastName": { "kind": "string", "value": "TOVAR RATTIA", "confidence": 0.92 },
          "firstName": { "kind": "string", "value": "JOSE DEL CARMEN", "confidence": 0.915 }
        }
      },
      "documentNumber": "18.016.774",
      "lastName": "TOVAR RATTIA",
      "firstName": "JOSE DEL CARMEN",
      "fullName": "JOSE DEL CARMEN TOVAR RATTIA"
    },
    "status": "ACTIVE_BUT_UNVERIFIED",
    "type": "ocr",
    "validationMethod": "SCAN_STUDIO",
    "_id": "68fab14516e502ba73138dd9"
  },
  "signature": {
    "dateTime": "October 23, 2025 10:50 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "5G4EJ",
  "deprecation": {
    "message": "This endpoint is deprecated. Please use the new endpoint instead.",
    "code": "DEPRECATED",
    "details": {
      "documentation": "https://docs.verifik.co/ocr-engines/scan-studio",
      "endpoint": "https://api.verifik.co/v2/ocr/scan-studio",
      "replacement": "https://api.verifik.co/v3/ocr/scan-studio"
    }
  }
}
```

Referência Markdown em texto simples

### Endpoint

```
POST https://api.verifik.co/v3/ocr/scan-studio
```

- Cabeçalhos: `Content-Type: application/json`, `Authorization: Bearer <token>`
- Parâmetros obrigatórios do corpo: `image` (string Base64 ou URL HTTPS), `documentType` (`CC`, `RUT`, `PA`, `ENSAPA`, `DNI`, `CCVE`, `RIFVE`, `TLCC`).
