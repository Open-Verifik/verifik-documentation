# Venezuela — API pública Verifik

> Endpoints de Venezuela, sin indexar. Solo URL directa.

> Canonical docs: https://docs.verifik.co/verifik-es/london-stock-exchange-integration/venezuela/
[English version](/london-stock-exchange-integration/venezuela/) · **Español** (esta página)

# Venezuela

## 123. Verificación de Cédula de Identidad Venezolana

**Ubicación en la colección:** v2 › ve › cedula › Verificación de Cédula de Identidad Venezolana

**Qué hace (resumen):**

La API de Verificación de Cédula de Identidad Venezolana permite a los usuarios verificar la autenticidad de una cédula de identidad venezolana proporcionando el número de documento. La API devuelve el nombre completo del titular, el nombre y apellido por separado, y el tipo de documento.

Esta información puede ser utilizada por empresas y organizaciones para verificar la identidad de sus clientes, empleados o socios.

**Tipo de consulta:** `GET`

**Ejemplo de dirección completa** (con valores de ejemplo):

```
https://api.verifik.co/v2/ve/cedula?documentNumber=31802329
```

**Parámetros en la dirección (después del `?`):**

| Nombre | Valor de ejemplo | Notas |
| --- | --- | --- |
| documentNumber | 31802329 |  |

**Cabeceras habituales:**

| Nombre | Valor de ejemplo |
| --- | --- |
| Accept | application/json |

**Ejemplo con la herramienta `curl` (para quien lo pida tu equipo técnico):**

```bash
curl -X GET "https://api.verifik.co/v2/ve/cedula?documentNumber=31802329" \
  -H "Accept: application/json"
```

**Ejemplos de respuesta que guarda Postman:**

- **HTTP 200 (OK)**

```json
{

    "data": {

        "documentNumber": "31802329"

    },

    "signature": {

        "dateTime": "April 8, 2026 11:00 PM",

        "message": "Certified by Verifik.co"

    },

    "id": "GNRC1"

}
```

- **HTTP 404 (Not Found)**

```json
{

    "code": "NotFound",

    "message": "Record not found."

}
```

- **HTTP 409 (Conflict)**

```json
{

    "code": "Conflict",

    "message": "Endpoint out of service."

}
```

---

## 124. Verificación de Cédula de Identidad Venezolana

**Ubicación en la colección:** v2 › ve › cedula extranjera › Verificación de Cédula de Identidad Venezolana

**Qué hace (resumen):**

La API de Verificación de Cédula de Identidad Venezolana permite a los usuarios verificar la autenticidad de una cédula de identidad venezolana proporcionando el número de documento. La API devuelve el nombre completo del titular, el nombre y apellido por separado, y el tipo de documento.

Esta información puede ser utilizada por empresas y organizaciones para verificar la identidad de sus clientes, empleados o socios.

**Tipo de consulta:** `GET`

**Ejemplo de dirección completa** (con valores de ejemplo):

```
https://api.verifik.co/v2/ve/foreigner-id?documentNumber=27976032
```

**Parámetros en la dirección (después del `?`):**

| Nombre | Valor de ejemplo | Notas |
| --- | --- | --- |
| documentNumber | 27976032 | (Required) Número de documento a consultar, sin espacios ni puntos. |

**Cabeceras habituales:**

| Nombre | Valor de ejemplo |
| --- | --- |
| Accept | application/json |

**Ejemplo con la herramienta `curl` (para quien lo pida tu equipo técnico):**

```bash
curl -X GET "https://api.verifik.co/v2/ve/foreigner-id?documentNumber=27976032" \
  -H "Accept: application/json"
```

**Ejemplos de respuesta que guarda Postman:**

- **HTTP 200 (OK)**

```json
{

    "data": {

        "documentNumber": "27976032"

    },

    "signature": {

        "dateTime": "April 8, 2026 11:00 PM",

        "message": "Certified by Verifik.co"

    },

    "id": "GNRC1"

}
```

- **HTTP 404 (Not Found)**

```json
{

    "code": "NotFound",

    "message": "Record not found."

}
```

- **HTTP 409 (Conflict)**

```json
{

    "code": "Conflict",

    "message": "Endpoint out of service."

}
```

---

## 125. venezuela publico

**Ubicación en la colección:** v2 › ve › Publico › venezuela publico

**Tipo de consulta:** `GET`

**Ejemplo de dirección completa** (con valores de ejemplo):

```
https://api.verifik.co/v2/ve/public/cedula?documentNumber=25622914
```

**Parámetros en la dirección (después del `?`):**

| Nombre | Valor de ejemplo | Notas |
| --- | --- | --- |
| documentNumber | 25622914 |  |

**Ejemplo con la herramienta `curl` (para quien lo pida tu equipo técnico):**

```bash
curl -X GET "https://api.verifik.co/v2/ve/public/cedula?documentNumber=25622914"
```

**Ejemplos de respuesta que guarda Postman:**

- **HTTP 200 (OK)**

```json
{

    "data": {

        "documentNumber": "25622914"

    },

    "signature": {

        "dateTime": "April 8, 2026 11:00 PM",

        "message": "Certified by Verifik.co"

    },

    "id": "GNRC1"

}
```

- **HTTP 404 (Not Found)**

```json
{

    "code": "NotFound",

    "message": "Record not found."

}
```

- **HTTP 409 (Conflict)**

```json
{

    "code": "Conflict",

    "message": "Endpoint out of service."

}
```

---
