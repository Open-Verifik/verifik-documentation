# Panama — Verifik public API

> Non-indexed Panama endpoints. Direct URL only.

> Canonical docs: https://docs.verifik.co/london-stock-exchange-integration/panama/
**English** (this page) · [Versión en español](/verifik-es/london-stock-exchange-integration/panama/)

# Panama

## 102. Identification of Panamanian Citizens with Additional Data

**Location in the collection:** v2 › pa › cedula › Identification of Panamanian Citizens with Additional Data

**What it does (summary):**

Verifik.co's API for Panamanian citizen identification information provides accurate and reliable data for individuals in Panama. This API offers personal details such as full name, gender, email, phone number, and date of birth associated with a provided CCPA document number.

**Query type:** `GET`

**Example full address** (with example values):

```
https://api.verifik.co/v2/pa/cedula?documentType=CCPA&documentNumber=9-718-196
```

**Parameters in the address (after the `?`):**

| Name | Example value | Notes |
| --- | --- | --- |
| documentType | CCPA | (Required) Document type. Allowed parameter: CCPA. |
| documentNumber | 9-718-196 | (Required) Document number of the person to be consulted, without spaces or periods. |
| dateOfBirth | 25/06/1983 | Optional. Accepted by the API and ignored. Format DD/MM/YYYY (day/month/year). |

**Common headers:**

| Name | Example value |
| --- | --- |
| Accept | application/json |

**Example with the `curl` tool (for those who request it from your technical team):**

```bash
curl -X GET "https://api.verifik.co/v2/pa/cedula?documentType=CCPA&documentNumber=9-718-196" \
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

        "documentNumber": "9-718-196",

        "documentType": "CCPA",

        "firstName": "NOMBRE SEGUNDO",

        "fullName": "NOMBRE SEGUNDO APELLIDO",

        "lastName": "APELLIDO",

        "dateOfBirth": "25/06/1983"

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

## 103. Vehicle Information in Panama

**Location in the collection:** v2 › pa › vehicle › license plate › Vehicle Information in Panama

**What it does (summary):**

This API allows users to obtain information about a vehicle registered in Panama using its license plate number. The answer includes details such as the vehicle's make and model, year of manufacture, engine and body serial numbers, registration status, and more. The API also provides information about the vehicle policy status, insurance certificate number, and the start and end dates of the insurance policy.

**Query type:** `GET`

**Example full address** (with example values):

```
https://api.verifik.co/v2/pa/vehiculo/placa?plate=AM5240
```

**Parameters in the address (after the `?`):**

| Name | Example value | Notes |
| --- | --- | --- |
| plates | AM5240 | (Required) Plate to be consulted without spaces or points. |

**Common headers:**

| Name | Example value |
| --- | --- |
| Accept | application/json |

**Example with the `curl` tool (for those who request it from your technical team):**

```bash
curl -X GET "https://api.verifik.co/v2/pa/vehiculo/placa?plate=AM5240" \
  -H "Accept: application/json"
```

**Answer examples saved by Postman:**

- **HTTP 200 (OK)**

```json
{

    "data": {

        "plate": "AM5240",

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

## 104. Panama company information

**Location in the collection:** v2 › pa › companies › Company information Panama

**What it does (summary):**

This API allows users to obtain information about a vehicle registered in Panama using its license plate number. The answer includes details such as the vehicle's make and model, year of manufacture, engine and body serial numbers, registration status, and more. The API also provides information about the vehicle policy status, insurance certificate number, and the start and end dates of the insurance policy.

**Query type:** `GET`

**Example full address** (with example values):

```
https://api.verifik.co/v2/pa/company?documentType=RU&documentNumber=155703400-2-2021&dv=39
```

**Parameters in the address (after the `?`):**

| Name | Example value | Notes |
| --- | --- | --- |
| documentType | UK |  |
| documentNumber | 155703400-2-2021 | (Required) Plate to be consulted without spaces or points. |
| dv | 39 |  |

**Common headers:**

| Name | Example value |
| --- | --- |
| Accept | application/json |

**Example with the `curl` tool (for those who request it from your technical team):**

```bash
curl -X GET "https://api.verifik.co/v2/pa/company?documentType=RU&documentNumber=155703400-2-2021&dv=39" \
  -H "Accept: application/json"
```

**Answer examples saved by Postman:**

- **HTTP 200 (OK)**

```json
{

    "data": {

        "documentType": "RU",

        "documentNumber": "155703400-2-2021",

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
