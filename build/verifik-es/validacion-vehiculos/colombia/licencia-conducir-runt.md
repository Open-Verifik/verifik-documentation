# Validación de Licencia de Conducir en RUNT (Premium)

> Valida licencias de conducción en Colombia con GET /v2/co/runt/conductor. primerApellido es opcional, salvo para PA. TI sin apellido se cobra como el precio de lista del conductor más el precio de lista de RUI.
> Canonical docs: https://docs.verifik.co/verifik-es/validacion-vehiculos/colombia/licencia-conducir-runt/

La API de validación de licencias de Verifik permite consultar información oficial registrada en el Registro Único Nacional de Tránsito (RUNT) de Colombia, utilizando el número de documento de identidad del conductor.

Esta integración es esencial para empresas de transporte, agencias de alquiler de vehículos, aseguradoras y plataformas logísticas que necesitan verificar el estado legal y la idoneidad de los conductores antes de la contratación o autorización de uso de vehículos.

Hay dos endpoints de conductor. Esta página es **Premium**, `GET /v2/co/runt/conductor`. Verifik encuentra el primer apellido (`primerApellido`) cuando usted lo omite, salvo en el pasaporte (`PA`), que siempre lo exige. La ruta [Básica v3](/verifik-es/validacion-vehiculos/colombia/licencia-conducir-runt-basico) (`GET /v3/co/runt/conductor`) exige `primerApellido` para todos los tipos de documento.

RUNT autentica al conductor con ese primer apellido y puede devolver nombres enmascarados. Esta ruta v2 sigue funcionando si no envía el apellido.

### v2 y v3

| | Premium `GET /v2/co/runt/conductor` | Básico `GET /v3/co/runt/conductor` |
| --- | --- | --- |
| Apellido (`primerApellido`) | No es obligatorio, salvo **`PA`**, que sí lo exige (mínimo 2 caracteres). Verifik encuentra el apellido cuando usted lo omite. | Obligatorio para todos los tipos de documento (mínimo 2 caracteres). |
| Tipos de documento | `CC`, `TI`, `CE`, `PA`, `PPT` | `CC`, `TI`, `CE`, `PA`, `PPT` |
| Cobro | Sin apellido: **Premium**. Para `TI` sin apellido, el precio de lista del conductor **más** el precio de lista de RUI. Con apellido: **Básico**, el mismo precio que v3. | Precio **Básico** de conductor. Verifik no busca el apellido y no suma el precio de RUI. |

### Tarjeta de identidad (`TI`) en v2

`TI` es la *tarjeta de identidad*. En este endpoint puede omitir `primerApellido`, igual que con `CC`, `CE` y `PPT`.

Cuando `documentType` es `TI` y no envía `primerApellido`, Verifik primero busca el apellido del titular en la consulta de identidad colombiana — los mismos datos que [`GET /v2/co/rui`](/verifik-es/verificacion-antecendentes/verificacion-antecendentes-colombia-rui) — y después hace la consulta del conductor. El nombre de ese registro empieza por el nombre de pila. Verifik usa el primer apellido. Una partícula inicial (`DE`, `DEL`, `LA`, `LAS`, `LOS` o `Y`) se queda con ese apellido. Por ejemplo, `ANA DE LA CRUZ LOPEZ` se usa como `DE LA CRUZ`.

Esa solicitud se cobra como dos consultas: el precio del conductor más el precio de RUI. Use solo precios de lista. Por ejemplo, precio de lista del conductor + precio de lista de RUI = total. El precio de RUI es el precio de lista de `GET /v2/co/rui`.

Si la búsqueda del apellido falla, la llamada responde HTTP 409 y no hay cobro de RUI:

```json
{
	"code": "Conflict",
	"message": "Unable to resolve primer apellido for RUNT conductor"
}
```

Enviar `primerApellido` en v2 omite esa búsqueda. La llamada se cobra al precio **Básico**, el mismo que [`GET /v3/co/runt/conductor`](/verifik-es/validacion-vehiculos/colombia/licencia-conducir-runt-basico).

Use la ruta [Básica v3](/verifik-es/validacion-vehiculos/colombia/licencia-conducir-runt-basico) si siempre envía `primerApellido` y quiere que sea obligatorio.

## ¿Qué información devuelve la API?

Al realizar una consulta por número de documento, la API retorna datos actualizados directamente del RUNT, incluyendo:

