# Peru — Verifik public API

> Non-indexed Peru endpoints. Direct URL only.

> Canonical docs: https://docs.verifik.co/london-stock-exchange-integration/peru/
**English** (this page) · [Versión en español](/verifik-es/london-stock-exchange-integration/peru/)

# Peru

## 108. Vehicle Information in Peru

**Location in the collection:** v2 › pe › vehicle › license plate › Vehicle Information in Peru

**What it does (summary):**

The Peru Vehicle Information API provides detailed information about vehicles registered in Peru based on their license plate number. The API returns information such as the make, model, year, engine and chassis serial numbers, seating capacity, and type of use of the vehicle.

**Query type:** `GET`

**Example full address** (with example values):

```
https://api.verifik.co/v2/pe/vehiculo/placa?plate=AFJ286
```

**Parameters in the address (after the `?`):**

| Name | Example value | Notes |
| --- | --- | --- |
| plates | AFJ286 | (Required) Plate number to consult, without spaces or periods. |

**Common headers:**

| Name | Example value |
| --- | --- |
| Accept | application/json |

**Example with the `curl` tool (for those who request it from your technical team):**

```bash
curl -X GET "https://api.verifik.co/v2/pe/vehiculo/placa?plate=AFJ286" \
  -H "Accept: application/json"
```

**Answer examples saved by Postman:**

- **HTTP 200 (OK)**

```json
{

    "data": {

        "brand": "KIA",

        "chasisSerial": "KNADM411AF6513136",

        "engineSerial": "G4LAEP154276",

        "model": "RIO",

        "plate": "AFJ286",

        "seats": "5",

        "serial": "KNADM411AF6513136",

        "type": "AUTOMOVIL",

        "use": "PARTICULAR",

        "validFormat": "true",

        "year": "2014"

    },

    "signature": {

        "dateTime": "April 10, 2026 3:54 PM",

        "message": "Certified by Verifik.co"

    },

    "id": "P9QR6"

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

## 109. Vehicle Insurance Information in Peru

**Location in the collection:** v2 › pe › vehicle › soat › Vehicle Insurance Information in Peru

**What it does (summary):**

This API provides information about the insurance status of a vehicle in Peru. The response includes the name of the insurance company, policy start and end dates, vehicle license plate number, policy number, type of use, vehicle class, and policy status.

**Query type:** `GET`

**Example full address** (with example values):

```
https://api.verifik.co/v2/pe/vehiculo/soat?plate=AFJ289
```

**Parameters in the address (after the `?`):**

| Name | Example value | Notes |
| --- | --- | --- |
| plates | AFJ289 | (Required) Plate number to consult, without spaces or periods. |

**Common headers:**

| Name | Example value |
| --- | --- |
| Accept | application/json |

**Example with the `curl` tool (for those who request it from your technical team):**

```bash
curl -X GET "https://api.verifik.co/v2/pe/vehiculo/soat?plate=AFJ289" \
  -H "Accept: application/json"
