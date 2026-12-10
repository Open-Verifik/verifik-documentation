# Inicio rápido

> Canonical docs: https://docs.verifik.co/verifik-es/quickstart/
{/* BORRADOR. Quitar `unlisted: true` y cada aviso "Por confirmar" antes de publicar. */}

# Inicio rápido

Haz tu primera llamada a la API de Verifik: crea una cuenta, obtén un token, prueba una consulta gratuita que enmascara parte del nombre y luego llama a la API de cédula de Colombia.

## 1. Crea una cuenta y obtén tu llave de API {#create-account}

[Crea una cuenta gratuita de Verifik](https://access.verifik.co/sign-up/6332941ccde4f719d9c00f9e). Las cuentas nuevas reciben **$10 de crédito de bienvenida** y la mayoría de las APIs no consumen crédito en modo sandbox (consulta los [precios](https://verifik.co/precios/)). Administras la cuenta desde el panel en [app.verifik.co](https://app.verifik.co/).

Tu llave de API es un token bearer (JWT). Solicita un código de un solo uso por correo y confírmalo para recibir el token. Ambas llamadas están documentadas en [Acceso con API Key vía Email](./autenticacion/api-key-acceso-por-email.mdx); también existe la [versión por teléfono](./autenticacion/api-key-acceso-por-telefono.mdx).

```bash title="1 · Solicita el código (llega a tu correo)"
curl -X POST "https://api.verifik.co/v2/projects/email-login?email=you@example.com" \
  -H "Accept: application/json"
```

```bash title="2 · Confirma el código y recibe tu token"
curl -X POST "https://api.verifik.co/v2/projects/email-login/confirm" \
  -H "Accept: application/json" \
  -H "Content-Type: application/json" \
  -d '{"email":"you@example.com","otp":"123456"}'
```

```json title="Respuesta"
{
  "data": {
    "accessToken": "<jwt>",
    "tokenType": "bearer"
  }
}
```

Guarda el token en una variable de entorno. Los ejemplos siguientes lo leen desde `VERIFIK_TOKEN`.

```bash
export VERIFIK_TOKEN="<paste data.accessToken here>"
```

> **WARNING: Mantenlo en secreto**
Usa el token solo desde tu servidor. Nunca lo incluyas en un bundle de navegador, una app móvil ni un repositorio público.

¿Ya iniciaste sesión? También puedes crear o copiar un token API en Smart-Agent, en [**Settings → API Tokens**](https://ai.verifik.co/settings/api-key), el mismo lugar que usa la [configuración de MCP](./ai/mcp.mdx).

## 2. Pruébalo gratis, sin llave {#try-free}

Antes de gastar crédito, llama a un endpoint público. Pon en `DOCUMENT_NUMBER` tu propio número de documento, o uno que tengas permiso de consultar. **No necesita token** y devuelve el nombre de la persona **parcialmente enmascarado**, así puedes ver la forma de una respuesta real sin riesgo.

```bash title="Consulta gratuita · sin encabezado Authorization"
curl -G "https://api.verifik.co/v2/co/public/cedula" \
  --data-urlencode "documentType=CC" \
  --data-urlencode "documentNumber=$DOCUMENT_NUMBER"
```

### Cómo funciona el enmascarado {#masking}

Cada palabra del nombre conserva sus dos primeras y sus dos últimas letras; las letras intermedias se reemplazan por `*`. Por ejemplo, `MORALES` llega como `MO***ES` y `CASTRO` como `CA**RO`. La respuesta de abajo es una ilustración con un nombre inventado (CARLOS ANDRES MORALES CASTRO), no un registro real.

```json title="200 · respuesta"
{
  "data": {
    "documentNumber": "123456789",
    "documentType": "CC",
    "firstLastName": "…",
    "firstName": "CA**OS AN**ES",
    "fullName": "CA**OS AN**ES MO***ES CA**RO",
    "gender": "M",
    "lastName": "MO***ES CA**RO",
    "nameSplitConfidence": "high",
    "names": "…",
    "secondLastName": "…"
  }
}
```

| Campo | Qué significa |
| --- | --- |
| `documentNumber`, `documentType` | Eco de lo que enviaste. |
| `firstName`, `lastName`, `fullName` | Nombres, apellidos y nombre completo, enmascarados. |
| `gender` | `"M"` o `"F"`. Si la fuente no devuelve el género, Verifik lo infiere a partir del primer nombre (por ejemplo CARLOS → `"M"`, CARLA → `"F"`). |
| `nameSplitConfidence` | `"high"` o `"low"`. Si la fuente devuelve el nombre en una sola cadena, Verifik lo separa en nombres y apellidos; este campo indica qué tan segura es esa separación. Con `"low"`, revisa `names`, `firstLastName` y `secondLastName`. |
| `names`, `firstLastName`, `secondLastName` | Aquí aparecen como `…`. |

:::caution[Por confirmar — bloqueante]
Hoy el endpoint real devuelve `names`, `firstLastName` y `secondLastName` **sin enmascarar**. Deben enmascararse o eliminarse en la API antes de publicar esta página.

Una respuesta gratuita **no está certificada**: a diferencia de la API autenticada, no trae `signature` ni `id`. Úsala para explorar el formato, no como prueba de identidad.

### Endpoints gratuitos {#free-endpoints}

| Endpoint | Cobertura | Parámetros |
| --- | --- | --- |
| `GET /v2/co/public/cedula` | 🇨🇴 Colombia | `documentType`, `documentNumber` |
| `GET /v2/br/public/cedula` | 🇧🇷 Brasil | `documentType`, `documentNumber`, `dateOfBirth` (DD/MM/AAAA) |
| `GET /v2/pe/public/cedula`, `/v2/ar/public/cedula`, `/v2/cl/public/cedula` | 🇵🇪 Perú · 🇦🇷 Argentina · 🇨🇱 Chile | `documentType`, `documentNumber` |
| `GET /v2/ve/public/cedula` | 🇻🇪 Venezuela | `documentNumber` |
| `GET /v2/{co,br,pe,ar,cl}/public/vehicle` | Vehículos | `plate` |
| `GET /v2/co/public/registraduria/votacion` | 🇨🇴 Colombia · puesto de votación | `documentNumber` |

Los valores de `documentType` aceptados cambian según el país y el endpoint. Revisa la página de cada uno antes de llamarlo: [Colombia](./identity/colombia.mdx), [Brasil](./identity/brazil.mdx), [Perú](./identity/peru.mdx), [Argentina](./identity/argentina.mdx), [Chile](./identity/chile.mdx), [Venezuela](./identity/venezuela.mdx) y las [páginas de vehículos](./validacion-vehiculos/colombia.md).

:::caution[Por confirmar]
Cuáles quiere Verifik listar públicamente, los límites de uso (hoy no se devuelven encabezados de límite) y la salida enmascarada de cada uno (solo la cédula de Colombia se comprobó de punta a punta).

## 3. Haz tu primera llamada: cédula Colombia {#first-call}

Consulta a un ciudadano colombiano con `GET /v2/co/cedula`. Envía el token del paso 1 como bearer token.

| Parámetro | Tipo | Obligatorio | Descripción |
| --- | --- | --- | --- |
| `documentType` | string | Sí | En este endpoint, `CC` (cédula de ciudadanía) o `PPT` (permiso por protección temporal). Otros endpoints aceptan otros valores; ver [API para validar cédula en Colombia](./identity/colombia.mdx). |
| `documentNumber` | string | Sí | De 5 a 10 caracteres, sin espacios ni puntos. |

#### cURL

```bash
curl -G "https://api.verifik.co/v2/co/cedula" \
  --data-urlencode "documentType=CC" \
  --data-urlencode "documentNumber=10000001" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer $VERIFIK_TOKEN"
```

#### Node.js (fetch)

```js
const params = new URLSearchParams({
  documentType: "CC",
  documentNumber: "10000001",
});

const res = await fetch(`https://api.verifik.co/v2/co/cedula?${params}`, {
  headers: {
    Accept: "application/json",
    Authorization: `Bearer ${process.env.VERIFIK_TOKEN}`,
  },
});

