# Colombia — Registro civil de matrimonio (SCCRC)

> Busca registros civiles de matrimonio colombianos por documento, nombre o serial mediante GET /v2/co/registraduria/matrimonio (Registraduría SCCRC).
> Canonical docs: https://docs.verifik.co/verifik-es/identity/colombia-registraduria-matrimonio/

Consulta el **registro civil de matrimonio** (*registro civil de matrimonio*) de la **Registraduría Nacional del Estado Civil** (**SCCRC**).

Proporciona **un** modo de búsqueda:

1. **`documentNumber` + `sexo`** — búsqueda por documento (un solo registro)
2. **`primerNombre` + `primerApellido` + `sexo` + `fecha`** — búsqueda por nombre (puede devolver **`matches`**)
3. **`serial`** — búsqueda por serial (un solo registro)

## Qué devuelve esta API

- Un solo registro **o** un arreglo **`matches`** (modo nombre)
- **`documentNumber`**, **`documentType`**, nombres, **`sexo`**, **`serial`**
- **`oficina`** / **`expeditionPlace`**, **`fecha`** cuando están disponibles
- **`recordType`** — `REGISTRO CIVIL DE MATRIMONIO`
- Un wrapper de respuesta Verifik **firmado**

## Referencia de API

### Endpoint

```
GET https://api.verifik.co/v2/co/registraduria/matrimonio
```

Usa este endpoint para consultas del **registro de matrimonio**. La misma integración está disponible como **`POST`** con cuerpo JSON. **`GET`** usa **parámetros de consulta** como se muestra abajo.

### Headers

| Name | Value |
| --- | --- |
| Accept | `application/json` |
| Authorization | `Bearer <token>` |

### Parameters

| name | type | required | description | Examples |
| --- | --- | --- | --- | --- |
| `documentNumber` | string | conditional | NUIP/CC; requiere **`sexo`** | `10000001` |
| `sexo` | string | conditional | Requerido para búsqueda por documento o nombre (`MASCULINO` / `FEMENINO`) | `MASCULINO` |
| `serial` | string | conditional | Serial del registro de matrimonio | `0042012345` |
| `primerNombre` | string | conditional | Primer nombre (modo nombre) | `JUAN` |
| `primerApellido` | string | conditional | Primer apellido (modo nombre) | `PEREZ` |
| `fecha` | string | conditional | Fecha de matrimonio **`DD/MM/YYYY`** (modo nombre) | `20/06/2015` |
| `segundoNombre` | string | no | Segundo nombre | `CARLOS` |
| `segundoApellido` | string | no | Segundo apellido | `GOMEZ` |

### Request

#### JavaScript

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v2/co/registraduria/matrimonio", {
	params: {
		documentNumber: "10000001",
		sexo: "MASCULINO",
	},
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

url = "https://api.verifik.co/v2/co/registraduria/matrimonio"
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
params = {"documentNumber": "10000001", "sexo": "MASCULINO"}
r = requests.get(url, headers=headers, params=params)
print(r.json())
```

### Response

#### 200

```json
{
	"data": {
		"documentType": "CC",
		"documentNumber": "10000001",
		"firstName": "JUAN CARLOS",
		"lastName": "PEREZ GOMEZ",
		"fullName": "JUAN CARLOS PEREZ GOMEZ",
		"arrayName": ["JUAN", "CARLOS", "PEREZ", "GOMEZ"],
		"sexo": "MASCULINO",
		"serial": "0042012345",
		"oficina": "NOTARIA UNICA - BOGOTA D.C.",
		"fecha": "20/06/2015",
		"recordType": "REGISTRO CIVIL DE MATRIMONIO"
	},
	"signature": {
		"dateTime": "July 20, 2026 12:00 PM",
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
	"message": "Provide serial, or documentNumber+sexo, or name fields with sexo and fecha"
}
```

## Características

- Tres modos de búsqueda: **documento**, **nombre** o **serial**
- El modo nombre puede devolver **`matches`**; documento/serial devuelven un solo objeto
- **GET** y **POST** comparten el mismo handler

## Casos de uso

- Confirmar un hallazgo del **registro de matrimonio** para KYC / cumplimiento
- Resolver seriales de matrimonio vinculados a un documento conocido
- Filtrado por nombre cuando solo hay datos biográficos

### Notes

- Proporciona **exactamente un** modo de búsqueda (no mezcles serial con campos de documento/nombre).
- **Sandbox:** números de documento **`10000001`–`10000010`**; el modo nombre sigue los mismos perfiles sandbox que [por nombre](/identity-validation/colombia/colombian-citizen-by-name).
- Problemas temporales de disponibilidad de la fuente pueden aparecer como **409** (`Endpoint_out_of_service`).
- Relacionado: [Ciudadano por documento](/identity-validation/colombia/colombian-citizen), [Ciudadano por nombre](/identity-validation/colombia/colombian-citizen-by-name), [Registro civil por serial](/identity/colombia-registraduria-serial), [Certificado Registraduría](/identity/colombia-registraduria-certificate).
