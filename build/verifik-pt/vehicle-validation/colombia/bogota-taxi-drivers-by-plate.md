# Bogotá — Taxista por placa

> Consulta dados do motorista de táxi registrado em Bogotá e da carta de operação pela placa do veículo.

> Canonical docs: https://docs.verifik.co/verifik-pt/vehicle-validation/colombia/bogota-taxi-drivers-by-plate/
### Endpoint

```
GET https://api.verifik.co/v2/co/bogota/taxi-drivers/plate
```

Retorna informações do motorista e da carta de operação de um táxi de Bogotá. Envie a **placa** do veículo como último **segmento de caminho** (por exemplo `…/plate/WMN482`), não como parâmetro de consulta. A placa deve ter 5–6 caracteres, sem espaços nem pontos.

### Cabeçalhos

| Nome | Valor |
| --- | --- |
| Accept | `application/json` |
| Authorization | `Bearer <token>` |

### Parâmetros

| Nome | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- |
| `plate` | string | Sim | Segmento após `/plate/`. 5–6 caracteres; sem espaços ou pontos. |

### Requisição

#### Node.js

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v2/co/bogota/taxi-drivers/plate/WMN482", {
  headers: {
    Accept: "application/json",
    Authorization: `Bearer ${process.env.VERIFIK_TOKEN}`,
  },
});
console.log(data);
```

#### Python

```python
import os, requests

url = "https://api.verifik.co/v2/co/bogota/taxi-drivers/plate/WMN482"
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
r = requests.get(url, headers=headers)
print(r.json())
```

### Resposta

#### 200

```json
{
  "data": [
    {
      "arl": "ARP SURA (ANTES SURATEP)",
      "bloodType": "O+",
      "companyName": "TAX EXPRESS S.A.                                            ",
      "companyNit": "8001749098",
      "controlCardNumber": "3018528",
      "controlCardStatus": "0",
      "driverDTO": {
        "bloodGroup": null,
        "foto": null,
        "person": {
          "address": null,
          "birthDate": null,
          "cellPhone": null,
          "documentIssueDate": null,
          "firstName": "REINEL",
          "identificationNumber": "80873223",
          "identificationType": null,
          "identificationTypeDesc": null,
          "lastName": "AMADO CRUZ"
        },
        "photoUri": null,
        "rhFactor": null
      },
      "effectiveDate": "16-04-2026",
      "eps": "SANITAS",
      "fixedPhoneType": false,
      "foto": "",
      "issueDate": "24-03-2026",
      "operationCardExpirationDate": "19-02-2027",
      "operationCardNumber": "2148724",
      "paymentMethodName": "PLATAFORMA TECNÓLOGICA",
      "plate": "LSZ913",
      "qualityFactor": false,
      "rtmExpirationDate": "18-04-2026",
      "rtmNumber": "1",
      "soatExpirationDate": "16-04-2026",
      "soatNumber": "408004743304000",
      "validityDate": "16-04-2026"
    },
    {
      "arl": "POSITIVA COMPAÑÍA DE SEGUROS",
      "bloodType": "O+",
      "companyName": "TAX EXPRESS S.A.                                            ",
      "companyNit": "8001749098",
      "controlCardNumber": "3002873",
      "controlCardStatus": "0",
      "driverDTO": {
        "bloodGroup": null,
        "foto": null,
        "person": {
          "address": null,
          "birthDate": null,
          "cellPhone": null,
          "documentIssueDate": null,
          "firstName": "ADINAEL",
          "identificationNumber": "1232891942",
          "identificationType": null,
          "identificationTypeDesc": null,
          "lastName": "SANCHEZ  MELO"
        },
        "photoUri": null,
        "rhFactor": null
      },
      "effectiveDate": "05-04-2026",
      "eps": "SANITAS",
      "fixedPhoneType": false,
      "foto": "",
      "issueDate": "06-03-2026",
      "operationCardExpirationDate": "19-02-2027",
      "operationCardNumber": "2148724",
      "paymentMethodName": "PLATAFORMA TECNÓLOGICA",
      "plate": "LSZ913",
      "qualityFactor": false,
      "rtmExpirationDate": "18-04-2026",
      "rtmNumber": "1",
      "soatExpirationDate": "16-04-2026",
      "soatNumber": "408004743304000",
      "validityDate": "16-04-2026"
    }
  ],
  "signature": {
    "dateTime": "March 25, 2026 12:09 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "WA9IB"
}
```

#### 404

```json
{
  "code": "NotFound",
  "message": "No_result_found_for_the_indicated_plate"
}
```

#### 409

```json
{
  "code": "MissingParameter",
  "message": "missing plate\n"
}
```
