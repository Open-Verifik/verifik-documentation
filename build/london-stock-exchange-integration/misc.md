# Other — Verifik public API

> Non-indexed Other endpoints. Direct URL only.

> Canonical docs: https://docs.verifik.co/london-stock-exchange-integration/misc/
**English** (this page) · [Versión en español](/verifik-es/london-stock-exchange-integration/misc/)

# Other

## 117. Vehicle Information in the United States

**Location in collection:** v2 › usa › vehicle › United States Vehicle Information

**What it does (summary):**

The Vehicle Information API provides a way to obtain detailed information about a vehicle in the United States, given its license plate number and status. The API returns a response in JSON format that includes various data points about the vehicle, such as make, model, model year, engine configuration, body class, transmission style, and more.

This API can be useful for a variety of applications, such as vehicle history reporting, automotive research, and insurance underwriting.

**Query type:** `GET`

**Example full address** (with example values):

```
https://api.verifik.co/v2/usa/vehicle?state=AR&plate=EXPLORE
```

**Parameters in the address (after the `?`):**

| Name | Example value | Notes |
| --- | --- | --- |
| state | AR |  |
| plates | EXPLORE |  |

**Common headers:**

| Name | Example value |
| --- | --- |
| Accept | application/json |

**Example with the `curl` tool (for those who request it from your technical team):**

```bash
curl -X GET "https://api.verifik.co/v2/usa/vehicle?state=AR&plate=EXPLORE" \
  -H "Accept: application/json"
```

**Answer examples saved by Postman:**

- **HTTP 200 (OK)**

```json
{

    "data": {

        "plate": "EXPLORE",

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

## 118. vin United States

**Location in collection:** v2 › usa › vehicle › vin United States

**What it does (summary):**

The Vehicle Information API provides a way to obtain detailed information about a vehicle in the United States, given its license plate number and status. The API returns a response in JSON format that includes various data points about the vehicle, such as make, model, model year, engine configuration, body class, transmission style, and more.

This API can be useful for a variety of applications, such as vehicle history reporting, automotive research, and insurance underwriting.

**Query type:** `GET`

**Example full address** (with example values):

```
https://api.verifik.co/v2/usa/vehicle-by-vin?vin=1G3AK47A7CM535209
```

**Parameters in the address (after the `?`):**

| Name | Example value | Notes |
| --- | --- | --- |
| vin | 1G3AK47A7CM535209 |  |

**Common headers:**

| Name | Example value |
| --- | --- |
| Accept | application/json |

**Example with the `curl` tool (for those who request it from your technical team):**

```bash
curl -X GET "https://api.verifik.co/v2/usa/vehicle-by-vin?vin=1G3AK47A7CM535209" \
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

## 119. Florida Driver's License Validation

**Location in collection:** v2 › usa › florida › driver-license › Florida Driver License Validation

**What it does (summary):**

The Florida Driver License Validation API allows developers to programmatically validate the status, restrictions, endorsements, and designations of Florida driver licenses. The API accepts as input a valid Florida driver's license number and returns a response in JSON format containing the license status, expiration date, restrictions, endorsements, and designations.

**Query type:** `GET`

**Example full address** (with example values):

```
https://api.verifik.co/v2/usa/florida/driver-license?documentNumber=S514-172-80-844-0
```

**Parameters in the address (after the `?`):**

| Name | Example value | Notes |
| --- | --- | --- |
| documentNumber | S514-172-80-844-0 | (Required) Driver's license to consult, all data must be entered exactly the same as found in this document, additionally keep in mind that it only applies to Florida licenses, a New York license will fail for this service. |

**Common headers:**

| Name | Example value |
| --- | --- |
| Accept | application/json |

**Example with the `curl` tool (for those who request it from your technical team):**

```bash
curl -X GET "https://api.verifik.co/v2/usa/florida/driver-license?documentNumber=S514-172-80-844-0" \
  -H "Accept: application/json"
```

**Answer examples saved by Postman:**

- **HTTP 200 (OK)**

