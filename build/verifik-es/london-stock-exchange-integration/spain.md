# España — API pública Verifik

> Endpoints de España, sin indexar. Solo URL directa.

> Canonical docs: https://docs.verifik.co/verifik-es/london-stock-exchange-integration/spain/
[English version](/london-stock-exchange-integration/spain/) · **Español** (esta página)

# España

## 114. Verificar tarjeta de identidad española (DNI/NIE)

**Ubicación en la colección:** v2 › es › cedula › Verificar tarjeta de identidad española (DNI/NIE)

**Qué hace (resumen):**

Con la API de Verifik para España, puedes verificar fácilmente la validez de las tarjetas de identidad españolas (DNI/NIE) al proporcionar el número de documento y la fecha de vencimiento. La API devuelve una respuesta JSON que contiene el tipo de documento, número de documento, nombre completo, primer nombre, apellido y un array de nombres.

**Tipo de consulta:** `GET`

**Ejemplo de dirección completa** (con valores de ejemplo):

```
https://api.verifik.co/v2/es/cedula?documentType=DNIES&documentNumber=29731290H&expirationDate=27/03/2025
```

**Parámetros en la dirección (después del `?`):**

| Nombre | Valor de ejemplo | Notas |
| --- | --- | --- |
| documentType | DNIES | (Required) Tipo de documento. Parámetros permitidos: DNIES, NIE. |
| documentNumber | 29731290H | (Required) Número de documento de la persona a consultar, sin espacios ni puntos. |
| expirationDate | 27/03/2025 | (Condicional) Fecha de validez en formato `DD/MM/YYYY`. Obligatoria para `DNIES` y para `NIE` que no empiezan por `X`, `Y` o `Z`. No basta por sí sola para NIE con `X`, `Y` o `Z`. |
| supportNumber | E25758657 | (Condicional) Obligatorio para `NIE` que empiezan por `X`, `Y` o `Z`: `C` + 8 dígitos (certificado de registro de la UE) o `E` + 8 dígitos (TIE). |

**Cabeceras habituales:**

| Nombre | Valor de ejemplo |
| --- | --- |
| Accept | application/json |

**Ejemplo con la herramienta `curl` (para quien lo pida tu equipo técnico):**

```bash
curl -X GET "https://api.verifik.co/v2/es/cedula?documentType=DNIES&documentNumber=29731290H&expirationDate=27/03/2025" \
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

        "documentNumber": "29731290H",

        "documentType": "DNIES",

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

## 115. Verificar tarjeta de identidad española (DNI/NIE)

**Ubicación en la colección:** v2 › es › vehiculo › Verificar tarjeta de identidad española (DNI/NIE)

**Qué hace (resumen):**

Con la API de Verifik para España, puedes verificar fácilmente la validez de las tarjetas de identidad españolas (DNI/NIE) al proporcionar el número de documento y la fecha de vencimiento. La API devuelve una respuesta JSON que contiene el tipo de documento, número de documento, nombre completo, primer nombre, apellido y un array de nombres.

**Tipo de consulta:** `GET`

**Ejemplo de dirección completa** (con valores de ejemplo):

```
https://api.verifik.co/v2/es/vehicle?plate=5684CCD
```

**Parámetros en la dirección (después del `?`):**

| Nombre | Valor de ejemplo | Notas |
| --- | --- | --- |
| plate | 5684CCD | (Required) Número de documento de la persona a consultar, sin espacios ni puntos. |

**Cabeceras habituales:**

| Nombre | Valor de ejemplo |
| --- | --- |
| Accept | application/json |

**Ejemplo con la herramienta `curl` (para quien lo pida tu equipo técnico):**

```bash
curl -X GET "https://api.verifik.co/v2/es/vehicle?plate=5684CCD" \
  -H "Accept: application/json"
```

**Ejemplos de respuesta que guarda Postman:**

- **HTTP 200 (OK)**

```json
{

    "data": {

        "plate": "5684CCD",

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

## 116. empresa española (CIF)

**Ubicación en la colección:** v2 › es › Empresas › empresa española (CIF)

**Qué hace (resumen):**

Con la API de Verifik para España, puedes verificar fácilmente la validez de las tarjetas de identidad españolas (DNI/NIE) al proporcionar el número de documento y la fecha de vencimiento. La API devuelve una respuesta JSON que contiene el tipo de documento, número de documento, nombre completo, primer nombre, apellido y un array de nombres.

**Tipo de consulta:** `GET`

**Ejemplo de dirección completa** (con valores de ejemplo):

```
https://api.verifik.co/v2/es/company?documentType=NIF&documentNumber=A29268166
```

**Parámetros en la dirección (después del `?`):**

| Nombre | Valor de ejemplo | Notas |
| --- | --- | --- |
| documentType | NIF |  |
| documentNumber | A29268166 |  |

**Cabeceras habituales:**

| Nombre | Valor de ejemplo |
| --- | --- |
| Accept | application/json |

**Ejemplo con la herramienta `curl` (para quien lo pida tu equipo técnico):**

```bash
curl -X GET "https://api.verifik.co/v2/es/company?documentType=NIF&documentNumber=A29268166" \
  -H "Accept: application/json"
```

**Ejemplos de respuesta que guarda Postman:**

- **HTTP 200 (OK)**

```json
{

    "data": {

        "documentType": "NIF",

        "documentNumber": "A29268166",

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
