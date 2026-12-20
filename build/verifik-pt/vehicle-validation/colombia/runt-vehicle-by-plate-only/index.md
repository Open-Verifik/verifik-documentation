# RUNT - Registros de veículo somente pela placa

> Consulte um veículo RUNT colombiano usando somente a placa, sem tipo nem número de documento do titular.
> Canonical docs: https://docs.verifik.co/verifik-pt/vehicle-validation/colombia/runt-vehicle-by-plate-only/

### Endpoint

**GET** `https://api.verifik.co/v2/co/runt/vehicle-by-plate-only`

Envie plate como parâmetro de consulta. O handler devolve a forma completa do veículo RUNT. As seções de identidade, técnicas e de status entram quando disponíveis. Os campos de documento do titular não são obrigatórios e podem voltar como null.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `plate` | `string` | Yes | — | Placa colombiana com 5 a 9 caracteres alfanuméricos. Example: `AA123BA`. |

### Example Query

```json
{
  "plate": "AA123BA"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "datosTecnicos": {
      "noEjes": "2",
      "pasajerosSentados": "5",
      "pesoBrutoVehicular": "1650"
    },
    "documentNumber": null,
    "documentType": null,
    "garantiasFavorDe": [],
    "garantiasMobiliarias": [],
    "informacionBlindaje": {},
    "informacionGeneral": {
      "cilidraje": "1600",
      "claseVehiculo": "AUTOMOVIL",
      "clasificacion": "AUTOMOVIL",
      "color": "BLANCO PERLA",
      "estadoDelVehiculo": "ACTIVO",
      "fechaMatricula": "15/03/2018",
      "linea": "COROLLA",
      "marca": "TOYOTA",
      "modelo": "2020",
      "noChasis": "9FB10000001",
      "noLicenciaTransito": "110000001",
      "noMotor": "MTR0000001",
      "noPlaca": "AA123BA",
      "noVin": "9FB10000001",
      "organismoTransito": "SECRETARIA DISTRITAL DE MOVILIDAD DE BOGOTA",
      "prendas": "NO",
      "puertas": "4",
      "repotenciado": "NO",
      "tarjetaRegistro": null,
      "tarjetaServicio": "NO",
      "tieneGravamenes": "NO",
      "tipoCarroceria": "SEDAN",
      "tipoCombustible": "GASOLINA",
      "tipoServicio": "Particular"
    },
    "limitacionPropiedad": [],
    "normalizacionSaneamiento": [],
    "plate": "AA123BA",
    "polizasResponsabilidadCivil": [],
    "soat": [
      {
        "entidadExpideSoat": "SEGUROS DEL ESTADO S.A.",
        "estado": "VIGENTE",
        "fechaExpedicion": "01/01/2024",
        "fechaVencimiento": "31/12/2024",
        "fechaVigencia": "02/01/2024",
        "noPoliza": "SOAT-000001",
        "tipoTarifa": "221"
      }
    ],
    "solicitudes": [
      {
        "entidad": "SECRETARIA DISTRITAL DE MOVILIDAD DE BOGOTA",
        "estado": "AUTORIZADA",
        "fechaSolicitud": "15/03/2018",
        "noSolicitud": "110000001",
        "tramitesRealizados": "Tramite matricula inicial"
      }
    ],
    "tarjetaOperacion": {},
    "tecnoMecanica": [
      {
        "vigente": "SI"
      }
    ],
    "vin": "9FB10000001"
  },
  "signature": {
    "dateTime": "September 16, 2026 8:00 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "ABCDE"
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

#### 409 (indisponível)

```json
{
  "code": "Endpoint_out_of_service",
  "message": "Endpoint_out_of_service"
}
```

#### 403 Forbidden

```json
{
  "code": "FORBIDDEN",
  "reason": "subscription_required",
  "message": "This premium endpoint requires an active Verifik subscription, starting with the Basic plan at USD 129/month, and access approval from Verifik. Subscribe at https://ai.verifik.co and request activation with a support ticket."
}
```

Consulte informações oficiais de um veículo no RUNT usando **somente** a placa. Diferente de [Veículo por placa (completo)](/verifik-pt/vehicle-validation/colombia/runt-vehicle-by-plate), este endpoint **não exige** `documentType` nem `documentNumber` do titular.

Use-o quando precisar dos blocos de identidade, técnicos e de status de uma placa colombiana sem o documento do proprietário.

## O que a API retorna

- **`informacionGeneral`** — placa, marca, linha, modelo, classe, serviço, status e campos de registro quando presentes
- **`datosTecnicos`** — campos técnicos quando presentes
- Blocos temporais como **`soat[]`** e **`tecnoMecanica[]`** quando presentes
- Outros blocos RUNT (`solicitudes`, `polizasResponsabilidadCivil` e semelhantes) quando a resposta os inclui
- **`documentType`** e **`documentNumber`** podem ser `null`
- Resposta **assinada** pela Verifik

## Referência da API

### Solicitação

#### Node.js

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v2/co/runt/vehicle-by-plate-only", {
	params: { plate: "AA123BA" },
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

url = "https://api.verifik.co/v2/co/runt/vehicle-by-plate-only"
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
response = requests.get(url, headers=headers, params={"plate": "AA123BA"})
print(response.json())
```

### Notas

- O código AppFeature é **`colombia_api_runt_vehicle_by_plate_only`**.
- Esta rota é a irmã somente-placa de [GET `/v2/co/runt/vehicle-by-plate`](/verifik-pt/vehicle-validation/colombia/runt-vehicle-by-plate). Ela não aceita `documentType` nem `documentNumber` do titular.
- `documentType` e `documentNumber` no payload podem ser `null`.
- Os blocos de identidade, técnicos e de status voltam quando existem; arrays ou objetos vazios significam que a seção não tinha linhas.
- No sandbox, **`AA123BA`** e **`ABC10001`–`ABC10010`** devolvem 200 estáveis. **`ERR40401`** devolve **404** `NotFound`.
- **409** é usado para erros de validação e quando o serviço está temporariamente indisponível.

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/co/runt/vehicle-by-plate-only
```

- Query params: `plate`