-   Nombre completo y datos del documento del conductor
-   Estado de la licencia (activa, suspendida, cancelada)
-   Categorías de la licencia (ej. B1, C1, A2)
-   Fechas de vencimiento por categoría
-   Estado de certificados médicos y de aptitud
-   Historial de multas e infracciones de tránsito

Estos datos permiten validar la capacidad y situación legal del conductor para operar vehículos.

## Referencia de API

### Service URL

```
GET https://api.verifik.co/v2/co/runt/conductor
```

### Headers

| Name          | Value              |
| ------------- | ------------------ |
| Accept        | `application/json` |
| Authorization | `Bearer <token>`   |

### Parámetros

| Name             | Type   | Required | Description                                                            |
| ---------------- | ------ | -------- | ---------------------------------------------------------------------- |
| `documentType`   | string | Yes      | Uno de **`CC`**, **`TI`**, **`CE`**, **`PA`**, **`PPT`**. Vea la tabla — **`PA` es pasaporte, `PPT` no lo es**. |
| `documentNumber` | string | Yes      | Número de documento del conductor, sin espacios ni puntos.             |
| `primerApellido` | string | Condicional | Primer apellido (mínimo 2 caracteres). **Obligatorio para `PA`**. Opcional para `CC`, `TI`, `CE` y `PPT`. Omítalo y Verifik encuentra el apellido (**Premium**). Envíelo para omitir esa búsqueda y pagar **Básico**, el mismo precio que v3. Para `TI` sin apellido, el cobro es el precio de lista del conductor más el de RUI. En un pasaporte no se resuelve el apellido: envíe `primerApellido` para `PA`. |

### Tipos de documento

No envíe `PPT` cuando RUNT muestra **`P.`** — eso es **pasaporte (`PA`)**. `PPT` es un permiso migratorio.

| Código | Nombre completo | Quién lo tiene | Etiqueta RUNT | `primerApellido` |
| --- | --- | --- | --- | --- |
| **`CC`** | *Cédula de Ciudadanía* | Ciudadanos colombianos (cédula nacional) | `C.` | Opcional |
| **`TI`** | *Tarjeta de Identidad* | Tarjeta de identidad colombiana | — | Opcional. Sin apellido, Verifik usa los mismos datos de identidad que `GET /v2/co/rui` y después consulta al conductor. Se cobra precio de lista del conductor + precio de lista de RUI. |
| **`CE`** | *Cédula de Extranjería* | Extranjeros residentes en Colombia | `E.` | Opcional |
| **`PA`** | *Pasaporte* | Titulares de pasaporte | `P.` | **Obligatorio** |
| **`PPT`** | *Permiso por Protección Temporal* | Permiso temporal venezolano — **no es pasaporte** | `Y.` | Opcional |

### Solicitud

