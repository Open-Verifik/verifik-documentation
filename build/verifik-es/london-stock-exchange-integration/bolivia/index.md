# Bolivia — API pública Verifik

> Endpoints de Bolivia, sin indexar. Solo URL directa.

> Canonical docs: https://docs.verifik.co/verifik-es/london-stock-exchange-integration/bolivia/
[English version](/london-stock-exchange-integration/bolivia/) · **Español** (esta página)

# Bolivia

## 4. Cedula Boliviana

**Ubicación en la colección:** v2 › bo › cedula › Cedula Boliviana

**Qué hace (resumen):**

La API de Identificación de Ciudadano Boliviano le permite obtener información básica sobre un ciudadano boliviano basada en su número de identificación nacional y fecha de nacimiento.

**Tipo de consulta:** `GET`

**Ejemplo de dirección completa** (con valores de ejemplo):

```
https://api.verifik.co/v2/bo/cedula?documentType=CI&documentNumber=4511200&dateOfBirth=27/03/1978
```

**Parámetros en la dirección (después del `?`):**

| Nombre | Valor de ejemplo | Notas |
| --- | --- | --- |
| documentType | CI | (Required) Tipo de documento. Valor permitido: CI. |
| documentNumber | 4511200 |  |
| dateOfBirth | 27/03/1978 | (Required) Fecha de nacimiento de la persona a consultar. Formato DD/MM/YYYY (día/mes/año). |

**Cabeceras habituales:**

| Nombre | Valor de ejemplo |
| --- | --- |
| Accept | application/json |

**Ejemplo con la herramienta `curl` (para quien lo pida tu equipo técnico):**

```bash
curl -X GET "https://api.verifik.co/v2/bo/cedula?documentType=CI&documentNumber=4511200&dateOfBirth=27/03/1978" \
  -H "Accept: application/json"
```

**Ejemplos de respuesta que guarda Postman:**

- **HTTP 200 (OK)**

```json
{

    "data": {

        "arrayName": [

            "LIDIA",

            "IRIARTE",

            "TORREZ"

        ],

        "dateOfBirth": "1978-03-27",

        "documentNumber": "4511200",

        "documentType": "CI",

        "firstName": "LIDIA",

        "fullName": "LIDIA IRIARTE TORREZ",

        "lastName": "IRIARTE TORREZ"

    },

    "signature": {

        "dateTime": "April 9, 2026 2:51 PM",

        "message": "Certified by Verifik.co"

    },

    "id": "91IL9"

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

## 5. Vehiculo Boliviano

**Ubicación en la colección:** v2 › bo › vehiculo › Vehiculo Boliviano

**Qué hace (resumen):**

La API de Identificación de Ciudadano Boliviano le permite obtener información básica sobre un ciudadano boliviano basada en su número de identificación nacional y fecha de nacimiento.

**Tipo de consulta:** `GET`

**Ejemplo de dirección completa** (con valores de ejemplo):

```
https://api.verifik.co/v2/bo/vehicle?plate=1852PHD
```

**Parámetros en la dirección (después del `?`):**

| Nombre | Valor de ejemplo | Notas |
| --- | --- | --- |
| plate | 1852PHD | (Required) Tipo de documento. Valor permitido: CI. |

**Cabeceras habituales:**

| Nombre | Valor de ejemplo |
| --- | --- |
| Accept | application/json |
| User-Agent |  |

**Ejemplo con la herramienta `curl` (para quien lo pida tu equipo técnico):**

```bash
curl -X GET "https://api.verifik.co/v2/bo/vehicle?plate=1852PHD" \
  -H "Accept: application/json" \
  -H "User-Agent: "
```

**Ejemplos de respuesta que guarda Postman:**

- **HTTP 200 (OK)**

```json
{

    "data": {

        "Policy": "71063790",

        "brand": "TOYOTA",

        "clase": "VAGONETA",

        "declaratory": "ACHOCALLA",

        "plate": "1852PHD",

        "service": "PARTICULAR",

        "type": "LAND CRUISER PRADO"

    },

    "signature": {

        "dateTime": "April 9, 2026 12:22 AM",

        "message": "Certified by Verifik.co"

    },

    "id": "JO37I"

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

## 6. Empresa Boliviana

**Ubicación en la colección:** v2 › bo › company › Empresa Boliviana

**Qué hace (resumen):**

La API de Identificación de Ciudadano Boliviano le permite obtener información básica sobre un ciudadano boliviano basada en su número de identificación nacional y fecha de nacimiento.

**Tipo de consulta:** `GET`

**Ejemplo de dirección completa** (con valores de ejemplo):

```
https://api.verifik.co/v2/bo/company?documentType=NIT&documentNumber=5287278014
```

**Parámetros en la dirección (después del `?`):**

| Nombre | Valor de ejemplo | Notas |
| --- | --- | --- |
| documentType | NIT |  |
| documentNumber | 5287278014 |  |

**Cabeceras habituales:**

| Nombre | Valor de ejemplo |
| --- | --- |
| Accept | application/json |

**Ejemplo con la herramienta `curl` (para quien lo pida tu equipo técnico):**

```bash
curl -X GET "https://api.verifik.co/v2/bo/company?documentType=NIT&documentNumber=5287278014" \
  -H "Accept: application/json"
```

**Ejemplos de respuesta que guarda Postman:**

- **HTTP 200 (OK)**

```json
{

    "data": {

        "NIT": "5287278014",

        "businessName": "JIMMY WILSON ORELLANA CALVI",

        "dateLastState": "04/03/2016",

        "documentNumber": "5287278014",

        "documentType": "NIT",

        "status": "ACTIVO"

    },

    "signature": {

        "dateTime": "April 9, 2026 2:51 PM",

        "message": "Certified by Verifik.co"

    },

    "id": "11PT4"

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
