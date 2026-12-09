# Costa Rica — API pública Verifik

> Endpoints de Costa Rica, sin indexar. Solo URL directa.

> Canonical docs: https://docs.verifik.co/verifik-es/london-stock-exchange-integration/costa-rica/
[English version](/london-stock-exchange-integration/costa-rica/) · **Español** (esta página)

# Costa Rica

## 84. Información de la Cédula de Identidad Nacional de Costa Rica

**Ubicación en la colección:** v2 › cr › cedula › Información de la Cédula de Identidad Nacional de Costa Rica

**Qué hace (resumen):**

Esta API le permite verificar la autenticidad de una Cédula de Identidad Nacional costarricense al proporcionar el número de documento. La respuesta incluye el nombre completo del titular de la tarjeta, así como sus nombres y apellidos por separado.

**Tipo de consulta:** `GET`

**Ejemplo de dirección completa** (con valores de ejemplo):

```
https://api.verifik.co/v2/cr/cedula?documentType=CCCR&documentNumber=206820588
```

**Parámetros en la dirección (después del `?`):**

| Nombre | Valor de ejemplo | Notas |
| --- | --- | --- |
| documentType | CCCR | (Required) Tipo de documento. Parametro permitido: CCCR. |
| documentNumber | 206820588 | (Required) Número de documento a consultar, sin espacios ni puntos. |

**Cabeceras habituales:**

| Nombre | Valor de ejemplo |
| --- | --- |
| Accept | application/json |

**Ejemplo con la herramienta `curl` (para quien lo pida tu equipo técnico):**

```bash
curl -X GET "https://api.verifik.co/v2/cr/cedula?documentType=CCCR&documentNumber=206820588" \
  -H "Accept: application/json"
```

**Ejemplos de respuesta que guarda Postman:**

- **HTTP 200 (OK)**

```json
{

    "data": {

        "arrayName": [

            "APELLIDO",

            "NOMBRE",

            "SEGUNDO"

        ],

        "documentNumber": "206820588",

        "documentType": "CCCR",

        "firstName": "NOMBRE SEGUNDO",

        "fullName": "NOMBRE SEGUNDO APELLIDO",

        "lastName": "APELLIDO"

    },

    "signature": {

        "dateTime": "April 8, 2026 11:00 PM",

        "message": "Certified by Verifik.co"

    },

    "id": "IDNT1"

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

    "code": "MissingParameter",

    "message": "documentNumber maximum length exceeded.\n"

}
```

---

## 85. company Costa Rica

**Ubicación en la colección:** v2 › cr › company › company Costa Rica

**Qué hace (resumen):**

Esta API le permite verificar la autenticidad de una Cédula de Identidad Nacional costarricense al proporcionar el número de documento. La respuesta incluye el nombre completo del titular de la tarjeta, así como sus nombres y apellidos por separado.

**Tipo de consulta:** `GET`

**Ejemplo de dirección completa** (con valores de ejemplo):

```
https://api.verifik.co/v2/cr/company?documentType=NITE&documentNumber=3101122876
```

**Parámetros en la dirección (después del `?`):**

| Nombre | Valor de ejemplo | Notas |
| --- | --- | --- |
| documentType | NITE | (Required) Tipo de documento. Valor permitido: NITE. |
| documentNumber | 3101122876 | (Required) Número de documento a consultar, sin espacios ni puntos. |

**Cabeceras habituales:**

| Nombre | Valor de ejemplo |
| --- | --- |
| Accept | application/json |

**Ejemplo con la herramienta `curl` (para quien lo pida tu equipo técnico):**

```bash
curl -X GET "https://api.verifik.co/v2/cr/company?documentType=NITE&documentNumber=3101122876" \
  -H "Accept: application/json"
```

**Ejemplos de respuesta que guarda Postman:**

- **HTTP 200 (OK)**

```json
{

    "data": {

        "documentType": "NITE",

        "documentNumber": "3101122876",

        "legalName": "EMPRESA EJEMPLO SA",

        "status": "ACTIVO"

    },

    "signature": {

        "dateTime": "April 8, 2026 11:00 PM",

        "message": "Certified by Verifik.co"

    },

    "id": "CMPY1"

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

    "code": "MissingParameter",

    "message": "documentNumber invalid format."

}
```

---

## 86. PLACAS COSTARICA

**Ubicación en la colección:** v2 › cr › Vehiculos › PLACAS COSTARICA

**Qué hace (resumen):**

Esta API le permite verificar la autenticidad de una Cédula de Identidad Nacional costarricense al proporcionar el número de documento. La respuesta incluye el nombre completo del titular de la tarjeta, así como sus nombres y apellidos por separado.

**Tipo de consulta:** `GET`

**Ejemplo de dirección completa** (con valores de ejemplo):

```
https://api.verifik.co/v2/cr/vehicle?plate=123456
```

**Parámetros en la dirección (después del `?`):**

| Nombre | Valor de ejemplo | Notas |
| --- | --- | --- |
| plate | 123456 | 221242  123456 |

**Cabeceras habituales:**

| Nombre | Valor de ejemplo |
| --- | --- |
| Accept | application/json |

**Ejemplo con la herramienta `curl` (para quien lo pida tu equipo técnico):**

```bash
curl -X GET "https://api.verifik.co/v2/cr/vehicle?plate=123456" \
  -H "Accept: application/json"
```

**Ejemplos de respuesta que guarda Postman:**

- **HTTP 200 (OK)**

```json
{

    "data": {

        "plate": "123456",

        "brand": "MAKE",

        "model": "MODEL",

        "year": "2020",

        "vehicleType": "SEDAN"

    },

    "signature": {

        "dateTime": "April 8, 2026 11:00 PM",

        "message": "Certified by Verifik.co"

    },

    "id": "VHCL1"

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

    "code": "MissingParameter",

    "message": "plate format invalid."

}
```

---
