# 🇨🇱 Chile — SOAP veicular

> Consulta certificado SOAP veicular chileno por placa e número da apólice: status, seguradora, titular, vigência e dados do veículo.
> Canonical docs: https://docs.verifik.co/verifik-pt/vehicle-validation/chile/vehicle-soap/

A consulta **SOAP** veicular (*Seguro Obligatorio de Accidentes Personales*) valida o seguro obrigatório de acidentes pessoais de um veículo registrado no Chile. Consulte por **placa** e **número da apólice** para obter seguradora, titular, datas de vigência e atributos do veículo no registro AACH.

## Consulta SOAP veicular

### Endpoint

```
GET https://api.verifik.co/v2/cl/vehicle-soap
```

Consulte por **placa** (`plate`) e **número da apólice** (`policyNumber`; o serviço usa os últimos quatro dígitos no registro AACH). Campos típicos incluem **status**, **insuranceCompany**, **ownerName**, **ownerRut**, **validFrom**, **validTo**, **brand**, **model**, **manufactureYear**, **engineNumber** e **premium** — útil para **conformidade de seguros**, **onboarding de frotas** e **sinistros**.

### Cabeçalhos

| Name | Value |
| --- | --- |
| Accept | `application/json` |
| Authorization | `Bearer <token>` |

### Parâmetros

| Name | Type | Required | Description | Example |
| --- | --- | --- | --- | --- |
| `plate` | string | **Yes** | Placa chilena (Patente), 4–6 caracteres alfanuméricos. | `HTRT86` |
| `policyNumber` | string | **Yes** | Número da apólice; os últimos quatro dígitos são usados na consulta SOAP AACH. | `94596506` |

### Requisição

#### Node.js

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v2/cl/vehicle-soap", {
  params: { plate: "HTRT86", policyNumber: "94596506" },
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

url = "https://api.verifik.co/v2/cl/vehicle-soap"
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
params = {"plate": "HTRT86", "policyNumber": "94596506"}
r = requests.get(url, headers=headers, params=params)
print(r.json())
```

### Resposta

#### 200

```json
{
  "data": {
    "status": "VIGENTE",
    "plate": "HTRT86",
    "policyNumber": "94596506",
    "vehicleType": "AUTOMOVIL",
    "brand": "TOYOTA",
    "model": "COROLLA",
    "manufactureYear": "2019",
    "engineNumber": "ENG123456",
    "folioNumber": "FOL789",
    "insuranceCompany": "MAPFRE",
    "ownerName": "JUAN PEREZ LOPEZ",
    "ownerRut": "12.345.678-9",
    "validFrom": "01/01/2026",
    "validTo": "31/12/2026",
    "premium": "$50.000"
  },
  "signature": {
    "dateTime": "June 30, 2026 12:00 PM",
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
  "message": "missing plate\n"
}
```

### Notas

- **Modo sandbox:** placas **`BBCC12`**–**`BBCC21`** retornam perfis SOAP fixos (`BBCC15` = **VENCIDO**); **`HTRT86`** + **`policyNumber=94596506`** retorna o perfil demo; **`ERR404`** retorna **404**; placas não mapeadas retornam **200** aleatório.
- **Exemplos sandbox:** `BBCC12`/`94590001` (sedan, MAPFRE), `BBCC18`/`94590007` (pick-up, CHUBB), `HTRT86`/`94596506` (demo TOYOTA COROLLA).
- Para consulta geral de **veículo particular** no Chile, veja [🇨🇱 Chile — Veículo](/verifik-pt/vehicle-validation/chile).
- A **disponibilidade** do registro depende do ambiente; indisponibilidade pode retornar **409** (timeout).
