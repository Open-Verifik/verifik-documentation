# Verificação de sinistros — Fasecolda

> Verifique o histórico de sinistros e reclamações de seguro veicular via Fasecolda.
> Canonical docs: https://docs.verifik.co/verifik-pt/vehicle-validation/colombia/sinister-verification-fasecolda/

Verifik's Fasecolda Claims Verification API helps you check the insurance claim history of vehicles in Colombia using official Fasecolda data. It's designed to streamline your vehicle verification processes, assess risk, and ensure you have complete information about a vehicle's insurance history.

We built this integration for businesses that need a fast, secure, and automated way to verify vehicle insurance claims and accident history.

## O que esta API valida?

Our API connects directly with official Fasecolda records to validate:

-   **Vehicle License Plate**: Supports Colombian vehicle license plates.
-   **Insurance Claims History**: Returns comprehensive information about registered insurance claims associated with the vehicle.
-   **Claim Details**: Provides claim ID, accident date, and protection type for each claim.

By verifying these details, you can assess a vehicle's insurance history and potential risks, significantly helping with vehicle valuation and risk assessment.

## Referência da API

### Ponto de acesso

```
https://api.verifik.co/v2/co/fasecolda/sinister
```

### Cabeçalhos

| Nome          | Valor              |
| ------------- | ------------------ |
| Content-Type  | `application/json` |
| Authorization | `Bearer <token>`   |

### Parâmetros

| Nome           | Tipo    | Obrigatório | Descrição                                    |
| -------------- | ------- | -------- | ---------------------------------------------- |
| `plate` | string  | Sim      | Placa do veículo a consultar, sem espaços ou pontos. |

### Requisição

#### Node.js

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v2/co/fasecolda/sinister", {
  params: { plate: "ABC123" },
  headers: {
    Accept: "application/json",
    Authorization: `Bearer ${process.env.VERIFIK_TOKEN}`
  },
});
console.log(data);
```

#### Python

```python
import os, requests

url = "https://api.verifik.co/v2/co/fasecolda/sinister"
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
params = {"plate": "ABC123"}
r = requests.get(url, headers=headers, params=params)
print(r.json())
```

### Resposta

#### 200

```json
{
  "data": {
    "plate": "KDK605",
    "sinister": [
      {
        "id": "1",
        "accidentDate": "20/01/2015",
        "protection": "Pérdida Menor Cuantía"
      },
      {
        "id": "2",
        "accidentDate": "17/08/2012",
        "protection": "Pérdida Menor Cuantía"
      },
      {
        "id": "3",
        "accidentDate": "16/01/2017",
        "protection": "Pérdida Menor Cuantía"
      }
    ]
  },
  "signature": {"message": "Certified by Verifik.co", "dateTime": "February 9, 2024 7:43 PM"},
  "id": "PFDB2"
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
  "message": "missing plate"
}
```

### Notas

- "Sinister" in the API endpoint refers to insurance claims or accidents in Colombian insurance terminology.
- "Pérdida Menor Cuantía" indicates minor loss claims.
- This service is essential for assessing a vehicle's insurance history and potential risks.
- Each claim record includes a unique ID, accident date, and protection type.

### More information

The sections below are general product documentation (not part of the API contract).

---

## Casos de uso comuns

-   **Vehicle Purchasing**: Verify insurance claim history before purchasing a used vehicle.
-   **Insurance Underwriting**: Assess vehicle risk and insurance history for policy underwriting.
-   **Fleet Management**: Check insurance claims for vehicles in your fleet.
-   **Vehicle Valuation**: Use claim history to assess vehicle condition and value.

## Fontes oficiais e confiabilidade

We connect directly with official Fasecolda sources to ensure you receive verified, up-to-the-minute information.
Every query is handled with strict adherence to security and regulatory standards.

## Benefícios principais

-   **Risk Assessment**: Access complete insurance claim history to assess vehicle risk.
-   **Instant Results**: Process verifications in seconds, perfect for real-time vehicle checks.
-   **Trusted Data**: Rely on data sourced directly from official Fasecolda records.
-   **Easy Integration**: Connect easily via our REST API or use our compatible SDKs.

## Conformidade e segurança

We prioritize the safety of your data. Verifik uses advanced encryption (HTTPS/TLS 1.3) and strict privacy management standards to ensure confidentiality.
Our service is monitored 24/7 for availability and offers role-based access controls to keep your team's access secure.

## Sobre a Verifik

Verifik is a leading platform for identity verification, compliance, and fraud prevention across Latin America.
Our APIs automate KYC, KYB, AML, vehicle validation, and biometric validation processes, connecting businesses with official data sources in Colombia, Mexico, Peru, Chile, Uruguay, Argentina, Brazil, and beyond.
