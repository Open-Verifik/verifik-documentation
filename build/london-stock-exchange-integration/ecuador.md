# Ecuador — Verifik public API

> Non-indexed Ecuador endpoints. Direct URL only.

> Canonical docs: https://docs.verifik.co/london-stock-exchange-integration/ecuador/
**English** (this page) · [Versión en español](/verifik-es/london-stock-exchange-integration/ecuador/)

# Ecuador

## 90. Ecuador ID Card

**Location in the collection:** v2 › ec › cedula › Cedula Ecuador

**What it does (summary):**

The Ecuadorian Citizen Identification Information API allows users to obtain basic information about a person based on their Ecuadorian identification number. By providing the document type and number as parameters, the API returns the person's full name, separating the first and last name.

**Query type:** `GET`

**Example full address** (with example values):

```
https://api.verifik.co/v2/ec/cedula?documentType=CCEC&documentNumber=0102260098
```

**Parameters in the address (after the `?`):**

| Name | Example value | Notes |
| --- | --- | --- |
| documentType | CCEC | (Required) Document type. Allowed parameter: CCEC. |
| documentNumber | 0102260098 | (Required) Document number of the person to be consulted, without spaces or periods. |

**Common headers:**

| Name | Example value |
| --- | --- |
| Accept | application/json |

**Example with the `curl` tool (for those who request it from your technical team):**

```bash
curl -X GET "https://api.verifik.co/v2/ec/cedula?documentType=CCEC&documentNumber=0102260098" \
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

        "documentNumber": "0102260098",

        "documentType": "CCEC",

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

## 91. Vehicle License Plate Fines in Ecuador

**Location in the collection:** v2 › ec › vehicle › license plate › fines › Vehicle License Plate Fines in Ecuador

**What it does (summary):**

The Ecuador Vehicle License Plate Fines API allows you to obtain information about the fines associated with a vehicle license plate in Ecuador. This API provides details such as vehicle registration information, including license plate number, class and model. It also shows the current status, type of service, and expiration date of the registration. Additionally, the API displays any outstanding fines associated with the license plate.

This information is useful for people and companies that wish to stay up to date with fines associated with their vehicles and maintain compliance with Ecuadorian traffic laws.

**Query type:** `GET`

**Example full address** (with example values):

```
https://api.verifik.co/v2/ec/vehiculo/placa?plate=PBB3239
```

**Parameters in the address (after the `?`):**

| Name | Example value | Notes |
| --- | --- | --- |
| plates | PBB3239 | (Required) Plate number to consult, without spaces or periods. |

**Common headers:**

| Name | Example value |
| --- | --- |
| Accept | application/json |

**Example with the `curl` tool (for those who request it from your technical team):**

```bash
curl -X GET "https://api.verifik.co/v2/ec/vehiculo/placa?plate=PBB3239" \
  -H "Accept: application/json"
```

**Answer examples saved by Postman:**

- **HTTP 200 (OK)**

```json
{

    "data": {

        "plate": "PBB3239",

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

## 92. Vehicle Information Search API

**Location in collection:** v2 › ec › vehicle › license plate › Vehicle Information Lookup API

**What it does (summary):**

With the Vehicle Information Search API for Ecuador License Plates, you can easily obtain valuable information about a vehicle by simply entering its license plate number. Get details such as the make and model of the vehicle, its year of manufacture and the date of its last registration. You will also be able to find out when the vehicle's registration expires, its service status and if it has any restrictions on its sale. Additionally, the API can provide additional information on the cylinder capacity, color and make of the vehicle.

This API is ideal for anyone looking to buy or sell a used car in Ecuador, or for companies that need to verify vehicle information for their operations.

**Query type:** `GET`

**Example full address** (with example values):

```
https://api.verifik.co/v2/ec/vehiculo/placa/multas?plate=ABB4568
```

**Parameters in the address (after the `?`):**

| Name | Example value | Notes |
| --- | --- | --- |
| plates | ABB4568 |  |

**Common headers:**

| Name | Example value |
| --- | --- |
| Accept | application/json |

**Example with the `curl` tool (for those who request it from your technical team):**

```bash
curl -X GET "https://api.verifik.co/v2/ec/vehiculo/placa/multas?plate=ABB4568" \
  -H "Accept: application/json"
```

**Answer examples saved by Postman:**

- **HTTP 200 (OK)**

```json
{

    "data": {

        "plate": "ABB4568",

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

## 93. COMPANY

**Location in collection:** v2 › ec › company › COMPANY

**What it does (summary):**

Method to consult information about a company in Ecuador.

**Query type:** `GET`

**Example full address** (with example values):

```
https://api.verifik.co/v2/ec/company?documentType=RUCEC&documentNumber=1790008959001
```

**Parameters in the address (after the `?`):**

| Name | Example value | Notes |
| --- | --- | --- |
| documentType | RUCEC | (Required) Document type. Valid parameter: RUCEC. |
| documentNumber | 1790008959001 | (Required) Document number to consult, without spaces or periods and must also be 13 digits. |

**Common headers:**

| Name | Example value |
| --- | --- |
| Accept | application/json |

**Example with the `curl` tool (for those who request it from your technical team):**

```bash
curl -X GET "https://api.verifik.co/v2/ec/company?documentType=RUCEC&documentNumber=1790008959001" \
  -H "Accept: application/json"
```

**Answer examples saved by Postman:**

- **HTTP 200 (OK)**

```json
{

    "data": {

        "documentType": "RUCEC",

        "documentNumber": "1790008959001",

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
