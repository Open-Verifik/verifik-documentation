# Bolivia — Verifik public API

> Non-indexed Bolivia endpoints. Direct URL only.

> Canonical docs: https://docs.verifik.co/london-stock-exchange-integration/bolivia/
**English** (this page) · [Versión en español](/verifik-es/london-stock-exchange-integration/bolivia/)

# Bolivia

## 4. Bolivian ID

**Location in the collection:** v2 › bo › cedula › Bolivian Cedula

**What it does (summary):**

The Bolivian Citizen Identification API allows you to obtain basic information about a Bolivian citizen based on their national identification number and date of birth.

**Query type:** `GET`

**Example full address** (with example values):

```
https://api.verifik.co/v2/bo/cedula?documentType=CI&documentNumber=4511200&dateOfBirth=27/03/1978
```

**Parameters in the address (after the `?`):**

| Name | Example value | Notes |
| --- | --- | --- |
| documentType | CI | (Required) Document type. Allowed value: CI. |
| documentNumber | 4511200 |  |
| dateOfBirth | 27/03/1978 | (Required) Date of birth of the person to be consulted. Format DD/MM/YYYY (day/month/year). |

**Common headers:**

| Name | Example value |
| --- | --- |
| Accept | application/json |

**Example with the `curl` tool (for those who request it from your technical team):**

```bash
curl -X GET "https://api.verifik.co/v2/bo/cedula?documentType=CI&documentNumber=4511200&dateOfBirth=27/03/1978" \
  -H "Accept: application/json"
```

**Answer examples saved by Postman:**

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

## 5. Bolivian Vehicle

**Location in the collection:** v2 › bo › vehicle › Bolivian Vehicle

**What it does (summary):**

The Bolivian Citizen Identification API allows you to obtain basic information about a Bolivian citizen based on their national identification number and date of birth.

**Query type:** `GET`

**Example full address** (with example values):

```
https://api.verifik.co/v2/bo/vehicle?plate=1852PHD
```

**Parameters in the address (after the `?`):**

| Name | Example value | Notes |
| --- | --- | --- |
| plates | 1852PHD | (Required) Document type. Allowed value: CI. |

**Common headers:**

| Name | Example value |
| --- | --- |
| Accept | application/json |
| User-Agent |  |

**Example with the `curl` tool (for those who request it from your technical team):**

```bash
curl -X GET "https://api.verifik.co/v2/bo/vehicle?plate=1852PHD" \
  -H "Accept: application/json" \
  -H "User-Agent: "
```

**Answer examples saved by Postman:**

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

## 6. Bolivian Company

**Location in the collection:** v2 › bo › company › Bolivian Company

**What it does (summary):**

The Bolivian Citizen Identification API allows you to obtain basic information about a Bolivian citizen based on their national identification number and date of birth.

**Query type:** `GET`

**Example full address** (with example values):

```
https://api.verifik.co/v2/bo/company?documentType=NIT&documentNumber=5287278014
```

**Parameters in the address (after the `?`):**

| Name | Example value | Notes |
| --- | --- | --- |
| documentType | NIT |  |
| documentNumber | 5287278014 |  |

**Common headers:**

| Name | Example value |
| --- | --- |
| Accept | application/json |

**Example with the `curl` tool (for those who request it from your technical team):**

```bash
curl -X GET "https://api.verifik.co/v2/bo/company?documentType=NIT&documentNumber=5287278014" \
  -H "Accept: application/json"
```

**Answer examples saved by Postman:**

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
