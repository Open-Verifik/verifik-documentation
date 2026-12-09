# Argentina — API pública Verifik

> Endpoints de Argentina, sin indexar. Solo URL directa.

> Canonical docs: https://docs.verifik.co/verifik-es/london-stock-exchange-integration/argentina/
[English version](/london-stock-exchange-integration/argentina/) · **Español** (esta página)

# Argentina

## 1. Cedula Argentina

**Ubicación en la colección:** v2 › ar › cedula › Cedula Argentina

**Qué hace (resumen):**

La API de verificación de Documento Nacional de Identidad (DNI) Argentino permite a los desarrolladores verificar la autenticidad de un documento de identidad argentino (Documento Nacional de Identidad, o DNI) al proporcionar el número de DNI. La API devuelve información como el nombre completo de la persona, el nombre y apellido por separado, y el número de DNI.

Esta información se puede utilizar para diversos fines, como verificar la identidad de un cliente o validar la información proporcionada por un usuario.

**Tipo de consulta:** `GET`

**Ejemplo de dirección completa** (con valores de ejemplo):

```
https://api.verifik.co/v2/ar/cedula?documentType=DNIAR&documentNumber=33016244
```

**Parámetros en la dirección (después del `?`):**

| Nombre | Valor de ejemplo | Notas |
| --- | --- | --- |
| documentType | DNIAR | (Required) Tipo de documento. Valor permitido: DNIAR. |
| documentNumber | 33016244 |  |

**Cabeceras habituales:**

| Nombre | Valor de ejemplo |
| --- | --- |
| Accept | application/json |

**Ejemplo con la herramienta `curl` (para quien lo pida tu equipo técnico):**

```bash
curl -X GET "https://api.verifik.co/v2/ar/cedula?documentType=DNIAR&documentNumber=33016244" \
  -H "Accept: application/json"
```

**Ejemplos de respuesta que guarda Postman:**

- **HTTP 200 (OK)**

```json
{

    "data": {

        "arrayName": [

            "MESSI",

            "LIONEL",

            "ANDRES"

        ],

        "documentNumber": "33016244",

        "documentType": "DNIAR",

        "firstName": "LIONEL ANDRES",

        "fullName": "LIONEL ANDRES MESSI",

        "lastName": "MESSI"

    },

    "signature": {

        "dateTime": "April 8, 2026 9:40 PM",

        "message": "Certified by Verifik.co"

    },

    "id": "JH82J"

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

    "message": "documentNumber maximum length: 13\n"

}
```

---

## 2. Empresas Argentina

**Ubicación en la colección:** v2 › ar › company › Empresas Argentina

**Qué hace (resumen):**

La API de CURP te permite verificar fácilmente la identidad de ciudadanos mexicanos a través de su número de CURP. Con esta API, puedes obtener información personal importante como el nombre completo, fecha de nacimiento, nacionalidad y documento probatorio asociado a un número de CURP específico.

Los datos devueltos también incluyen detalles sobre el lugar de registro y otra información relevante, lo que la convierte en una herramienta esencial para la verificación de identidad y la prevención de fraudes.

**Tipo de consulta:** `GET`

**Ejemplo de dirección completa** (con valores de ejemplo):

```
https://api.verifik.co/v2/ar/company?documentType=CUIT&documentNumber=30703088534
```

**Parámetros en la dirección (después del `?`):**

| Nombre | Valor de ejemplo | Notas |
| --- | --- | --- |
| documentType | CUIT | (Required) Tipo de documento. Parámetro valido: CUIT. |
| documentNumber | 30703088534 | (Required) Documento de la persona a consultar, sin espacios ni puntos. |

**Cabeceras habituales:**

| Nombre | Valor de ejemplo |
| --- | --- |
| Accept | application/json |

**Ejemplo con la herramienta `curl` (para quien lo pida tu equipo técnico):**

```bash
curl -X GET "https://api.verifik.co/v2/ar/company?documentType=CUIT&documentNumber=30703088534" \
  -H "Accept: application/json"
```