```json
{

    "data": {

        "documentNumber": "S514-172-80-844-0"

    },

    "signature": {

        "dateTime": "April 8, 2026 11:00 PM",

        "message": "Certified by Verifik.co"

    },

    "id": "GNRC1"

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

## 120. SSN (Social Security Number) Verification

**Location in collection:** v2 › usa › ssn › SSN (Social Security Number) Verification

**What it does (summary):**

The SSN (Social Security Number) Verification API is a powerful tool for verifying Social Security Numbers issued in the United States. This API can be used to quickly validate the issuing status and first year of issuance of an SSN. Returns a response in JSON format that includes the first year the SSN was issued, the issuing state, the SSN itself, and whether it is valid or not.

**Query type:** `GET`

**Example full address** (with example values):

```
https://api.verifik.co/v2/usa/ssn?documentNumber=769-82-2324
```

**Parameters in the address (after the `?`):**

| Name | Example value | Notes |
| --- | --- | --- |
| documentNumber | 769-82-2324 | (Required) SSN to consult, it must be written as is and as found in this document. |

**Common headers:**

| Name | Example value |
| --- | --- |
| Accept | application/json |

**Example with the `curl` tool (for those who request it from your technical team):**

```bash
curl -X GET "https://api.verifik.co/v2/usa/ssn?documentNumber=769-82-2324" \
  -H "Accept: application/json"