const body = await res.json();
if (!res.ok) throw new Error(`${res.status} ${body.code}: ${body.message}`);

console.log(body.data.fullName);
```

#### Python (requests)

```python
import os
import requests

res = requests.get(
    "https://api.verifik.co/v2/co/cedula",
    params={"documentType": "CC", "documentNumber": "10000001"},
    headers={
        "Accept": "application/json",
        "Authorization": f"Bearer {os.environ['VERIFIK_TOKEN']}",
    },
    timeout=30,
)

body = res.json()
if not res.ok:
    raise RuntimeError(f"{res.status_code} {body.get('code')}: {body.get('message')}")

print(body["data"]["fullName"])
```

> **INFO: Modo sandbox**
No hay un host sandbox aparte: el modo sandbox es una opción de tu cuenta en `https://api.verifik.co`. Mientras está activo, las llamadas devuelven datos de prueba sintéticos y no consumen crédito (OCR Scan Studio, Scan Pro y Scan Agent se cobran igual). El número de prueba `10000001` devuelve la persona de abajo; `10000001`–`10000010` son personas de prueba fijas, `90040401` devuelve `404` y `90050001` devuelve `500`. Ver [cómo funciona el modo sandbox](./access/uso-mau-y-sandbox.md#apis-de-verificación).

