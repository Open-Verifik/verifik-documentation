# Colombia — CE (Cédula de Extranjería)

> Valida la CE ante Migración Colombia mediante GET /v2/co/foreigner-id/ce.
> Canonical docs: https://docs.verifik.co/verifik-es/identidad/colombia-ce/

Verifik valida registros de **CE** publicados por **Migración Colombia** para KYC, elegibilidad y cumplimiento.

## Qué devuelve la API

- **Estado** (p. ej. **VIGENTE**) y fechas clave, incluidas **expedición** y **vencimiento** cuando la fuente las entrega
- **Nombre** estructurado y metadatos del documento **CE**
- Respuesta **firmada**; caché opcional

## Referencia de API

### Endpoint

```
GET https://api.verifik.co/v2/co/foreigner-id/ce
```

La misma integración está disponible como **`POST`** con cuerpo JSON con los mismos campos. En **`GET`** usa **parámetros de query** como abajo.

### Encabezados

| Nombre | Valor |
| --- | --- |
| Accept | `application/json` |
| Authorization | `Bearer <token>` |

### Requisitos del documento

**¿Para quién es?** **Extranjeros** con residencia legal en Colombia que tienen *Cédula de Extranjería* (**CE**). No es para ciudadanos colombianos (**CC** — [Ciudadano colombiano](/verifik-es/validacion-identidad/colombia/ciudadano-colombiano)) ni para **PPT** o **PEP** migratorio.

| Campo | Orientación |
| --- | --- |
| **`documentNumber`** | Número de CE, **solo dígitos**. En Colombia suele tener **6 o 7 dígitos** (longitud variable). Ejemplos: `712046`, `1156043`. |
| **`expeditionDate`** | Fecha de expedición en **`DD/MM/AAAA`** (ej. `15/06/2020`). Obligatoria — formato incorrecto suele devolver **409**. |

Guía completa: [Guía de documentos](/verifik-es/validacion-identidad/colombia/guia-documentos-identidad-colombia).

### Parámetros

| nombre | tipo | requerido | descripción |
| --- | --- | --- | --- |
| `documentNumber` | string | sí | Número de CE, **solo dígitos**. Normalmente **6–7 dígitos** en Colombia. Ejemplos: `712046`, `1156043`. |
| `expeditionDate` | string | sí | Fecha de expedición en **`DD/MM/AAAA`** (ej. `15/06/2020`). Debe coincidir con el documento. |

### Solicitud

#### JavaScript

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v2/co/foreigner-id/ce", {
	params: {
		documentNumber: "987654321",
		expeditionDate: "15/06/2020",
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

url = "https://api.verifik.co/v2/co/foreigner-id/ce"
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
params = {"documentNumber": "987654321", "expeditionDate": "15/06/2020"}
r = requests.get(url, headers=headers, params=params)
print(r.json())
```

### Respuesta

#### 200

```json
{
	"data": {
		"documentNumber": "987654321",
		"documentType": "CE",
		"expirationDate": "15/06/2030",
		"firstName": "MARIA",
		"fullName": "MARIA EJEMPLO PEREZ",
		"lastName": "EJEMPLO PEREZ",
		"status": "VIGENTE"
	},
	"signature": {
		"dateTime": "April 20, 2026 10:00 AM",
		"message": "Certified by Verifik.co"
	},
	"id": "CE01A"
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
	"message": "expeditionDate must be a valid date in DD/MM/YYYY format"
}
```

## Características

- **Consulta oficial de CE** ante Migración Colombia
- **Vigencia y fechas** cuando la fuente las devuelve
## Casos de uso

- **Onboarding** de residentes extranjeros con CE colombiana
- **Banca, empleo y cumplimiento** que requieran confirmar estado migratorio

### Notas

- **`expeditionDate`** debe estar en **`DD/MM/AAAA`**; formatos incorrectos suelen devolver **409**.
- **`GET`** y **`POST`** comparten el mismo manejador; usa **`POST`** si prefieres JSON en el cuerpo.
- Cambios en el portal o indisponibilidad pueden producir **404** / **500**.
