# Verificação de antecedentes Interpol

> Consulta antecedentes criminais ligados à Interpol usando documentType, documentNumber ou fullName.
> Canonical docs: https://docs.verifik.co/verifik-pt/background-check/international/interpol-background-check/

### Endpoint

**GET** `https://api.verifik.co/v2/interpol`

Use este endpoint para consultar informações de antecedentes criminais ligadas à Interpol para uma pessoa física ou jurídica utilizando documentType e documentNumber, ou apenas fullName. As respostas bem-sucedidas retornam campos de identidade e detalhes de correspondência quando há registro; o serviço destina-se a casos de uso seguros…

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | No | — | Tipo de documento que se deseja consultar. Example: `CC`. |
| `documentNumber` | `string` | No | — | Número do documento a ser consultado, sem espaços ou pontos. Example: `80251972`. |
| `fullName` | `string` | No | — | Em vez de documentType e documentNumber, é possível enviar diretamente o nome da pessoa/empresa. |

### Example Query

```json
{
  "documentType": "CC",
  "documentNumber": "80251972"
}
```

### Sample Responses

#### 200 (Encontrado)

```json
{
  "data": {
    "documentType": "CC",
    "documentNumber": "19304877",
    "firstName": "IVAN LUCIANO MARQUEZ",
    "lastName": "MARIN ARANGO",
    "fullName": "IVAN LUCIANO MARQUEZ MARIN ARANGO",
    "arrayName": [
      "IVAN",
      "LUCIANO",
      "MARQUEZ",
      "MARIN",
      "ARANGO"
    ],
    "foundInInterpol": true,
    "details": {
      "totalCards": "2",
      "cards": [
        {
          "arrestWarrants": [
            {
              "issuingCountryId": "CO",
              "charge": "ARTICULO 162.  - RECLUTAMIENTO ILÍCITO \r\nARTICULO 135-6 - HOMICIDIO EN PERSONA PROTEGIDA \r\nARTICULO 165 y 166 causal 3 - DESAPARICIÓN FORZADA AGRAVADA POR LA MENOR EDAD DE LA VÍCTIMA"
            }
          ],
          "weight": "0",
          "languagesSpokenIds": [
            "SPA"
          ],
          "height": "1.75",
          "sexId": "M",
          "countryOfBirthId": "CO",
          "distinguishingMarks": null,
          "eyesColorsId": null,
          "hairsId": null,
          "placeOfBirth": "FLORENCIA - CAQUETA"
        }
      ]
    }
  },
  "signature": {
    "dateTime": "June 16, 2025 4:31 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "PHVXK"
}
```

#### 200 (Não encontrado)

```json
{
  "data": {
    "documentType": "CC",
    "documentNumber": "123456789",
    "firstName": "MATEO",
    "lastName": "VERIFIK",
    "fullName": "MATEO VERIFIK",
    "arrayName": [
      "MATEO",
      "VERIFIK"
    ],
    "foundInInterpol": false,
    "details": {}
  },
  "signature": {
    "dateTime": "June 16, 2025 4:32 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "FX5TI"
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
  "message": "missing documentType\n. missing documentNumber\n"
}
```

> **INFO**
Para a lista completa de **tipos de documento** suportados e seus parâmetros obrigatórios específicos, consulte o guia [Tipos de documento](/background-check/document-types).

## Referência da API

### Casos de uso

- **Verificação de antecedentes criminais:** contratação, autorizações de segurança ou conformidade legal, incluindo registros internacionais.
- **Aplicação da lei:** agências autorizadas que realizam triagens com dados da Interpol.

### Observações

- Este serviço acessa a base de dados da Interpol e destina-se exclusivamente a agências autorizadas de aplicação da lei e segurança. O uso não autorizado é estritamente proibido.
- Os dados obtidos são altamente sensíveis e estão sujeitos a leis internacionais de privacidade e proteção de dados. Manuseie com cuidado e assegure conformidade com todas as regulamentações aplicáveis.
- Sempre verifique as informações com canais oficiais da Interpol ou autoridades locais para decisões críticas.
- **Pesquisa de antecedentes criminais** em registros vinculados à Interpol.
- **Respostas estruturadas** para integração; com exemplos em JavaScript, Python, PHP e Swift acima.

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/interpol
```

- Parâmetros de consulta: `documentType`, `documentNumber`, `fullName`