**Ejemplos de respuesta que guarda Postman:**

- **HTTP 200 (OK)**

```json
{

    "data": {

        "businessName": "MERCADOLIBRE S.R.L.",

        "contractDate": "15-07-1999",

        "documentNumber": "30703088534",

        "documentType": "CUIT",

        "economicActivities": {

            "mainActivity": [

                {

                    "code": "620900 (F-883)",

                    "description": "SERVICIOS DE INFORMÁTICA N.C.P.",

                    "startDate": "04/2015"

                }

            ],

            "secondaryActivity": [

                {

                    "code": "731009 (F-883)",

                    "description": "SERVICIOS DE PUBLICIDAD N.C.P.",

                    "startDate": "12/2014"

                },

                {

                    "code": "649999 (F-883)",

                    "description": "SERVICIOS DE FINANCIACIÓN Y ACTIVIDADES FINANCIERAS N.C.P.",

                    "startDate": "12/2014"

                },

                {

                    "code": "829900 (F-883)",

                    "description": "SERVICIOS EMPRESARIALES N.C.P.",

                    "startDate": "12/2014"

                },

                {

                    "code": "523090 (F-883)",

                    "description": "SERVICIOS DE GESTIÓN Y LOGÍSTICA PARA EL TRANSPORTE DE MERCADERÍAS N.C.P.",

                    "startDate": "08/2017"

                }

            ]

        },

        "legalForm": "S.R.L."

    },

    "signature": {

        "dateTime": "April 8, 2026 11:36 PM",

        "message": "Certified by Verifik.co"

    },

    "id": "JES91"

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

    "message": "documentNumber invalid format for CUIT."

}
```

---

## 3. Vehiculo Argentina

**Ubicación en la colección:** v2 › ar › vehiculos › Vehiculo Argentina

**Qué hace (resumen):**

La API de verificación de Documento Nacional de Identidad (DNI) Argentino permite a los desarrolladores verificar la autenticidad de un documento de identidad argentino (Documento Nacional de Identidad, o DNI) al proporcionar el número de DNI. La API devuelve información como el nombre completo de la persona, el nombre y apellido por separado, y el número de DNI.

Esta información se puede utilizar para diversos fines, como verificar la identidad de un cliente o validar la información proporcionada por un usuario.

**Tipo de consulta:** `GET`

**Ejemplo de dirección completa** (con valores de ejemplo):

```
https://api.verifik.co/v2/ar/vehicle?plate=AA123BB
```

**Parámetros en la dirección (después del `?`):**

| Nombre | Valor de ejemplo | Notas |
| --- | --- | --- |
| plate | AA123BB |  |

**Cabeceras habituales:**

| Nombre | Valor de ejemplo |
| --- | --- |
| Accept | application/json |

**Ejemplo con la herramienta `curl` (para quien lo pida tu equipo técnico):**

```bash
curl -X GET "https://api.verifik.co/v2/ar/vehicle?plate=AA123BB" \
  -H "Accept: application/json"
```

**Ejemplos de respuesta que guarda Postman:**

- **HTTP 200 (OK)**

```json
{

    "data": {

        "brand": "HERMANN",

        "codeRegistrySectional": "2097",

        "isPlateMercosur": "true",

        "model": "FURGON",

        "plate": "AA123BB",

        "recordAddress": "AV. CORRIENTES 2063  PISO: 1 DPTO: 35",

        "registrationDenomination": "CAPITAL FEDERAL N° 097",

        "registrationLocality": "CABA",

        "registrationProvince": "",

        "type": "MOTOVEHICULO",

        "version": "S.FP.3E.98 2+1",

        "year": "2021"

    },

    "signature": {

        "dateTime": "April 9, 2026 12:17 AM",

        "message": "Certified by Verifik.co"

    },

    "id": "SRAB4"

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

    "message": "plate format invalid for Argentina."

}
```

---