```

**Answer examples saved by Postman:**

- **HTTP 200 (OK)**

```json
{

    "data": {

        "documentNumber": "769-82-2324"

    },

    "signature": {

        "dateTime": "April 8, 2026 11:00 PM",

        "message": "Certified by Verifik.co"

    },

    "id": "GNRC1"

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

## 121.Company

**Location in collection:** v2 › usa › company › Company

**What it does (summary):**

The SSN (Social Security Number) Verification API is a powerful tool for verifying Social Security Numbers issued in the United States. This API can be used to quickly validate the issuing status and first year of issuance of an SSN. Returns a response in JSON format that includes the first year the SSN was issued, the issuing state, the SSN itself, and whether it is valid or not.

**Query type:** `GET`

**Example full address** (with example values):

```
https://api.verifik.co/v2/usa/company?business=apple inc
```

**Parameters in the address (after the `?`):**

| Name | Example value | Notes |
| --- | --- | --- |
| business | apple inc |  |

**Common headers:**

| Name | Example value |
| --- | --- |
| Accept | application/json |

**Example with the `curl` tool (for those who request it from your technical team):**

```bash
curl -X GET "https://api.verifik.co/v2/usa/company?business=apple inc" \
  -H "Accept: application/json"
```

**Answer examples saved by Postman:**

- **HTTP 200 (OK)**

```json
{

    "data": {

        "documentType": "ID",

        "documentNumber": "0",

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

## 126. FBI

**Location in collection:** v2 › fbi › FBI

**What it does (summary):**

This API allows users to check if a specific person's full name, document type, and document number are on the DEA (Drug Enforcement Administration) watch list. The API response will include a Boolean alert indicating whether the person is on the watch list, as well as a URL to access the official DEA record on the person (if applicable).

**Query type:** `GET`

**Example full address** (with example values):

```
https://api.verifik.co/v2/fbi?documentType=CC&documentNumber=80251972
```

**Parameters in the address (after the `?`):**

| Name | Example value | Notes |
| --- | --- | --- |
| documentType | CC | (Required) Document type. Allowed values: CC,CE,PA,RC,,PEP,CCVE,NIT,CURP,DNI, CCEC. |
| fullName |  |  |
| fullName |  |  |
| documentNumber | 17636873k |  |
| fullName |  |  |
| documentNumber | 80251972 |  |

**Common headers:**

| Name | Example value |
| --- | --- |
| Accept | application/json |

**Example with the `curl` tool (for those who request it from your technical team):**

```bash
curl -X GET "https://api.verifik.co/v2/fbi?documentType=CC&documentNumber=80251972" \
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

        "documentNumber": "80251972",

        "documentType": "CC",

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

## 127. DEA

**Location in collection:** v2 › dea › DEA

**What it does (summary):**

This API allows users to check if a specific person's full name, document type, and document number are on the DEA (Drug Enforcement Administration) watch list. The API response will include a Boolean alert indicating whether the person is on the watch list, as well as a URL to access the official DEA record on the person (if applicable).

**Query type:** `GET`

**Example full address** (with example values):

```
https://api.verifik.co/v2/dea?documentType=CURP&documentNumber=GUSJ860517HJCZLS06
```

**Parameters in the address (after the `?`):**

| Name | Example value | Notes |
| --- | --- | --- |
| documentType | CURP | (Required) Document type. Allowed values: CC,CE,PA,RC,,PEP,CCVE,NIT,CURP,DNI, CCEC. |
| documentNumber | GUSJ860517HJCZLS06 |  |
| fullName | JESUS ​​ALFREDO GUZMAN SALAZAR |  |
| documentType | CE |  |
| documentNumber | 44871740 |  |
| fullName | ANUAR DE JESUS ​​HERNANDEZ GARCIA |  |
| dateOfBirth | 18/02/1983 | Format DD/MM/YYYY (day/month/year). |

**Common headers:**

| Name | Example value |
| --- | --- |
| Accept | application/json |

**Example with the `curl` tool (for those who request it from your technical team):**

```bash
curl -X GET "https://api.verifik.co/v2/dea?documentType=CURP&documentNumber=GUSJ860517HJCZLS06" \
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

        "documentNumber": "GUSJ860517HJCZLS06",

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

## 129. OFAC

**Location in collection:** v2 › ofac › OFAC

**What it does (summary):**

The OFAC API provides a simple way to check whether a person or entity appears on the United States Department of the Treasury's Office of Foreign Assets Control (OFAC) list of Specially Designated Individuals (SDN) and Blocked Persons.

**Query type:** `GET`

**Example full address** (with example values):

```
https://api.verifik.co/v2/ofac?documentType=NIT&documentNumber=1121329661
```

**Parameters in the address (after the `?`):**

| Name | Example value | Notes |
| --- | --- | --- |
| documentType | NIT | (Required) Type of document to consult. Valid parameters: CC, NIT. |
| documentNumber | VILJ580411HSLLRN09 |  |
| documentNumber | 1121329661 |  |
| fullName | JUAN CARLOS VILLEGAS LOERA |  |
| fullName | FIGUERA VALDEZ JOSE RAMON | 11448109 |
| documentNumber | 1057352 |  |
| fullName | FIGUERA VALDEZ jose ramon |  |
| fullName | ANUAR DE JESUS ​​HERNANDEZ GARCIA |  |

**Common headers:**

| Name | Example value |
| --- | --- |
| Accept | application/json |

**Example with the `curl` tool (for those who request it from your technical team):**

```bash
curl -X GET "https://api.verifik.co/v2/ofac?documentType=NIT&documentNumber=1121329661" \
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

        "documentNumber": "1121329661",

        "documentType": "NIT",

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

## 130. INTERPOL

**Location in collection:** v2 › interpol › INTERPOL

**What it does (summary):**

The Interpol Search API allows you to search for information about a person in the Interpol database. The database contains records of individuals wanted by law enforcement agencies for various reasons such as criminal offenses, terrorist activities, etc. The API returns a response in JSON format that includes the document type, document number, first name, last name, full name, and an array of the person's name components.

**Query type:** `GET`

**Example full address** (with example values):

```
https://api.verifik.co/v2/interpol?documentType=PPT&documentNumber=5519356&expeditionDate=01/12/2023
```

**Parameters in the address (after the `?`):**

| Name | Example value | Notes |
| --- | --- | --- |
| documentType | PPT | (Required) Document type. Valid parameters: CC,CE,PA,RC,,PEP,CCVE,NIT,CURP,DNI, CCEC. |
| documentNumber | 25622914 | 1023942104 |
| documentNumber | 5519356 |  |
| fullName | IVAN LUCIANO MARQUEZ MARIN ARANGO |  |
| documentNumber | 76294536 |  |
| documentNumber | 19304877 |  |
| expeditionDate | 01/12/2023 | Format DD/MM/YYYY (day/month/year). |

**Common headers:**

| Name | Example value |
| --- | --- |
| Accept | application/json |

**Example with the `curl` tool (for those who request it from your technical team):**

```bash
curl -X GET "https://api.verifik.co/v2/interpol?documentType=PPT&documentNumber=5519356&expeditionDate=01/12/2023" \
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

        "documentNumber": "5519356",

        "documentType": "PPT",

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

## 131. EUROPOL

**Location in collection:** v2 › europol › EUROPOL

**What it does (summary):**

The Europol Verification API allows users to verify whether a specific document number and name are found in the Europol database.

This can be useful for companies and organizations to verify the identity of their customers or employees.

**Query type:** `GET`

**Example full address** (with example values):

```
https://api.verifik.co/v2/europol?documentType=CCVE&documentNumber=25622914
```

**Parameters in the address (after the `?`):**

| Name | Example value | Notes |
| --- | --- | --- |
| documentType | CCVE | (Required) Document type. Allowed values: CC,CE,PA,RC,,PEP,CCVE,NIT,CURP,DNI, CCEC. |
| documentNumber | 25622914 | (Required) Document number of the person to be consulted, without spaces or periods. |
| fullName | MUNTEANU, ADRIAN |  |
| dateOfBirth | 18/02/1983 | Format DD/MM/YYYY (day/month/year). |

**Common headers:**

| Name | Example value |
| --- | --- |
| Accept | application/json |

**Example with the `curl` tool (for those who request it from your technical team):**

```bash
curl -X GET "https://api.verifik.co/v2/europol?documentType=CCVE&documentNumber=25622914" \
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

        "documentNumber": "25622914",

        "documentType": "CCVE",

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

## 132. IP Lookup

**Location in collection:** v2 › ip-lookup › IP Lookup

**What it does (summary):**

The IP Lookup API leverages advanced geolocation services to provide accurate latitude and longitude coordinates for the given IP address. Additionally, it retrieves the country, region, and city details, enabling you to understand the physical location of the IP's origin.

ISP details, such as the ISP name and host domain, are valuable for identifying the internet service provider that controls the IP address.

**Query type:** `GET`

**Example full address** (with example values):

```
https://api.verifik.co/v2/ip-lookup?ip=54.196.228.28
```

**Parameters in the address (after the `?`):**

| Name | Example value | Notes |
| --- | --- | --- |
| ip | 54.196.228.28 |  |

**Common headers:**

| Name | Example value |
| --- | --- |
| Accept | application/json |

**Example with the `curl` tool (for those who request it from your technical team):**

```bash
curl -X GET "https://api.verifik.co/v2/ip-lookup?ip=54.196.228.28" \
  -H "Accept: application/json"
```

**Answer examples saved by Postman:**

- **HTTP 200 (OK)**

```json
{

    "data": {

        "ip": "54.196.228.28"

    },

    "signature": {

        "dateTime": "April 8, 2026 11:00 PM",

        "message": "Certified by Verifik.co"

    },

    "id": "GNRC1"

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

## 133. /v2/tin/validate

**Location in collection:** v2 › /v2/tin/validate › /v2/tin/validate

**What it does (summary):**

The Argentine National Identity Document (DNI) verification API allows developers to verify the authenticity of an Argentine identity document (Documento Nacional de Identidad, or DNI) by providing the DNI number. The API returns information such as the person's full name, the first and last name separately, and the DNI number.

This information can be used for various purposes, such as verifying the identity of a customer or validating information provided by a user.

**Query type:** `GET`

**Example full address** (with example values):

```
https://api.verifik.co/v2/tin/validate?msCode=ES&tinNumber=819128Y
```

**Parameters in the address (after the `?`):**

| Name | Example value | Notes |
| --- | --- | --- |
| msCode | EN |  |
| tinNumber | 819128Y |  |

**Common headers:**

| Name | Example value |
| --- | --- |
| Accept | application/json |

**Example with the `curl` tool (for those who request it from your technical team):**

```bash
curl -X GET "https://api.verifik.co/v2/tin/validate?msCode=ES&tinNumber=819128Y" \
  -H "Accept: application/json"
```

**Answer examples saved by Postman:**

- **HTTP 200 (OK)**

```json
{

    "data": {

        "documentType": "CC",

        "documentNumber": "00000000",

        "valid": true,

        "message": "Document images processed successfully."

    },

    "signature": {

        "dateTime": "April 8, 2026 11:00 PM",

        "message": "Certified by Verifik.co"

    },

    "id": "VLD1"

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

    "message": "Invalid or missing image payload."

}
```

---

## 134. Extra Peruvians v3

**Location in the collection:** v3 › pe › cedula › extra › Peruanos extra v3

**What it does (summary):**

This API allows users to obtain detailed information about Peruvian identity cards (DNI). The API returns a response in JSON format that includes document type, document number, full name, first name, last name, check digit, date of birth, date of issue, expiration date, date of death (if applicable), age, gender, marital status, department, province, district, and home district, donor state, ubigeo, zip code, area of ​​death (if applicable), province of death (if applicable), and district of death (if applicable).

Address fields follow the official hierarchy. `department` is the department or region, `province` is the province, and `district` is the district. `homeDistrict` matches `district`. `area` is not returned.

**Query type:** `GET`

**Example full address** (with example values):

```
https://api.verifik.co/v3/pe/cedula/extra?documentType=DNI&documentNumber=43451826
```

**Parameters in the address (after the `?`):**

| Name | Example value | Notes |
| --- | --- | --- |
| documentType | DNI | (Required) Document type. Valid parameter: DNI. |
| documentNumber | 43451826 | (Required) Document number of the person to be consulted, without spaces or periods. |

**Common headers:**

| Name | Example value |
| --- | --- |
| Accept | application/json |

**Example with the `curl` tool (for those who request it from your technical team):**

```bash
curl -X GET "https://api.verifik.co/v3/pe/cedula/extra?documentType=DNI&documentNumber=43451826" \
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

        "documentNumber": "43451826",

        "documentType": "DNI",

        "firstName": "NOMBRE SEGUNDO",

        "fullName": "NOMBRE SEGUNDO APELLIDO",

        "lastName": "APELLIDO",

        "department": "SAN MARTIN",

        "province": "SAN MARTIN",

        "district": "SHAPAJA",

        "homeDistrict": "SHAPAJA"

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

## 135. Peruvians v3

**Location in the collection:** v3 › pe › cedula › Peruanos v3

**What it does (summary):**

The Peruvian Citizen Identification Verification API allows you to verify the identity of a person in Peru using their DNI (National Identity Document) number. The API returns the full name and other related information of the person, along with a signature to certify the authenticity of the response. Address fields are `department` (department or region), `province` (province), `district` (district), and `homeDistrict` (same value as `district`). `area` is not returned.

**Query type:** `GET`

**Example full address** (with example values):

```
https://api.verifik.co/v3/pe/cedula?documentType=DNI&documentNumber=43451826
```

**Parameters in the address (after the `?`):**

| Name | Example value | Notes |
| --- | --- | --- |
| documentType | DNI |  |
| documentNumber | 43451826 |  |

**Common headers:**

| Name | Example value |
| --- | --- |
| Accept | application/json |

**Example with the `curl` tool (for those who request it from your technical team):**

```bash
curl -X GET "https://api.verifik.co/v3/pe/cedula?documentType=DNI&documentNumber=43451826" \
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

        "documentNumber": "43451826",

        "documentType": "DNI",

        "firstName": "NOMBRE SEGUNDO",

        "fullName": "NOMBRE SEGUNDO APELLIDO",

        "lastName": "APELLIDO",

        "department": "CALLAO",

        "province": "CALLAO",

        "district": "CALLAO",

        "homeDistrict": "CALLAO"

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

## 136. Information on Companies in Peru by RUC Number

**Location in the collection:** v3 › pe › company v3 › Information of Companies in Peru by RUC Number

**What it does (summary):**

This API allows users to obtain information about companies in Peru by providing the RUC (Unique Taxpayer Registry) number. The API returns data such as company name, address, tax status, and more. The information is obtained from official sources and is certified by Verifik.co. The API can be used by companies, researchers or anyone who needs to verify the status or information of a company in Peru.

**Query type:** `GET`

**Example full address** (with example values):

```
https://api.verifik.co/v3/pe/company?documentType=RUC&documentNumber=20605980008
```

**Parameters in the address (after the `?`):**

| Name | Example value | Notes |
| --- | --- | --- |
| documentType | RUC | (Required) Document type. Allowed value: RUC. |
| documentNumber | 20605980008 |  |
| documentNumber | 10725480615 |  |

**Common headers:**

| Name | Example value |
| --- | --- |
| Accept | application/json |

**Example with the `curl` tool (for those who request it from your technical team):**

```bash
curl -X GET "https://api.verifik.co/v3/pe/company?documentType=RUC&documentNumber=20605980008" \
  -H "Accept: application/json"
```

**Answer examples saved by Postman:**

- **HTTP 200 (OK)**

```json
{

    "data": {

        "documentType": "RUC",

        "documentNumber": "20605980008",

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

## 137. RUES V3 API

**Location in collection:** v3 › rues › RUES V3 API

**What it does (summary):**

The RUES API provides a way to search for information about companies registered with the Colombian Chamber of Commerce. When submitting a request with the company's NIT (Tax Identification Number), the API will return information such as the company name, address, telephone number, state, city, main activity and license category.

**Query type:** `GET`

**Example full address** (with example values):

```
https://api.verifik.co/v3/co/rues?documentType=NIT&documentNumber=1121329661&category=RM
```

**Parameters in the address (after the `?`):**

| Name | Example value | Notes |
| --- | --- | --- |
| documentType | NIT |  |
| documentNumber | 1121329661 | 890700148 |
| category | RM |  |

**Common headers:**

| Name | Example value |
| --- | --- |
| Accept | application/json |

**Example with the `curl` tool (for those who request it from your technical team):**

```bash
curl -X GET "https://api.verifik.co/v3/co/rues?documentType=NIT&documentNumber=1121329661&category=RM" \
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

        "documentNumber": "1121329661",

        "documentType": "NIT",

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

## 138. Full RUES API V3

**Location in collection:** v3 › rues › RUES API Complete V3

**What it does (summary):**

The RUES API provides a way to search for information about companies registered with the Colombian Chamber of Commerce. When submitting a request with the company's NIT (Tax Identification Number), the API will return information such as the company name, address, telephone number, state, city, main activity and license category.

**Query type:** `GET`

**Example full address** (with example values):

```
https://api.verifik.co/v3/co/rues-complete?documentType=NIT&documentNumber=52993862&category=RNT
```

**Parameters in the address (after the `?`):**

| Name | Example value | Notes |
| --- | --- | --- |
| documentType | NIT |  |
| documentNumber | 52993862 |  |
| category | RNT |  |

**Common headers:**

| Name | Example value |
| --- | --- |
| Accept | application/json |

**Example with the `curl` tool (for those who request it from your technical team):**

```bash
curl -X GET "https://api.verifik.co/v3/co/rues-complete?documentType=NIT&documentNumber=52993862&category=RNT" \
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

        "documentNumber": "52993862",

        "documentType": "NIT",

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

## 139. Eligibility API for Work at Height

**Location in collection:** v3 › ministry-of-labor › certificates › Eligibility API for Work at Height

**What it does (summary):**

The Eligibility for High Altitude Jobs API allows you to check if a citizen is eligible to work in jobs that require being in high altitude areas. This API returns a list of courses the citizen has taken related to working in high altitude areas, as well as the institutions that provided those courses.

**Query type:** `GET`

**Example full address** (with example values):

```
https://api.verifik.co/v3/co/ministerio-de-trabajo/certificados?documentType=CC&documentNumber=1057582023
```

**Parameters in the address (after the `?`):**

| Name | Example value | Notes |
| --- | --- | --- |
| documentType | CC | (Required) Document type. Valid parameters: CC, , CE. |
| documentNumber | 1057582023 |  |

**Common headers:**

| Name | Example value |
| --- | --- |
| Accept | application/json |

**Example with the `curl` tool (for those who request it from your technical team):**

```bash
curl -X GET "https://api.verifik.co/v3/co/ministerio-de-trabajo/certificados?documentType=CC&documentNumber=1057582023" \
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

        "documentNumber": "1057582023",

        "documentType": "CC",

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
