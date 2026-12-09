# Brazil: Verifik public API

> Non-indexed Brazil endpoints. Direct URL only.

> Canonical docs: https://docs.verifik.co/london-stock-exchange-integration/brazil/
**English** (this page) · [Versión en español](/verifik-es/london-stock-exchange-integration/brazil/)

# Brazil

## 7. Brazilian ID

**Location in the collection:** v2 › br › cedula › Brazilian Cedula

**What it does (summary):**

The Brazilian CPF Validation API allows users to verify the validity of Brazilian CPF (Cadastro de Pessoas Physiques) numbers. The API returns a JSON response that includes the document type, document number, full name, first name, last name, and an array with the individual's first and last name.

**Query type:** `GET`

**Example full address** (with example values):

```
https://api.verifik.co/v2/br/cedula?documentType=CPF&documentNumber=019.166.586-01&dateOfBirth=17/02/2002
```

**Parameters in the address (after the `?`):**

| Name | Example value | Notes |
| --- | --- | --- |
| documentType | CPF | (Required) Document type. Allowed value: CPF. |
| documentNumber | 019.166.586-01 | (Required) Document number of the person to consult. |
| dateOfBirth | 17/02/2002 | (Required) Date of birth. Format DD/MM/YYYY (day/month/year). |

**Common headers:**

| Name | Example value |
| --- | --- |
| Accept | application/json |

**Example with the `curl` tool (for those who request it from your technical team):**

```bash
curl -X GET "https://api.verifik.co/v2/br/cedula?documentType=CPF&documentNumber=019.166.586-01&dateOfBirth=17/02/2002" \
  -H "Accept: application/json"
```

**Answer examples saved by Postman:**

- **HTTP 200 (OK)**

```json
{

    "data": {

        "arrayName": [

            "RAISSA",

            "LARA",

            "ROCHA",

            "ALVES",

            "FERREIRA"

        ],

        "dateOfBirth": "2002-02-17",

        "documentNumber": "01916658601",

        "documentType": "CPF",

        "firstName": "RAISSA LARA ROCHA",

        "fullName": "RAISSA LARA ROCHA ALVES FERREIRA",

        "lastName": "ALVES FERREIRA"

    },

    "signature": {

        "dateTime": "April 9, 2026 9:46 AM",

        "message": "Certified by Verifik.co"

    },

    "id": "BQG7M"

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

## 8. Brazilian Vehicle

**Location in collection:** v2 › br › vehicle › Brazilian Vehicle

**What it does (summary):**

The Brazilian Vehicle Verification API allows you to verify the authenticity of a Brazilian vehicle information by providing the vehicle's license plate number. The API returns detailed information about the vehicle, including make, model, year of manufacture, engine, transmission, fuel type, and more.

This API is useful for car dealers, insurance companies, and any company or individual who wants to verify the information of a Brazilian vehicle.

**Query type:** `GET`

**Example full address** (with example values):

```
https://api.verifik.co/v2/br/vehicle?plate=PZY7H82
```

**Parameters in the address (after the `?`):**

| Name | Example value | Notes |
| --- | --- | --- |
| plate | PZY7H82 | (Required) License plate (no spaces). |

**Common headers:**

| Name | Example value |
| --- | --- |
| Accept | application/json |

**Example with the `curl` tool (for those who request it from your technical team):**

```bash
curl -X GET "https://api.verifik.co/v2/br/vehicle?plate=PZY7H82" \
  -H "Accept: application/json"
