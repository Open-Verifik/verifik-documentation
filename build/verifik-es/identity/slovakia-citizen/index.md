# Eslovaquia — Consulta y Validación de Identidad Ciudadana (KYC)

> La verificación de identidad y de empresario individual de Eslovaquia consulta a una persona o autónomo en la fuente oficial de este identificador (ICOSK). Envíe ese número en `documentNumber`. Úsela cuando el alta necesita el nombre legal, el estado de registro y los atributos de identidad que publica la fuente.
> Canonical docs: https://docs.verifik.co/verifik-es/identity/slovakia-citizen/

La **verificación de identidad y de empresario individual de Eslovaquia** consulta a una persona o autónomo en la fuente oficial de este identificador (ICOSK). Envíe ese número en `documentNumber`. Úsela cuando el alta necesita el nombre legal, el estado de registro y los atributos de identidad que publica la fuente.

`documentNumber` es obligatorio. `documentType` toma por defecto `ICOSK`. Omítalo para conservar ese valor o envíe `ICOSK` de forma explícita.

## Qué devuelve el registro

- Nombre legal de la persona o del autónomo
- Estado de registro
- Identificador consultado
- Atributos oficiales de identidad que publica la fuente

## Casos de uso

- Confirmar un autónomo o una persona registrada en Eslovaquia durante el alta.
- Cruzar el nombre legal del expediente con el identificador oficial.
- Guardar el estado de registro y los atributos de identidad que publica la fuente oficial.

---

## Referencia de la API

### Punto de acceso

```http
GET https://api.verifik.co/v2/sk/citizen
```

Consulte la fuente oficial de identidad y de autónomos de Eslovaquia con `documentNumber`. `documentType` elige la familia del identificador (ICOSK). Una respuesta correcta incluye el nombre legal, el estado de registro, el identificador enviado y los atributos oficiales de identidad que publica la fuente. Sirve para el KYC de una persona o un autónomo. El ejemplo muestra esos campos. Los valores en vivo salen de la fuente oficial.

### Encabezados

| Nombre | Valor | Descripción |
| :--- | :--- | :--- |
| Content-Type | `application/json` | Formato de la solicitud |
| Accept | `application/json` | Formato de la respuesta |
| Authorization | `Bearer <tu_token>` | Token JWT de autenticación del cliente |

### Parámetros

| Nombre | Tipo | Requerido | Ejemplo | Descripción |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | string | **Sí** | `31333532` | Número oficial de identidad o de contribuyente de la persona o del autónomo (ICOSK). |
| `documentType` | string | No | `ICOSK` | Identificador del tipo de documento. El valor por defecto es `ICOSK`. |

---

### Solicitud

#### Node.js / JavaScript

```javascript
import axios from "axios";

const options = {
  method: "GET",
  url: "https://api.verifik.co/v2/sk/citizen",
  params: {
    documentType: "ICOSK",
    documentNumber: "31333532",
  },
  headers: {
    Accept: "application/json",
    Authorization: "Bearer <tu_token>",
  },
};

try {
  const { data } = await axios.request(options);
  console.log(data);
} catch (error) {
  console.error(error.response ? error.response.data : error.message);
}
```

#### Python

```python
import requests

url = "https://api.verifik.co/v2/sk/citizen"
headers = {
    "Accept": "application/json",
    "Authorization": "Bearer <tu_token>",
}
params = {
    "documentType": "ICOSK",
    "documentNumber": "31333532",
}

response = requests.get(url, headers=headers, params=params)
print(response.json())
```

#### cURL

```bash
curl -X GET "https://api.verifik.co/v2/sk/citizen?documentType=ICOSK&documentNumber=31333532" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer <tu_token>"
```

---

### Respuesta

#### 200 (Registro encontrado)

```json
{
  "data": {
    "documentType": "ICOSK",
    "documentNumber": "31333532",
    "fullName": "Alex Example",
    "registrationStatus": "ACTIVE",
    "attributes": {
      "locality": "Bratislava",
      "postalCode": "811 01",
      "country": "Slovakia"
    }
  },
  "signature": {
    "dateTime": "November 27, 2026 12:00 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 409 (Parámetro faltante)

```json
{
  "code": "MissingParameter",
  "message": "missing documentNumber"
}
```

#### 404 (No encontrado)

```json
{
  "code": "NotFound",
  "message": "Record not found."
}
```

#### 401 (No autorizado)

```json
{
  "code": "UNAUTHORIZED",
  "message": "Authentication required"
}
```

#### 500 (Registro no disponible)

```json
{
  "code": "InternalServerError",
  "message": "The official registry is temporarily unavailable. Please retry shortly."
}
```

---

### Notas

- **Formato del identificador.** El IČO tiene 8 dígitos. Envíe solo dígitos, sin espacios.
- Identificador del tipo de documento. El valor por defecto es `ICOSK`.
- La etiqueta de estado del ejemplo ilustra el campo. El registro en vivo devuelve su propia etiqueta, que puede estar en el idioma local.
- Envíe `documentNumber` y, cuando deba nombrar la familia del identificador, `documentType`. Esos son los parámetros de cliente de esta ruta.
- El JSON de ejemplo ilustra los campos anteriores. Una llamada en vivo devuelve la ficha del registro para el identificador enviado.

---

## Pruebas en sandbox

Con la cuenta en modo sandbox, los mismos parámetros ejercitan esta ruta. La tabla describe la respuesta documentada para cada caso.

| Escenario | Parámetros | Resultado |
| :--- | :--- | :--- |
| **Identificador existente** | `documentType: "ICOSK"`, `documentNumber: "31333532"` | 200 con nombre legal, estado, identificador y domicilio o atributos de identidad cuando la fuente tiene el número. |
| **Sin documentNumber** | Omitir `documentNumber` | 409 `MissingParameter` si se omite `documentNumber`. |
| **Número desconocido** | `documentNumber: "000000000"` | 404 `NotFound` cuando el registro no tiene ficha para ese número. |

401 cuando falta el token bearer o es rechazado.