```

**Answer examples saved by Postman:**

- **HTTP 200 (OK)**

```json
{

    "data": {

        "plate": "AFJ289",

        "soat": [

            {

                "nombreCompania": "Rimac Seguros",

                "fechaInicio": "28/04/2025",

                "pechaFin": "28/04/2026",

                "placa": "AFJ289",

                "numeroPoliza": "000009543282000000000001",

                "nombreUsovehiculo": "PARTICULAR",

                "nombreClasevehiculo": "AUTOMOVIL",

                "estado": "VIGENTE"

            },

            {

                "nombreCompania": "Rimac Seguros",

                "fechaInicio": "20/04/2017",

                "pechaFin": "20/04/2018",

                "placa": "AFJ289",

                "numeroPoliza": "01087358417",

                "nombreUsovehiculo": "TAXI",

                "nombreClasevehiculo": "NO ENCONTRADO",

                "estado": "ANULADO"

            },

            {

                "nombreCompania": "Interseguro",

                "fechaInicio": "28/04/2024",

                "pechaFin": "28/04/2025",

                "placa": "AFJ289",

                "numeroPoliza": "000000000000000593588891",

                "nombreUsovehiculo": "PARTICULAR",

                "nombreClasevehiculo": "AUTOMOVIL",

                "estado": "VENCIDO"

            },

            {

                "nombreCompania": "Interseguro",

                "fechaInicio": "27/04/2023",

                "pechaFin": "27/04/2024",

                "placa": "AFJ289",

                "numeroPoliza": "000000000000000592855856",

                "nombreUsovehiculo": "PARTICULAR",

                "nombreClasevehiculo": "AUTOMOVIL",

                "estado": "VENCIDO"

            },

            {

                "nombreCompania": "Interseguro",

                "fechaInicio": "27/04/2022",

                "pechaFin": "27/04/2023",

                "placa": "AFJ289",

                "numeroPoliza": "000000000000000591989690",

                "nombreUsovehiculo": "PARTICULAR",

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

    "message": "plate format invalid."

}
```

---

## 110. Information on Peruvian Citizens with Additional Data

**Location in the collection:** v2 › pe › cedula › extra › Information on Peruvian Citizens with Additional Data

**What it does (summary):**

This API allows users to obtain detailed information about Peruvian identity cards (DNI). The API returns a response in JSON format that includes document type, document number, full name, first name, last name, check digit, date of birth, date of issue, expiration date, date of death (if applicable), age, gender, marital status, department, province, district, and home district (an empty string on this endpoint), donor state, ubigeo, zip code, area of ​​death (if applicable), province of death (if applicable), and district of death (if applicable).

Address fields follow the official hierarchy. `department` is the department or region, `province` is the province, and `district` is the district. `homeDistrict` is `""` on `GET /v2/pe/cedula/extra`. `area` is not returned.

**Query type:** `GET`

**Example full address** (with example values):

```
https://api.verifik.co/v2/pe/cedula/extra?documentType=DNI&documentNumber=70904000
```

**Parameters in the address (after the `?`):**

| Name | Example value | Notes |
| --- | --- | --- |
| documentType | DNI |  |
| documentNumber | 70904000 | (Required) Document number of the person to be consulted, without spaces or periods. |
| source | 5 |  |

**Common headers:**

| Name | Example value |
| --- | --- |
| Accept | application/json |

**Example with the `curl` tool (for those who request it from your technical team):**

```bash
curl -X GET "https://api.verifik.co/v2/pe/cedula/extra?documentType=DNI&documentNumber=70904000" \
  -H "Accept: application/json"
```

**Answer examples saved by Postman:**

- **HTTP 200 (OK)**

```json
{

    "data": {

        "age": "22",

        "arrayName": [

            "JOAQUIN",

            "ISMAEL",

            "PURUGUAY",

            "TORRES"

        ],

        "civilStatus": "not_available",

        "dateOfBirth": "27-02-2004",

        "dateOfDeath": null,

        "documentNumber": "70904000",

        "documentType": "DNI",

        "donor": null,

        "expeditionDate": "22-09-2025",

        "expirationDate": "22-09-2035",

        "firstName": "JOAQUIN ISMAEL",

        "fullName": "JOAQUIN ISMAEL PURUGUAY TORRES",

        "gender": "HOMBRE",

        "paternalLastName": "PURUGUAY",

        "maternalLastName": "TORRES",

        "homeDistrict": "",

        "lastName": "PURUGUAY TORRES",

        "postalCode": "-",

        "department": "-",

        "province": "-",

        "district": "-",

        "ubigeous": "not_available",

        "verificationDigit": "not_available"

    },

    "signature": {

        "dateTime": "April 10, 2026 4:04 PM",

        "message": "Certified by Verifik.co"

    },

    "id": "S0TWW"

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

## 111. Immigration Card Information

**Location in the collection:** v2 › pe › cedula › Cedula Extranjeria › Cedula Extranjeria information

**What it does (summary):**

This API allows users to obtain detailed information about Peruvian identity cards (DNI). The API returns a response in JSON format that includes document type, document number, full name, first name, last name, check digit, date of birth, date of issue, expiration date, date of death (if applicable), age, gender, marital status, province, area, district of residence, donor state, ubigeo, zip code, area of ​​death (if applicable), province of death (if applicable), and district of death (if applicable).

**Query type:** `GET`

**Example full address** (with example values):

```
https://api.verifik.co/v2/pe/foreigner-id/ce?documentNumber=005005393&dateOfBirth=16/08/1993
```

**Parameters in the address (after the `?`):**

| Name | Example value | Notes |
| --- | --- | --- |
| documentNumber | 005005393 | (Required) Document number of the person to be consulted, without spaces or periods. |
| dateOfBirth | 16/08/1993 | Format DD/MM/YYYY (day/month/year). |

**Common headers:**

| Name | Example value |
| --- | --- |
| Accept | application/json |

**Example with the `curl` tool (for those who request it from your technical team):**

```bash
curl -X GET "https://api.verifik.co/v2/pe/foreigner-id/ce?documentNumber=005005393&dateOfBirth=16/08/1993" \
  -H "Accept: application/json"
```

**Answer examples saved by Postman:**

- **HTTP 200 (OK)**

```json
{

    "data": {

        "arrayName": [

            "CORDERO",

            "CAMPERO",

            "RENZO",

            "RENE"

        ],

        "dateOfBirth": "16/08/1993",

        "documentNumber": "005005393",

        "documentType": "DNI",

        "firstName": "RENZO RENE",

        "fullName": "RENZO RENE CORDERO CAMPERO",

        "lastName": "CORDERO CAMPERO"

    },

    "signature": {

        "dateTime": "April 10, 2026 4:10 PM",

        "message": "Certified by Verifik.co"

    },

    "id": "IF43V"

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

    "code": "Conflict",

    "message": "Endpoint out of service."

}
```

---

## 112. Identification Verification of Peruvian Citizens

**Location in the collection:** v2 › pe › cedula › Identification Verification of Peruvian Citizens

**What it does (summary):**

The Peruvian Citizen Identification Verification API allows you to verify the identity of a person in Peru using their DNI (National Identity Document) number. The API returns the full name and other related information of the person, along with a signature to certify the authenticity of the response.

**Query type:** `GET`

**Example full address** (with example values):

```
https://api.verifik.co/v2/pe/cedula?documentType=DNI&documentNumber=01028795
```

**Parameters in the address (after the `?`):**

| Name | Example value | Notes |
| --- | --- | --- |
| documentType | DNI |  |
| documentNumber | 01028795 |  |

**Common headers:**

| Name | Example value |
| --- | --- |
| Accept | application/json |

**Example with the `curl` tool (for those who request it from your technical team):**

```bash
curl -X GET "https://api.verifik.co/v2/pe/cedula?documentType=DNI&documentNumber=01028795" \
  -H "Accept: application/json"
```

**Answer examples saved by Postman:**

- **HTTP 200 (OK)**

```json
{

    "data": {

        "arrayName": [

            "MANUEL",

            "FELICIANO",

            "MERLO",

            "ROMERO"

        ],

        "documentNumber": "01028795",

        "documentType": "DNI",

        "firstName": "MANUEL FELICIANO",

        "fullName": "MANUEL FELICIANO MERLO ROMERO",

        "lastName": "MERLO ROMERO",

        "maternalLastName": "ROMERO",

        "paternalLastName": "MERLO"

    },

    "signature": {

        "dateTime": "April 10, 2026 4:54 PM",

        "message": "Certified by Verifik.co"

    },

    "id": "5MNYA"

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

## 113. Information on Companies in Peru by RUC Number

**Location in the collection:** v2 › pe › company › Information on Companies in Peru by RUC Number

**What it does (summary):**

This API allows users to obtain information about companies in Peru by providing the RUC (Unique Taxpayer Registry) number. The API returns data such as company name, address, tax status, and more. The information is obtained from official sources and is certified by Verifik.co. The API can be used by companies, researchers or anyone who needs to verify the status or information of a company in Peru.

**Query type:** `GET`

**Example full address** (with example values):

```
https://api.verifik.co/v2/pe/empresa?documentType=RUC&documentNumber=20605980008
```

**Parameters in the address (after the `?`):**

| Name | Example value | Notes |
| --- | --- | --- |
| documentType | RUC | (Required) Document type. Allowed value: RUC. |
| documentNumber | 20605980008 |  |

**Common headers:**

| Name | Example value |
| --- | --- |
| Accept | application/json |

**Example with the `curl` tool (for those who request it from your technical team):**

```bash
curl -X GET "https://api.verifik.co/v2/pe/empresa?documentType=RUC&documentNumber=20605980008" \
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

        "documentNumber": "20605980008",

        "documentType": "RUC",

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