> **INFO: Producción**
Para registros reales, desactiva el modo sandbox y envía un número real a la misma URL. Esta consulta se cobra por llamada (precio de lista $0,30; ver [precios](https://verifik.co/precios/)). Referencia: [API para validar cédula en Colombia](./identity/colombia.mdx).

## 4. Lee la respuesta {#read-response}

La API autenticada envuelve el registro en un sobre firmado: `data` contiene a la persona, `signature` certifica la respuesta e `id` la identifica. Los nombres llegan completos.

```json title="200 · respuesta (estructura según la documentación; valores de la persona de prueba del modo sandbox)"
{
  "data": {
    "arrayName": ["MARIA", "ELENA", "LOPEZ", "GARCIA"],
    "documentNumber": "10000001",
    "documentType": "CC",
    "firstName": "MARIA ELENA",
    "fullName": "MARIA ELENA LOPEZ GARCIA",
    "lastName": "LOPEZ GARCIA"
  },
  "signature": {
    "dateTime": "<date and time>",
    "message": "Certified by Verifik.co"
  },
  "id": "<response id>"
}
```

| Campo | Qué significa |
| --- | --- |
| `data` | El registro encontrado para el documento que enviaste. |
| `documentType`, `documentNumber` | Eco de tu solicitud. |
| `firstName`, `lastName` | Nombres y apellidos, como están registrados. |
| `fullName` | Nombres seguidos de apellidos. |
| `arrayName` | El mismo nombre dividido en palabras, primero los nombres. |
| `signature` | `message` es `"Certified by Verifik.co"`; `dateTime` indica cuándo se emitió. |
| `id` | Identificador de esta respuesta. |

| | Consulta gratuita (paso 2) | Autenticada (paso 3) |
| --- | --- | --- |
| Requiere token | No | Sí, token bearer |
| Nombre | Enmascarado con `*` | Completo |
| `signature` e `id` | No incluidos | Incluidos |
| Costo | Gratis | Se cobra por llamada; gratis en modo sandbox |

## 5. Maneja los errores {#errors}

| HTTP | Código · mensaje | Cuándo | Qué hacer |
| --- | --- | --- | --- |
| `401` | — | Token ausente o rechazado. El cuerpo apunta a las rutas de inicio de sesión. | Envía `Authorization: Bearer <token>`. |
| `400` | `ERROR` · `invalid_otp` | Código de un solo uso incorrecto al confirmar el login por correo. | Solicita un código nuevo y reintenta. |
| `404` | `NotFound` · `invalid_email` | El correo no está registrado. | Revisa la dirección o crea una cuenta. |
| `404` | `NotFound` · `Record not found.` | No existe registro para ese documento. | Revisa el número y el tipo. |
| `409` | `MissingParameter` · `missing documentType` / `missing documentNumber` | Falta un parámetro obligatorio. | Envía ambos parámetros. |
| `409` | `MissingParameter` · `documentType must be one of: [CC,PPT]` | Tipo de documento no soportado en `/v2/co/cedula`. | Usa `CC` o `PPT`. |
| `409` | `Endpoint_out_of_service` | La fuente oficial no está disponible temporalmente. | Reintenta más tarde. |

Consulta los [códigos de estado de la Referencia API](./api-reference/overview.mdx) para la lista completa.

:::caution[Por confirmar]
El error cuando la cuenta se queda sin crédito (según el código del backend, aún sin observar en vivo: `403` con `{"message":"You don't have enough credits to perform this action","code":"FORBIDDEN"}`), el comportamiento `429` en estos endpoints (la Referencia API dice revisar `Retry-After`, pero ese encabezado no apareció en el endpoint gratuito).

## 6. Próximos pasos {#next-steps}

- [Webhooks](./resources/webhooks/webhooks.mdx): recibe un aviso cuando termine un proceso asíncrono.
- [Explorador de cobertura](https://verifik.co/cobertura/): cada país y API, con parámetros y precio por plan.
- [Catálogo SmartCheck](./smartcheck/smartcheck.md): explora los endpoints documentados.
- [IA y MCP](./ai/mcp.mdx): conecta Cursor, Claude o Codex al catálogo en `mcp.verifik.co`.
- [Precios](https://verifik.co/precios/): crédito de bienvenida, pago por uso y planes.
