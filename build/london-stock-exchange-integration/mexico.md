# Mexico — Verifik public API

> Non-indexed Mexico endpoints. Direct URL only.

> Canonical docs: https://docs.verifik.co/london-stock-exchange-integration/mexico/
**English** (this page) · [Versión en español](/verifik-es/london-stock-exchange-integration/mexico/)

# Mexico

## 98. Identification of Mexican Citizen with CURP

**Location in the collection:** v2 › mx › curp › Mexican Citizen Identification with CURP

**What it does (summary):**

The CURP API allows you to easily verify the identity of Mexican citizens through their CURP number. With this API, you can obtain important personal information such as full name, date of birth, nationality and supporting document associated with a specific CURP number.

The data returned also includes details about the place of registration and other relevant information, making it an essential tool for identity verification and fraud prevention.

**Query type:** `GET`

**Example full address** (with example values):

```
https://api.verifik.co/v2/mx/curp?documentNumber=NUHA930929HSLXRL02&documentType=CURP
```

**Parameters in the address (after the `?`):**

| Name | Example value | Notes |
| --- | --- | --- |
| documentNumber | NUHA930929HSLXRL02 | (Required) Document of the person to be consulted, without spaces or points. |
| documentType | CURP | (Required) Document type. Valid parameter: CURP. |

**Common headers:**

| Name | Example value |
| --- | --- |
| Accept | application/json |

**Example with the `curl` tool (for those who request it from your technical team):**

```bash
curl -X GET "https://api.verifik.co/v2/mx/curp?documentNumber=NUHA930929HSLXRL02&documentType=CURP" \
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

        "documentNumber": "NUHA930929HSLXRL02",

        "documentType": "CURP",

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

## 99. Mexican business verification (FME)

**Location in the collection:** v2 › mx › company › Mexico - Mexican Business Verification

**What it does (summary):**

`GET /v2/mx/company` looks up a Mexican legal entity by **FME** (*Folio Mercantil Electrónico*). `documentType` must be **`FME`**. This is not the CURP identity API and it does not accept `RFC` as `documentType`.

**Query type:** `GET`

**Example full address** (with example values):

```
https://api.verifik.co/v2/mx/company?documentType=FME&documentNumber=N-2021007300
```

**Parameters in the address (after the `?`):**

| Name | Example value | Notes |
| --- | --- | --- |
| documentType | FME | (Required) Document type. The only allowed value is `FME`. |
| documentNumber | N-2021007300 | (Required) FME identifier, for example `N-2021007300`. |

**Common headers:**

| Name | Example value |
| --- | --- |
| Accept | application/json |

**Example with the `curl` tool (for those who request it from your technical team):**

```bash
curl -X GET "https://api.verifik.co/v2/mx/company?documentType=FME&documentNumber=N-2021007300" \
  -H "Accept: application/json"
```

**Answer examples saved by Postman:**

- **HTTP 200 (OK)**

```json
{

    "data": {

        "documentType": "FME",

        "documentNumber": "N-2021007300",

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

## 100. VEHICLE

**Location in collection:** v2 › mx › vehicle › license plate › VEHICLE

**What it does (summary):**

Method to obtain complementary and diverse information about a vehicle, such as body type, chassis serial number, the only parameter you need is the license plate of the vehicle to consult.

**Query type:** `GET`

**Example full address** (with example values):

```
https://api.verifik.co/v2/mx/vehiculo/placa?plate=MSE9670
```

**Parameters in the address (after the `?`):**

| Name | Example value | Notes |
| --- | --- | --- |
| plate | MSE9670 | (Required) License plate. Query name is `plate`. |

**Common headers:**

| Name | Example value |
| --- | --- |
| Accept | application/json |

**Example with the `curl` tool (for those who request it from your technical team):**

```bash
curl -X GET "https://api.verifik.co/v2/mx/vehiculo/placa?plate=MSE9670" \
  -H "Accept: application/json"
```

**Answer examples saved by Postman:**

- **HTTP 200 (OK)**

```json
{

    "data": {

        "plate": "MSE9670",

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

## 101. VEHICLE Copy

**Location in collection:** v2 › mx › vehicle › license plate › VEHICLE Copy

**What it does (summary):**

Method to obtain complementary and diverse information about a vehicle, such as body type, chassis serial number, the only parameter you need is the license plate of the vehicle to consult.

**Query type:** `GET`

**Example full address** (with example values):

```
https://api.verifik.co/v2/mx/vehiculo/placa?plate=338ER
```

**Parameters in the address (after the `?`):**

| Name | Example value | Notes |
| --- | --- | --- |
| plates | 338ER | (Required) Vehicle license plate to consult. |

**Common headers:**

| Name | Example value |
| --- | --- |
| Accept | application/json |

**Example with the `curl` tool (for those who request it from your technical team):**

```bash
curl -X GET "https://api.verifik.co/v2/mx/vehiculo/placa?plate=338ER" \
  -H "Accept: application/json"
```

**Answer examples saved by Postman:**

- **HTTP 200 (OK)**

```json
{

    "data": {

        "plate": "338ER",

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
