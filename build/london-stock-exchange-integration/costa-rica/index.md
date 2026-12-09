# Costa Rica — Verifik public API

> Non-indexed Costa Rica endpoints. Direct URL only.

> Canonical docs: https://docs.verifik.co/london-stock-exchange-integration/costa-rica/
**English** (this page) · [Versión en español](/verifik-es/london-stock-exchange-integration/costa-rica/)

# Costa Rica

## 84. Information on the National Identity Card of Costa Rica

**Location in the collection:** v2 › cr › cedula › Information on the National Identity Card of Costa Rica

**What it does (summary):**

This API allows you to verify the authenticity of a Costa Rican National Identity Card by providing the document number. The response includes the full name of the cardholder, as well as their first and last names separately.

**Query type:** `GET`

**Example full address** (with example values):

```
https://api.verifik.co/v2/cr/cedula?documentType=CCCR&documentNumber=206820588
```

**Parameters in the address (after the `?`):**

| Name | Example value | Notes |
| --- | --- | --- |
| documentType | CCCR | (Required) Document type. Allowed parameter: CCCR. |
| documentNumber | 206820588 | (Required) Document number to consult, without spaces or periods. |

**Common headers:**

| Name | Example value |
| --- | --- |
| Accept | application/json |

**Example with the `curl` tool (for those who request it from your technical team):**

```bash
curl -X GET "https://api.verifik.co/v2/cr/cedula?documentType=CCCR&documentNumber=206820588" \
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

**Location in collection:** v2 › cr › company › company Costa Rica

**What it does (summary):**

This API allows you to verify the authenticity of a Costa Rican National Identity Card by providing the document number. The response includes the full name of the cardholder, as well as their first and last names separately.

**Query type:** `GET`

**Example full address** (with example values):

```
https://api.verifik.co/v2/cr/company?documentType=NITE&documentNumber=3101122876
```

**Parameters in the address (after the `?`):**

| Name | Example value | Notes |
| --- | --- | --- |
| documentType | NITE | (Required) Document type. Allowed value: NITE. |
| documentNumber | 3101122876 | (Required) Document number to consult, without spaces or periods. |

**Common headers:**

| Name | Example value |
| --- | --- |
| Accept | application/json |

**Example with the `curl` tool (for those who request it from your technical team):**

```bash
curl -X GET "https://api.verifik.co/v2/cr/company?documentType=NITE&documentNumber=3101122876" \
  -H "Accept: application/json"
```

**Answer examples saved by Postman:**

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

## 86. COSTARICA PLATES

**Location in the collection:** v2 › cr › Vehicles › COSTARICA PLATES

**What it does (summary):**

This API allows you to verify the authenticity of a Costa Rican National Identity Card by providing the document number. The response includes the full name of the cardholder, as well as their first and last names separately.

**Query type:** `GET`

**Example full address** (with example values):

```
https://api.verifik.co/v2/cr/vehicle?plate=123456
```

**Parameters in the address (after the `?`):**

| Name | Example value | Notes |
| --- | --- | --- |
| plates | 123456 | 221242 123456 |

**Common headers:**

| Name | Example value |
| --- | --- |
| Accept | application/json |

**Example with the `curl` tool (for those who request it from your technical team):**

```bash
curl -X GET "https://api.verifik.co/v2/cr/vehicle?plate=123456" \
  -H "Accept: application/json"
```

**Answer examples saved by Postman:**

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