```

**Answer examples saved by Postman:**

- **HTTP 200 (OK)**

```json
{
  "data": {
    "bodyType": "AU - HATCH PEQUENO",
    "brand": "HYUNDAI",
    "chassis": "9BHBG51CAJP791679",
    "color": "BRANCA",
    "country": "Brasil",
    "denatranWarning": "",
    "doors": "0",
    "engine": "998",
    "factory": "NACIONAL",
    "fipeCodes": [],
    "fuelType": "ALCOOL / GASOLINA",
    "irregularitiesCount": 0,
    "irregularityCode": "",
    "manufacturer": "HYUNDAI",
    "model": "HYUNDAI/HB20 1.0M COMFOR",
    "modelYear": "2018",
    "plate": "PZY7H82",
    "transmission": "",
    "vehicle": "AUTOMOVEL",
    "version": "HB20",
    "yearOfManufacture": "2017"
  },
  "signature": {
    "dateTime": "June 30, 2026 3:10 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "0ZNLG"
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

## 9. Brazilian Companies

**Location in the collection:** v2 › br › company › Brazilian Companies

**What it does (summary):**

The Brazilian Company Information API provides information on Brazilian companies, including their legal nature, main and secondary activities, share capital, shareholders, status and more. The API returns responses in JSON format that include the company name, tax ID, address, phone number, email, and other details. The information comes from the official database of the Brazilian government and is certified by Verifik.co.

This API is useful for companies that want to verify information about potential partners or clients in Brazil, or for researchers who want to study the Brazilian business landscape.

**Query type:** `GET`

**Example full address** (with example values):

```
https://api.verifik.co/v2/br/company?documentType=CNPJ&documentNumber=45990181000189
```

**Parameters in the address (after the `?`):**

| Name | Example value | Notes |
| --- | --- | --- |
| documentType | CNPJ | (Required) Document type. Allowed value: CNPJ. |
| documentNumber | 45990181000189 |  |

**Common headers:**

| Name | Example value |
| --- | --- |
| Accept | application/json |

**Example with the `curl` tool (for those who request it from your technical team):**

```bash
curl -X GET "https://api.verifik.co/v2/br/company?documentType=CNPJ&documentNumber=45990181000189" \
  -H "Accept: application/json"
```

**Answer examples saved by Postman:**

- **HTTP 200 (OK)**

```json
{

    "data": {

        "address": {

            "city": "CAMPINAS",

            "complement": "KM 98",

            "district": "JARDIM EULINA",

            "state": "SP",

            "street": "ROD ANHANGUERA KM 98",

            "zipCode": "SN"

        },

        "businessName": "ROBERT BOSCH LIMITADA",

        "documentNumber": "45990181000189",

        "documentType": "CNPJ",

        "legalNature": "206-2 - Sociedade Empresária Limitada",

        "mainActivity": [

            {

                "code": "29.41-7-00",

                "description": "Fabricação de peças e acessórios para o sistema motor de veículos automotores"

            }

        ],

        "openingDate": "21/07/1966",

        "secondaryActivities": [

            {

                "code": "18.30-0-03",

                "description": "Reprodução de software em qualquer suporte"

            },

            {

                "code": "23.99-1-02",

                "description": "Fabricação de abrasivos"

            },

            {

                "code": "25.39-0-02",

                "description": "Serviços de tratamento e revestimento em metais"

            },

            {

                "code": "26.10-8-00",

                "description": "Fabricação de componentes eletrônicos"

            },

            {

                "code": "26.40-0-00",

                "description": "Fabricação de aparelhos de recepção, reprodução, gravação e amplificação de áudio e vídeo"

            },

            {

                "code": "26.51-5-00",

                "description": "Fabricação de aparelhos e equipamentos de medida, teste e controle"

            },

            {

                "code": "27.90-2-99",

                "description": "Fabricação de outros equipamentos e aparelhos elétricos não especificados anteriormente"

            },

            {

                "code": "28.21-6-01",

                "description": "Fabricação de fornos industriais, ap
… (respuesta recortada)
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

## 10. data sheet

**Location in collection:** v2 › br › data sheet › data sheet

**What it does (summary):**

Returns a **vehicle data sheet** from catalog-style inputs: **brand**, **model**, **year**, **version**, and **vehicleType** (`cars` or `motorcycles`). This is the global endpoint `v2/vehicle/data-sheet` (not Brazil-specific); use it when you have make/model/year rather than a license plate.

**Query type:** `GET`

**Example full address** (with example values):

```
https://api.verifik.co/v2/vehicle/data-sheet?brand=CHEVROLET&model=cruze&year=2011&version=LT&vehicleType=cars
```

**Parameters in the address (after the `?`):**

| Name | Example value | Notes |
| --- | --- | --- |
| brand | CHEVROLET | (Required) Vehicle brand. |
| model | cruze | (Required) Model name. |
| year | 2011 | (Required) Model year. |
| version | LT | Trim / version. |
| vehicleType | cars | `cars` or `motorcycles`. |

**Common headers:**

| Name | Example value |
| --- | --- |
| Accept | application/json |

**Example with the `curl` tool (for those who request it from your technical team):**

```bash
curl -X GET "https://api.verifik.co/v2/vehicle/data-sheet?brand=CHEVROLET&model=cruze&year=2011&version=LT&vehicleType=cars" \
  -H "Accept: application/json"
```

**Answer examples saved by Postman:**

- **HTTP 200 (OK)**

```json
{

    "data": {

        "plate": "ABC123",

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

## 11. data sheet by plate

**Location in collection:** v2 › br › data sheet › data sheet by plate

**What it does (summary):**

**Brazil** extended **vehicle data sheet by plate**: returns a richer technical / reference payload for a Brazilian **license plate** than the basic `v2/br/vehicle` lookup, when this product is enabled for your account.

**Query type:** `GET`

**Example full address** (with example values):

```
https://api.verifik.co/v2/br/vehicle/data-sheet-by-plate?plate=JIZ5244
```

**Parameters in the address (after the `?`):**

| Name | Example value | Notes |
| --- | --- | --- |
| plate | JIZ5244 | (Required) License plate. |

**Common headers:**

| Name | Example value |
| --- | --- |
| Accept | application/json |

**Example with the `curl` tool (for those who request it from your technical team):**

```bash
curl -X GET "https://api.verifik.co/v2/br/vehicle/data-sheet-by-plate?plate=JIZ5244" \
  -H "Accept: application/json"
```

**Answer examples saved by Postman:**

- **HTTP 200 (OK)**

```json
{

    "data": {

        "plate": "JIZ5244",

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

## 12. Brazilian Background

**Location in collection:** v2 › br › background › Background Brazilian

**What it does (summary):**

**Brazil individual background check** by **CPF** and **date of birth**. The response includes identity-related fields and, when the provider returns it, a **base64-encoded PDF** report. Use for screening and compliance; do not confuse this with the lighter **CPF identity** check (`v2/br/cedula`).

**Query type:** `GET`

**Example full address** (with example values):

```
https://api.verifik.co/v2/br/background-check?documentType=CPF&documentNumber=019.166.586-01&dateOfBirth=17/02/2002
```

**Parameters in the address (after the `?`):**

| Name | Example value | Notes |
| --- | --- | --- |
| documentType | CPF | (Required) Document type. Allowed value: CPF. |
| documentNumber | 019.166.586-01 | (Required) Document number of the person to consult. |
| dateOfBirth | 17/02/2002 | (Required) Date of birth. Format DD/MM/YYYY (day/month/year). |

**Common headers:**

| Name | Example value |
| --- | --- |
| Accept | application/json |

**Example with the `curl` tool (for those who request it from your technical team):**

```bash
curl -X GET "https://api.verifik.co/v2/br/background-check?documentType=CPF&documentNumber=019.166.586-01&dateOfBirth=17/02/2002" \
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

        "documentNumber": "019.166.586-01",

        "documentType": "CPF",

        "firstName": "NOMBRE SEGUNDO",

        "fullName": "NOMBRE SEGUNDO APELLIDO",

        "lastName": "APELLIDO",

        "dateOfBirth": "17/02/2002"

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

## 13. Brazilian Public Vehicle

**Location in the collection:** v2 › br › public vehicle › Brazilian Public Vehicle

**What it does (summary):**

The Brazilian Vehicle Verification API allows you to verify the authenticity of a Brazilian vehicle information by providing the vehicle's license plate number. The API returns detailed information about the vehicle, including make, model, year of manufacture, engine, transmission, fuel type, and more.

This API is useful for car dealers, insurance companies, and any company or individual who wants to verify the information of a Brazilian vehicle.

**Query type:** `GET`

**Example full address** (with example values):

```
https://api.verifik.co/v2/br/public/vehicle?plate=CDV2172
```

**Parameters in the address (after the `?`):**

| Name | Example value | Notes |
| --- | --- | --- |
| plate | CDV2172 | (Required) License plate. |

**Common headers:**

| Name | Example value |
| --- | --- |
| Accept | application/json |

**Example with the `curl` tool (for those who request it from your technical team):**

```bash
curl -X GET "https://api.verifik.co/v2/br/public/vehicle?plate=CDV2172" \
  -H "Accept: application/json"
```

**Answer examples saved by Postman:**

- **HTTP 200 (OK)**

```json
{

    "data": {

        "plate": "CDV2172",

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

## 14. Public Brazilian ID

**Location in the collection:** v2 › br › cedula publico › Cedula Brazilian publico

**What it does (summary):**

**Public** Brazilian **CPF** lookup (`v2/br/public/cedula`): same general parameters as the authenticated identity endpoint, with a **redacted/obfuscated** payload suitable for unauthenticated or public flows. It is **not** a Peru DNI API.

**Query type:** `GET`

**Example full address** (with example values):

```
https://api.verifik.co/v2/br/public/cedula?documentType=CPF&documentNumber=019.166.58601&dateOfBirth=17/02/2002
```

**Parameters in the address (after the `?`):**

| Name | Example value | Notes |
| --- | --- | --- |
| documentType | CPF |  |
| documentNumber | 019.166.58601 |  |
| dateOfBirth | 17/02/2002 | (Required) Format DD/MM/YYYY (day/month/year). |

**Common headers:**

| Name | Example value |
| --- | --- |
| Accept | application/json |

**Example with the `curl` tool (for those who request it from your technical team):**

```bash
curl -X GET "https://api.verifik.co/v2/br/public/cedula?documentType=CPF&documentNumber=019.166.58601&dateOfBirth=17/02/2002" \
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

        "documentNumber": "019.166.58601",

        "documentType": "CPF",

        "firstName": "NOMBRE SEGUNDO",

        "fullName": "NOMBRE SEGUNDO APELLIDO",

        "lastName": "APELLIDO",

        "dateOfBirth": "17/02/2002"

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
