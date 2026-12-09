# Global - Consulta de Teléfono

> Consulte un número telefónico a nivel mundial vía GET o POST /v2/look-ups/phone. Devuelve el nombre del titular listado y campos de perfil relacionados cuando están disponibles. Precio dinámico — paga por cada componente de datos devuelto.
> Canonical docs: https://docs.verifik.co/verifik-es/identity/phone-lookup/

## Referencia de API

### Endpoint

```
https://api.verifik.co/v2/look-ups/phone
```

El servicio de Consulta de Teléfono resuelve un número móvil o fijo en cualquier país al **nombre del titular listado** y a campos de perfil relacionados cuando hay coincidencia. Envíe **`countryCode`** (código de llamada numérico) y **`phone`** (número nacional, sin prefijo de país) por **GET** (query) o **POST** (cuerpo JSON). Un `data` exitoso incluye `name`, `phone`, `countryCode` y puede incluir `score`, `gender`, `about`, `jobTitle`, `companyName`, `phones`, `addresses`, `internetAddresses`, `imId`, `access` y `enhanced`. Úselo para onboarding, detección de fraude y verificación de contactos — no como prueba OTP de tenencia del aparato.

Para enviar un código de un solo uso por SMS o WhatsApp, vea [Validaciones de Teléfono](/verifik-es/resources/validaciones-telefono).

#### Precio dinámico

`/v2/look-ups/phone` es el **paquete completo** y usa **precio dinámico**: cada solicitud se cobra como la suma de los componentes de datos que realmente se devolvieron. Nunca paga por un componente que no devolvió nada.

| Componente | Lo que agrega a la respuesta | Se cobra cuando | Mismo precio que |
| --- | --- | --- | --- |
| **Identidad** | `name`, `gender`, `addresses` | Se encuentra la identidad del titular | [`/v2/look-ups/id-enrichment`](/identity/phone-identity-enrichment) |
| **Detalles de línea** | `about` (operador) | Se devuelven detalles de la línea | [`/v2/look-ups/phone-basic`](/identity/phone-basic) |
| **Presencia en línea** | `internetAddresses` | Se encuentra al menos un servicio en línea registrado | [`/v2/look-ups/phone-social`](/identity/phone-social) |
| **Listado estándar** | `name` y campos básicos de perfil | No hay identidad, pero sí un listado estándar | El precio de lista de Consulta de Teléfono |

Cómo se cobra una solicitud:

1. Primero buscamos la **identidad del titular**.
2. Solo si se encuentra una identidad también obtenemos **detalles de línea** y **presencia en línea**, y usted paga cada uno que devuelva datos.
3. Si no hay identidad, buscamos un **listado estándar** y cobramos solo el precio del listado estándar.
4. Si no se encuentra nada, la respuesta es **404** y **no se cobra**.

Ejemplos (aplican los precios de su plan):

- Identidad + detalles de línea + presencia en línea → paga **Identidad + Detalles de línea + Presencia en línea**.
- Identidad + detalles de línea, sin servicios en línea → paga **Identidad + Detalles de línea**.
- Sin identidad, con listado estándar → paga el precio del **listado estándar**.
- Nada encontrado → **404**, sin cobro.

Las respuestas en caché se cobran igual, por los componentes que contiene la respuesta.

**¿Prefiere un precio fijo por llamada?** Use los endpoints de un solo componente. Cada uno devuelve solo sus datos y siempre cuesta lo mismo:

- [`/v2/look-ups/id-enrichment`](/identity/phone-identity-enrichment) — solo identidad del titular.
- [`/v2/look-ups/phone-basic`](/identity/phone-basic) — solo detalles de línea.
- [`/v2/look-ups/phone-social`](/identity/phone-social) — solo presencia en línea.

Los precios por plan de cada componente están en la página de precios de su panel. Envíe `includeCost=true` para ver el cobro en la respuesta: `billing.components` lista cada componente cobrado y sus créditos, y `creditsCharged` es el total.

### Headers

| Nombre         | Valor              |
| -------------- | ------------------ |
| Content-Type   | `application/json` |
| Authorization  | `Bearer <token>`   |

### Parámetros

| Nombre          | Tipo   | Requerido | Descripción                                                                 |
| --------------- | ------ | --------- | --------------------------------------------------------------------------- |
| `countryCode`   | string | Sí        | Código de llamada numérico, no ISO2. Ejemplo: `57` para Colombia, `1` para Estados Unidos. |
| `phone`         | string | Sí        | Número nacional de la línea a consultar, sin prefijo de país, espacios ni puntuación. |
| `includeCost`   | boolean | No       | `true` agrega `creditsCharged` y el desglose `billing.components` a la respuesta. |

### Solicitud

#### JavaScript

```javascript
import axios from "axios";

const options = {
  method: "GET",
  url: "https://api.verifik.co/v2/look-ups/phone",
  params: { countryCode: "57", phone: "3006094511" },
  headers: {
    Accept: "application/json",
    Authorization: "Bearer <tu_token>",
  },
};

try {
  const { data } = await axios.request(options);
  console.log(data);
} catch (error) {
  console.error(error);
}
```

#### Python

```python
import http.client

conn = http.client.HTTPSConnection("api.verifik.co")
payload = ""
headers = {"Authorization": "Bearer <tu_token>"}
conn.request("GET", "/v2/look-ups/phone?countryCode=57&phone=3006094511", payload, headers)
res = conn.getresponse()
data = res.read()
print(data.decode("utf-8"))
```

### Respuesta

#### 200

```json
{
  "data": {
    "about": "",
    "access": "",
    "addresses": [],
    "companyName": {},
    "countryCode": "57",
    "enhanced": "",
    "gender": "",
    "imId": "",
    "internetAddresses": [],
    "jobTitle": "",
    "name": "JANE DOE",
    "phone": "3006094511",
    "phones": [],
    "score": 0.9
  },
  "signature": {
    "dateTime": "March 13, 2024 10:48 PM",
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

#### 409 (Parámetros Faltantes)

```json
{
  "code": "MissingParameter",
  "message": "countryCode|phone is missing"
}
```

#### 409 (Origen no disponible)

```json
{
  "code": "Conflict",
  "message": "Endpoint out of service."
}
```

### Notas

- Se admiten **GET** y **POST**. POST envía los mismos campos en el cuerpo JSON.
- `countryCode` es el **código de llamada numérico** (por ejemplo `57`), no un código ISO2 como `CO`.
- Envíe `phone` como **número nacional solamente** — no vuelva a anteponer el código de país.
- Los campos de perfil además de `name`, `phone` y `countryCode` son opcionales y pueden omitirse.
- **Precio dinámico:** el cobro es la suma de los componentes devueltos (ver arriba). Para un precio fijo por llamada, use los endpoints de un solo componente.
- Un **404** significa que no hay listado (o el código de llamada es desconocido). **El 404 nunca se cobra.**
- La solicitud responde en 55 segundos. Una consulta lenta devuelve **409** con `Endpoint timed out, try again later.` y no se cobra.
- Esta ruta no tiene fixtures de sandbox. Las caídas temporales devuelven **409** con `Endpoint out of service.`
- Este endpoint **no** demuestra que quien llama posee el aparato. Para verificación OTP, use [Validaciones de Teléfono](/verifik-es/resources/validaciones-telefono).
