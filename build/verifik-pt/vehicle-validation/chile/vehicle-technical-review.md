# 🇨🇱 Chile - Revisão técnica veicular

> Consulte o estado da revisão técnica, o histórico de inspeções e os dados da ficha técnica quando disponíveis por placa via GET /v3/cl/vehicle.
> Canonical docs: https://docs.verifik.co/verifik-pt/vehicle-validation/chile/vehicle-technical-review/

Use este endpoint quando precisar de dados de **revisão técnica / inspeção** de um veículo chileno por placa: detalhes do veículo, planta de inspeção, número do certificado, data de validade, status da revisão e campos da ficha técnica quando disponíveis.

Endpoints veiculares relacionados no Chile:

- **Informações do veículo (`v2/cl/vehicle`)**: dados gerais do registro, como marca, modelo, RUT do titular, motor, chassi, multas e indicadores de furto.
- **Revisão técnica veicular (`v3/cl/vehicle`)**: status e histórico de inspeções técnicas, e dados da ficha técnica quando disponíveis.
- **SOAP veicular (`v2/cl/vehicle-soap`)**: certificado de seguro obrigatório por placa e número da apólice.

### Endpoint

```text
GET https://api.verifik.co/v3/cl/vehicle
```

Retorna dados de revisão técnica chilena para uma placa, incluindo atributos do veículo, histórico de inspeções e `technicalSheet` opcional (`engine`, `performance`, `dimensions`) quando disponível. Use para conformidade de frotas, seguros, sinistros ou onboarding veicular.

### Headers

| Name | Value |
| --- | --- |
| Accept | `application/json` |
| Authorization | `Bearer <token>` |

### Parameters

| Name | Type | Required | Description | Example |
| --- | --- | --- | --- | --- |
| `plate` | string | **Yes** | Placa chilena em formato compatível com v3, como quatro letras e dois dígitos ou duas letras e quatro dígitos. | `XH6640` |

### Request

#### Node.js

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v3/cl/vehicle", {
	params: { plate: "XH6640" },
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

url = "https://api.verifik.co/v3/cl/vehicle"
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
params = {"plate": "XH6640"}
r = requests.get(url, headers=headers, params=params)
print(r.json())
```

### Response

#### 200

```json
{
	"data": {
		"plate": "XH6640",
		"vehicle": {
			"plate": "XH6640",
			"type": "CAMIONETA (CAP. DE CARGA MENOR A 1.750 KGS.) [B] (A2)",
			"mark": "PEUGEOT",
			"model": "PARTNER TOLE 1.9",
			"year": "2004",
			"engineNumber": "10DXDM0003203",
			"chasisNumber": "60548210",
			"vin": null,
			"sealType": "SELLO VERDE"
		},
		"history": [
			{
				"date": "2026-01-12",
				"plantCode": "PRT-014",
				"plantName": "REVISIONES METROPOLITANA",
				"certificateNumber": "RT-XH6640-2026",
				"expirationDate": "2027-01-12",
				"status": "APROBADA"
			}
		],
		"technicalSheet": {
			"engine": {
				"engineDescription": "1.6L",
				"fuel": "Petrol (Gasoline)",
				"powerHp": "110 Hp"
			},
			"performance": {
				"cityConsumption": "8.2 l/100 km",
				"highwayConsumption": "5.9 l/100 km"
			},
			"dimensions": {
				"doors": "4",
				"occupants": "5",
				"length": "4300 mm"
			}
		}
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

#### 409 Invalid_plate_format

```json
{
	"code": "Invalid_plate_format",
	"message": "Plate must match Chile vehicle format ABCD12 (4 letters and 2 digits) or XH6640 (2 letters and 4 digits)"
}
```

#### 409 timeout_data_source

```json
{
	"code": "timeout_data_source",
	"message": "timeout_data_source"
}
```

### Notes

- `technicalSheet` pode ser `null` ou parcialmente preenchido quando não há dados técnicos correspondentes.
- `XH6640`, `FHDJ31` e `DCCH18` retornam perfis estáveis de revisão técnica.
- `BB985` retorna `409 Invalid_plate_format` porque não corresponde ao formato de placa v3.
