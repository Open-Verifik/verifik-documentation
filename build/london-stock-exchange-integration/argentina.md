# Argentina — Verifik public API

> Non-indexed Argentina endpoints. Direct URL only.

> Canonical docs: https://docs.verifik.co/london-stock-exchange-integration/argentina/
**English** (this page) · [Versión en español](/verifik-es/london-stock-exchange-integration/argentina/)

# Argentina

## 1. Argentine ID

**Location in the collection:** v2 › ar › cedula › Cedula Argentina

**What it does (summary):**

The Argentine National Identity Document (DNI) verification API allows developers to verify the authenticity of an Argentine identity document (Documento Nacional de Identidad, or DNI) by providing the DNI number. The API returns information such as the person's full name, the first and last name separately, and the DNI number.

This information can be used for various purposes, such as verifying the identity of a customer or validating information provided by a user.

**Query type:** `GET`

**Example full address** (with example values):

```
https://api.verifik.co/v2/ar/cedula?documentType=DNIAR&documentNumber=33016244
```

**Parameters in the address (after the `?`):**

| Name | Example value | Notes |
| --- | --- | --- |
| documentType | DNIAR | (Required) Document type. Allowed value: DNIAR. |
| documentNumber | 33016244 |  |

**Common headers:**

| Name | Example value |
| --- | --- |
| Accept | application/json |

**Example with the `curl` tool (for those who request it from your technical team):**

```bash
curl -X GET "https://api.verifik.co/v2/ar/cedula?documentType=DNIAR&documentNumber=33016244" \
  -H "Accept: application/json"
```

**Answer examples saved by Postman:**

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

## 2. Argentine Companies

**Location in the collection:** v2 › ar › company › Empresas Argentina

**What it does (summary):**

The CURP API allows you to easily verify the identity of Mexican citizens through their CURP number. With this API, you can obtain important personal information such as full name, date of birth, nationality and supporting document associated with a specific CURP number.

The data returned also includes details about the place of registration and other relevant information, making it an essential tool for identity verification and fraud prevention.

**Query type:** `GET`

**Example full address** (with example values):

```
https://api.verifik.co/v2/ar/company?documentType=CUIT&documentNumber=30703088534
```

**Parameters in the address (after the `?`):**

| Name | Example value | Notes |
| --- | --- | --- |
| documentType | CUIT | (Required) Document type. Valid parameter: CUIT. |
| documentNumber | 30703088534 | (Required) Document of the person to be consulted, without spaces or points. |

**Common headers:**

| Name | Example value |
| --- | --- |
| Accept | application/json |

**Example with the `curl` tool (for those who request it from your technical team):**

```bash
curl -X GET "https://api.verifik.co/v2/ar/company?documentType=CUIT&documentNumber=30703088534" \
  -H "Accept: application/json"
```

**Answer examples saved by Postman:**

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

## 3. Argentina Vehicle

**Location in the collection:** v2 › ar › vehicles › Vehicle Argentina

**What it does (summary):**

The Argentine National Identity Document (DNI) verification API allows developers to verify the authenticity of an Argentine identity document (Documento Nacional de Identidad, or DNI) by providing the DNI number. The API returns information such as the person's full name, the first and last name separately, and the DNI number.

This information can be used for various purposes, such as verifying the identity of a customer or validating information provided by a user.

**Query type:** `GET`

**Example full address** (with example values):

```
https://api.verifik.co/v2/ar/vehicle?plate=AA123BB
```

**Parameters in the address (after the `?`):**

| Name | Example value | Notes |
| --- | --- | --- |
| plates | AA123BB |  |

**Common headers:**

| Name | Example value |
| --- | --- |
| Accept | application/json |

**Example with the `curl` tool (for those who request it from your technical team):**

```bash
curl -X GET "https://api.verifik.co/v2/ar/vehicle?plate=AA123BB" \
  -H "Accept: application/json"
```

**Answer examples saved by Postman:**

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