#### Node.js

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v2/co/runt/conductor", {
	params: {
		documentType: "CC",
		documentNumber: "123456789",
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

url = "https://api.verifik.co/v2/co/runt/conductor"
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
params = {"documentType": "CC", "documentNumber": "123456789"}
r = requests.get(url, headers=headers, params=params)
print(r.json())
```

#### curl (TI)

```bash
curl -G "https://api.verifik.co/v2/co/runt/conductor" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer $VERIFIK_TOKEN" \
  --data-urlencode "documentType=TI" \
  --data-urlencode "documentNumber=1002003001"
```

El `documentNumber` es ficticio. Si omite `primerApellido`, Verifik busca el apellido en los mismos datos que `GET /v2/co/rui` y después consulta al conductor. El cobro es el precio de lista del conductor + el precio de lista de RUI.

### Respuesta

#### 200

```json
{
	"data": {
		"ANSVpayments": [],
		"aptitudeCertificates": [
			{
				"categoria": "B1",
				"descripcionTramite": "Trámite expedición licencia conducción",
				"estadoDocumento": "UTILIZADO",
				"fechaExpedicion": "16/09/2024",
				"fechaSolicitud": "16/09/2024",
				"fechaVencimiento": "16/09/4759",
				"idPersona": "22526545",
				"nombreCea": "CENTRO DE ENSEÑANZA AUTOMOVILISTICA EDWCAR AUTOPISTA NORTE ",
				"tipoCertificado": "CERTIFICADO CONDUCTOR"
			}
		],
		"citizenStatus": "ACTIVA",
		"consultationDateTime": "2025-10-10T19:29:01.599Z",
		"documentNumber": "63535709",
		"documentType": "CC",
		"driverStatus": "ACTIVO",
		"fullName": "ARLETH PATRICIA RUEDA CORREA",
		"identityValidationAttempts": {
			"estadoUsuario": "ACTIVO",
			"fechaDesbloqueo": null,
			"validaciones": []
		},
		"identityValidationRequests": {
			"estadoUsuario": "ACTIVO",
			"fechaDesbloqueo": null,
			"validaciones": []
		},
		"infractions": {
			"nroPazYSalvo": "840377030067",
			"tieneMultas": "NO"
		},
		"inscriptionDate": "27/01/2023",
		"inscriptionNumber": "22526545",
		"licenses": [
			{
				"authorityTransit": null,
				"category": "B1",
				"dueDate": "19/09/2034",
				"endDateSuspension": null,
				"examExpirationDate": null,
				"expeditionDate": "19/09/2024",
				"licenceNumber": "63535709",
				"otExpide": "SECRETARIA DISTRITAL DE MOVILIDAD DE BOGOTA ",
				"resolutionNumber": null,
				"restrictions": null,
				"startDateSuspension": null,
				"status": "ACTIVA",
				"substratum": "63535709"
			}
		],
		"medicalCertificates": [],
		"requests": [
			{
				"descripcionTipoValidacion": null,
				"descripcionValidacion": null,
				"entidad": "SECRETARIA DISTRITAL DE MOVILIDAD DE BOGOTA ",
				"estadoSolicitud": "AUTORIZADA",
				"estadoTramite": "APROBADO",
				"fechaSolicitud": "19/09/2024",
				"identificador": "C 63535709",
				"nombreTramite": "Trámite expedición licencia conducción",
				"numeroSolicitud": "249765412",
				"registro": "RNC",
				"tramitesRealizados": "29"
			},
			{
				"descripcionTipoValidacion": null,
				"descripcionValidacion": null,
				"entidad": "CENTRO DE ENSEÑANZA AUTOMOVILISTICA EDWCAR AUTOPISTA NORTE ",
				"estadoSolicitud": "AUTORIZADA",
				"estadoTramite": "APROBADO",
				"fechaSolicitud": "16/09/2024",
				"identificador": "C 63535709",
				"nombreTramite": "TRÁMITE CERTIFICADO APTITUD EN CONDUCCIÓN",
				"numeroSolicitud": "249498842",
				"registro": "RNC",
				"tramitesRealizados": "35"
			},
			{
				"descripcionTipoValidacion": null,
				"descripcionValidacion": null,
				"entidad": "SECRETARIA DISTRITAL DE MOVILIDAD DE BOGOTA ",
				"estadoSolicitud": "AUTORIZADA",
				"estadoTramite": "APROBADO",
				"fechaSolicitud": "02/09/2024",
				"identificador": "FNQ366",
				"nombreTramite": "TRÁMITE LEVANTAMIENTO ALERTA",
				"numeroSolicitud": "248089667",
				"registro": "RNA",
				"tramitesRealizados": "26"
			},
			{
				"descripcionTipoValidacion": null,
				"descripcionValidacion": null,
				"entidad": "CENTRO DE RECONOCIMIENTO DE CONDUCTORES CERTIPASE SAS",
				"estadoSolicitud": "APROBADA",
				"estadoTramite": "APROBADO",
				"fechaSolicitud": "08/08/2024",
				"identificador": "C 63535709",
				"nombreTramite": "Tramite certificado aptitud fisica mental motriz",
				"numeroSolicitud": "245823594",
				"registro": "RNC",
				"tramitesRealizados": "38"
			},
			{
				"descripcionTipoValidacion": null,
				"descripcionValidacion": null,
				"entidad": "SECRETARIA DISTRITAL DE MOVILIDAD DE BOGOTA ",
				"estadoSolicitud": "REGISTRADA",
				"estadoTramite": "SOLICITADO",
				"fechaSolicitud": "29/03/2023",
				"identificador": "FNQ366",
				"nombreTramite": "TRÁMITE INSCRIPCIÓN ALERTA",
				"numeroSolicitud": "207145814",
				"registro": "RNA",
				"tramitesRealizados": "11"
			}
		],
		"sicovRequests": [],
		"totalLicenses": "1",
		"transitTaxes": {},
		"firstName": "ARLETH PATRICIA",
		"lastName": "RUEDA CORREA",
		"arrayName": ["ARLETH", "PATRICIA", "RUEDA", "CORREA"]
	},
	"signature": {
		"dateTime": "October 10, 2025 7:29 PM",
		"message": "Certified by Verifik.co"
	},
	"id": "3R2V0"
}
```

#### 200 (TI, datos ficticios)

Respuesta ilustrativa de una consulta `TI`. Todos los valores son ficticios. Una respuesta real usa los mismos campos que el ejemplo anterior.

```json
{
	"data": {
		"documentType": "TI",
		"documentNumber": "1002003001",
		"fullName": "ANA MARIA EJEMPLO FICTICIO",
		"firstName": "ANA MARIA",
		"lastName": "EJEMPLO FICTICIO",
		"arrayName": ["ANA", "MARIA", "EJEMPLO", "FICTICIO"],
		"driverStatus": "ACTIVO",
		"citizenStatus": "ACTIVA",
		"consultationDateTime": "2026-01-15T12:00:00.000Z",
		"inscriptionDate": "01/01/2020",
		"inscriptionNumber": "1002003001",
		"totalLicenses": "1",
		"licenses": [
			{
				"category": "A2",
				"status": "ACTIVA",
				"licenceNumber": "1002003001",
				"expeditionDate": "01/06/2024",
				"dueDate": "01/06/2034",
				"substratum": "1002003001"
			}
		],
		"infractions": {
			"nroPazYSalvo": "000000000000",
			"tieneMultas": "NO"
		},
		"aptitudeCertificates": [],
		"medicalCertificates": [],
		"requests": [],
		"sicovRequests": [],
		"ANSVpayments": [],
		"transitTaxes": {}
	},
	"signature": {
		"dateTime": "January 15, 2026 12:00 PM",
		"message": "Certified by Verifik.co"
	},
	"id": "EXAMP"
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
	"message": "missing documentType. missing documentNumber"
}
```

```json
{
	"code": "MissingParameter",
	"message": "missing documentNumber\n"
}
```

```json
{
	"code": "MissingParameter",
	"message": "missing documentType\n"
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

-   RUNT es el sistema de Registro Nacional de Tránsito de Colombia.
-   Las categorías de licencia incluyen B1 (autos), A2 (motocicletas), C1 (camiones), etc.
-   El estado "ACTIVA" indica que la licencia está actualmente válida.
-   Múltiples categorías de licencia pueden estar asociadas con un conductor.
-   `PA` es pasaporte, no PPT. Envíe `primerApellido` al consultar un pasaporte.
-   Los valores aceptados de `documentType` son **`CC`**, **`TI`**, **`CE`**, **`PA`** y **`PPT`**.
-   `TI` sin `primerApellido` se cobra como el precio de lista del conductor más el precio de lista de RUI (`GET /v2/co/rui`). Si no se resuelve el apellido, la respuesta es 409 y no hay cobro de RUI.
-   Enviar `primerApellido` en este endpoint v2 se cobra al precio Básico, el mismo que v3.

---

## Casos de Uso Empresariales

La API de consulta de licencia de conducción en RUNT es utilizada por múltiples sectores:

-   **Transporte y Logística**: Para verificar la elegibilidad del conductor y la validez de la licencia durante la contratación.
-   **Alquiler de Vehículos**: Para asegurar que los clientes tengan una licencia válida antes de entregar un vehículo.
-   **Aseguradoras**: Para evaluación de riesgos y emisión de pólizas basadas en el historial del conductor.
-   **Apps de Movilidad y Domicilios**: Para validar las credenciales de los conductores en tiempo real.

## Cumplimiento y Calidad de Datos

### Cumplimiento, disponibilidad y precisión

La API se conecta directamente con fuentes oficiales como el RUNT, garantizando:

-   Información verificada y actualizada.
-   Alta disponibilidad y tiempos de respuesta óptimos.
-   Cumplimiento normativo con regulaciones de transporte y KYC.
-   Protección de datos conforme a la Ley 1581 de 2012.

### Información técnica adicional

-   **Método**: GET
-   **Formato de respuesta**: JSON
-   **Frecuencia de actualización**: Tiempo real según fuente RUNT
-   **Fuente oficial**: Registro Único Nacional de Tránsito (RUNT), Colombia
-   **Cobertura**: Nacional

## Sobre Verifik

Verifik es una plataforma de verificación de identidad y cumplimiento que conecta empresas con fuentes oficiales en toda América Latina.
Sus soluciones API automatizan procesos de KYC, KYB, AML y validación de antecedentes, reduciendo el riesgo de fraude y fortaleciendo la confianza digital.
