# 🇺🇸 EUA — Verificação de empresas (SEC EDGAR)

> Consulta de empresas nos EUA via SEC EDGAR. GET /v2/usa/company com o parâmetro business.
> Canonical docs: https://docs.verifik.co/verifik-pt/business-validation/united-states/

A API de verificação de empresas da Verifik permite **consultar empresas dos Estados Unidos** usando dados públicos do **SEC EDGAR**. É adequada para **KYB** (*Know Your Business*), diligência de fornecedores e conformidade regulatória.

## O que esta API valida?

A API consulta registros oficiais para retornar informações como:

-   **Nome empresarial e identificadores**: busca por nome completo ou parcial da empresa.
-   **Dados cadastrais**: nome, CIK, EIN, endereços, tipo de entidade, bolsas de valores, tickers, códigos SIC, entre outros campos disponíveis na fonte.
-   **Correspondência**: ajuda a confirmar se os dados conferem com o registro público da empresa.

## Referência da API

### Endpoint

```
GET https://api.verifik.co/v2/usa/company
```

Consulte uma empresa dos EUA pelo **nome comercial**. Nome no catálogo: **United States - United States Business Verification**. Envie o parâmetro de consulta obrigatório **`business`** em um **GET**. Preço de lista **$0,30** por chamada. Planos podem reduzir o preço por chamada.

### Cabeçalhos

| Nome          | Valor              |
| ------------- | ------------------ |
| Content-Type  | `application/json` |
| Authorization | `Bearer <token>`   |

### Parâmetros

| Nome | Tipo | Obrigatório | Descrição |
| ---- | ---- | ----------- | --------- |
| `business` | string | Sim | Nome da empresa (completo ou parcial). |

### Requisição

#### Node.js

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v2/usa/company", {
  params: { business: "APPLE INC" },
  headers: { Accept: "application/json", Authorization: `Bearer ${process.env.VERIFIK_TOKEN}` },
});
console.log(data);
```

#### Python

```python
import os, requests

url = "https://api.verifik.co/v2/usa/company"
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
params = {"business": "APPLE INC"}
r = requests.get(url, params=params, headers=headers)
print(r.json())
```

### Resposta

#### 200

```json
{
  "data": {
    "addresses": {
      "mailing": {
        "street1": "ONE APPLE PARK WAY",
        "street2": null,
        "city": "CUPERTINO",
        "stateOrCountry": "CA",
        "zipCode": "95014",
        "stateOrCountryDescription": "CA",
        "isForeignLocation": 0,
        "foreignStateTerritory": null,
        "country": null,
        "countryCode": null
      },
      "business": {
        "street1": "ONE APPLE PARK WAY",
        "street2": null,
        "city": "CUPERTINO",
        "stateOrCountry": "CA",
        "zipCode": "95014",
        "stateOrCountryDescription": "CA",
        "isForeignLocation": null,
        "foreignStateTerritory": null,
        "country": null,
        "countryCode": null
      }
    },
    "categor": "Large accelerated filer",
    "cik": "0000320193",
    "description": "",
    "ein": "942404110",
    "entityType": "operating",
    "exchanges": [
      "Nasdaq"
    ],
    "fiscalYearEnd": "0927",
    "flags": "",
    "formerNames": [
      {
        "name": "APPLE INC",
        "from": "2007-01-10T05:00:00.000Z",
        "to": "2019-08-05T04:00:00.000Z"
      },
      {
        "name": "APPLE COMPUTER INC",
        "from": "1994-01-26T05:00:00.000Z",
        "to": "2007-01-04T05:00:00.000Z"
      },
      {
        "name": "APPLE COMPUTER INC/ FA",
        "from": "1997-07-28T04:00:00.000Z",
        "to": "1997-07-28T04:00:00.000Z"
      }
    ],
    "investorWebsite": "",
    "name": "Apple Inc.",
    "phone": "(408) 996-1010",
    "sic": "3571",
    "sicDescription": "Electronic Computers",
    "stateOfIncorporation": "CA",
    "stateOfIncorporationDescription": "CA",
    "tickers": [
      "AAPL"
    ],
    "website": "",
    "business": "APPLE INC"
  },
  "signature": {
    "dateTime": "October 10, 2025 5:45 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "N2A12"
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
  "message": "missing business\n"
}
```

#### 500

```json
{
  "code": "InternalServerError",
  "message": "Server error."
}
```

### Notas

- Nomes mais específicos tendem a melhorar a qualidade do match; nomes parciais são aceitos, mas podem retornar vários resultados.
