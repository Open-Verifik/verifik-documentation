# Spain — Verifik public API

> Non-indexed Spain endpoints. Direct URL only.

> Canonical docs: https://docs.verifik.co/london-stock-exchange-integration/spain/
**English** (this page) · [Versión en español](/verifik-es/london-stock-exchange-integration/spain/)

# Spain

## 114. Verify Spanish identity card (DNI/NIE)

**Location in the collection:** v2 › es › cedula › Verify Spanish identity card (DNI/NIE)

**What it does (summary):**

With the Verifik API for Spain, you can easily verify the validity of Spanish identity cards (DNI/NIE) by providing the document number and expiration date. The API returns a JSON response containing the document type, document number, full name, first name, last name, and an array of names.

**Query type:** `GET`

**Example full address** (with example values):

```
https://api.verifik.co/v2/es/cedula?documentType=DNIES&documentNumber=29731290H&expirationDate=27/03/2025
```

**Parameters in the address (after the `?`):**

| Name | Example value | Notes |
| --- | --- | --- |
| documentType | DNIES | (Required) Document type. Allowed parameters: DNIES, NIE. |
| documentNumber | 29731290H | (Required) Document number of the person to be consulted, without spaces or periods. |
| expirationDate | 27/03/2025 | (Conditional) Validity/expiration date in `DD/MM/YYYY` format. Required for `DNIES` and for `NIE` numbers that do not start with `X`, `Y`, or `Z`. Not accepted as the only proof for `X`/`Y`/`Z` NIEs. |
| supportNumber | E25758657 | (Conditional) Required for `NIE` numbers starting with `X`, `Y`, or `Z`: `C` + 8 digits (EU registration certificate) or `E` + 8 digits (TIE). |

**Common headers:**

| Name | Example value |
| --- | --- |
| Accept | application/json |

**Example with the `curl` tool (for those who request it from your technical team):**

```bash
curl -X GET "https://api.verifik.co/v2/es/cedula?documentType=DNIES&documentNumber=29731290H&expirationDate=27/03/2025" \
  -H "Accept: application/json"
```

**Answer examples saved by Postman:**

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

## 115. Verify Spanish identity card (DNI/NIE)

**Location in the collection:** v2 › es › vehicle › Verify Spanish identity card (DNI/NIE)

**What it does (summary):**

With the Verifik API for Spain, you can easily verify the validity of Spanish identity cards (DNI/NIE) by providing the document number and expiration date. The API returns a JSON response containing the document type, document number, full name, first name, last name, and an array of names.

**Query type:** `GET`

**Example full address** (with example values):

```
https://api.verifik.co/v2/es/vehicle?plate=5684CCD
```

**Parameters in the address (after the `?`):**

| Name | Example value | Notes |
| --- | --- | --- |
| plates | 5684CCD | (Required) Document number of the person to be consulted, without spaces or periods. |

**Common headers:**

| Name | Example value |
| --- | --- |
| Accept | application/json |

**Example with the `curl` tool (for those who request it from your technical team):**

```bash
curl -X GET "https://api.verifik.co/v2/es/vehicle?plate=5684CCD" \
  -H "Accept: application/json"
```

**Answer examples saved by Postman:**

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

## 116. Spanish company (CIF)

**Location in the collection:** v2 › es › Companies › Spanish company (CIF)

**What it does (summary):**

With the Verifik API for Spain, you can easily verify the validity of Spanish identity cards (DNI/NIE) by providing the document number and expiration date. The API returns a JSON response containing the document type, document number, full name, first name, last name, and an array of names.

**Query type:** `GET`

**Example full address** (with example values):

```
https://api.verifik.co/v2/es/company?documentType=NIF&documentNumber=A29268166
```

**Parameters in the address (after the `?`):**

| Name | Example value | Notes |
| --- | --- | --- |
| documentType | NIF |  |
| documentNumber | A29268166 |  |

**Common headers:**

| Name | Example value |
| --- | --- |
| Accept | application/json |

**Example with the `curl` tool (for those who request it from your technical team):**

```bash
curl -X GET "https://api.verifik.co/v2/es/company?documentType=NIF&documentNumber=A29268166" \
  -H "Accept: application/json"
```

**Answer examples saved by Postman:**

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
