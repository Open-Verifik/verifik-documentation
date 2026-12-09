# Colombia — Verifik public API

> Non-indexed Colombia endpoints. Direct URL only.

> Canonical docs: https://docs.verifik.co/london-stock-exchange-integration/colombia/
**English** (this page) · [Versión en español](/verifik-es/london-stock-exchange-integration/colombia/)

# Colombia

## 23. Extra Colombia ID

**Location in the collection:** v2 › co › cedula › extra › Cedula extra Colombia

`/v2/co/cedula/extra` requires `date` (the cédula expedition date). Format DD/MM/YYYY (day/month/year). `/v2/co/cedula/premium` needs no date.

**What it does (summary):**

The endpoint "Colombian Citizen Identification Information with Additional Data" allows you to obtain additional information about a Colombian citizen's identification document beyond their basic identification information. This endpoint provides data such as date of birth, gender, and whether the person is alive, among others.

To use this endpoint, you must provide the identification number and type of identification document of the Colombian citizen. Upon successful verification, the response will contain not only the Colombian citizen's full name, first name, last name, and identification number, but also their date of birth, gender, and other relevant data.

Note: Please note that this endpoint is designed exclusively for identification documents of Colombian citizens. For other countries and ID document types, see the documentation for the appropriate endpoint.

**Query type:** `GET`

**Example full address** (with example values):

```
https://api.verifik.co/v2/co/cedula/extra?documentType=CC&documentNumber=1121329663&date=16/07/2007
```

**Parameters in the address (after the `?`):**

| Name | Example value | Notes |
| --- | --- | --- |
| documentType | CC | (Required) Document type. Only value allowed: CC. |
| documentNumber | 1121329663 |  |
| date | 16/07/2007 | (Required) Cédula expedition date. Format DD/MM/YYYY (day/month/year). |

**Common headers:**

| Name | Example value |
| --- | --- |
| Accept | application/json |

**Example with the `curl` tool (for those who request it from your technical team):**

```bash
curl -X GET "https://api.verifik.co/v2/co/cedula/extra?documentType=CC&documentNumber=1121329663&date=16/07/2007" \
  -H "Accept: application/json"
```

**Answer examples saved by Postman:**

- **HTTP 200 (OK)**

```json
{

    "data": {

        "arrayName": [

            "LAURA",

            "VANESSA",

            "ESCUDERO",

            "POVEDA"

        ],

        "dateOfBirth": "1989-07-05",

        "documentNumber": "1121329663",

        "documentType": "CC",

        "expeditionDate": "2007-07-16",

        "expeditionPlace": {

            "municipio": null,

            "departamento": null

        },

        "firstName": "LAURA VANESSA",

        "fullName": "LAURA VANESSA ESCUDERO POVEDA",

        "gender": "MUJER",

        "isAlive": true,

        "lastName": "ESCUDERO POVEDA"

    },

    "signature": {

        "dateTime": "April 9, 2026 3:03 PM",

        "message": "Certified by Verifik.co"

    },

    "id": "NEHJG"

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

## 24. Colombia ID

**Location in the collection:** v2 › co › cedula › Cedula › Cedula Colombia

`/v2/co/cedula` does not take a date. `/v2/co/cedula/extra` requires `date` (the cédula expedition date, DD/MM/YYYY). `/v2/co/cedula/premium` needs no date.

**What it does (summary):**

The Colombian Citizen Identification endpoint allows obtaining information about the identification document of a Colombian citizen, such as their full name and identification number. This can be useful for a variety of purposes, such as identity verification or background checks.

To use this service, you must provide the identification number and type of identification document of the Colombian citizen. After a successful verification, the response will contain the full name, first names, last names and identification number of the Colombian citizen.

**Note:** Please note that this service is designed exclusively for identification documents of Colombian citizens. For other countries and types of identification documents, please consult the documentation for the appropriate service.

**Query type:** `GET`

**Example full address** (with example values):

```
https://api.verifik.co/v2/co/cedula?documentType=cc&documentNumber=1121329662
```

**Parameters in the address (after the `?`):**

| Name | Example value | Notes |
| --- | --- | --- |
| documentType | cc | (Required) Document type. Allowed values: CC, CE, PPT, PEP, NIT. |
| documentNumber | 1121329662 |  |

**Common headers:**

| Name | Example value |
| --- | --- |
| Accept | application/json |

**Example with the `curl` tool (for those who request it from your technical team):**

```bash
curl -X GET "https://api.verifik.co/v2/co/cedula?documentType=cc&documentNumber=1121329662" \
  -H "Accept: application/json"
```

**Answer examples saved by Postman:**

- **HTTP 200 (OK)**

```json
{

    "data": {

        "arrayName": [

            "JULIO",

            "CESAR",

            "CABANA",

            "CONTRERAS"

        ],

        "documentNumber": "1121329662",

        "documentType": "CC",

        "firstName": "JULIO CESAR",

        "fullName": "JULIO CESAR CABANA CONTRERAS",

        "lastName": "CABANA CONTRERAS"

    },

    "signature": {

        "dateTime": "April 9, 2026 3:05 PM",

        "message": "Certified by Verifik.co"

    },

    "id": "TFBWA"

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

## 25. Colombian Citizen Information

**Location in the collection:** v2 › co › PEPolitically › Colombian Citizen Information

**What it does (summary):**

The Colombian Citizen Identification endpoint allows obtaining information about the identification document of a Colombian citizen, such as their full name and identification number. This can be useful for a variety of purposes, such as identity verification or background checks.

To use this service, you must provide the identification number and type of identification document of the Colombian citizen. After a successful verification, the response will contain the full name, first names, last names and identification number of the Colombian citizen.

**Note:** Please note that this service is designed exclusively for identification documents of Colombian citizens. For other countries and types of identification documents, please consult the documentation for the appropriate service.

**Query type:** `GET`

**Example full address** (with example values):

```
https://api.verifik.co/v2/co/politically-exposed-persons?documentType=CC&documentNumber=34503110
```

**Parameters in the address (after the `?`):**

| Name | Example value | Notes |
| --- | --- | --- |
| documentType | CC |  |
| documentNumber | 34503110 | CC 208079, 39773381, 34503110, 1026566862, 7185863 |

**Common headers:**

| Name | Example value |
| --- | --- |
| Accept | application/json |

**Example with the `curl` tool (for those who request it from your technical team):**

```bash
curl -X GET "https://api.verifik.co/v2/co/politically-exposed-persons?documentType=CC&documentNumber=34503110" \
  -H "Accept: application/json"
```

**Answer examples saved by Postman:**

- **HTTP 200 (OK)**

```json
{

    "data": {

        "detail": [

            {

                "declarant": "FRANCIA ELENA MARQUEZ MINA                                                                                                                CEDULA DE CIUDADANIA -                                        34503110",

                "declaration": "2946958-01                                                                                                                                                            Declaración inicial",

                "declarationStatus": "FINALIZADO",

                "entity": "DEPARTAMENTO ADMINISTRATIVO DE LA PRESIDENCIA DE LA REPUBLICA",

                "positionContractor": "VICEPRESIDENTE DE LA REPÚBLICA",

                "publicationDate": "2025-09-18 14:53",

                "publicationType": "PERIÓDICO"

            },

            {

                "declarant": "FRANCIA ELENA MARQUEZ MINA                                                                                                                CEDULA DE CIUDADANIA -                                        34503110",

                "declaration": "1943956-02                                                                                                                                                            Corrección de 1943956-01",

                "declarationStatus": "FINALIZADO",

                "entity": "MINISTERIO DE IGUALDAD Y EQUIDAD",

                "positionContractor": "MINISTRO",

                "publicationDate": "2024-08-21 18:18",

                "publicationType": "PERIÓDICO"

            },

            {

                "declarant": "FRANCIA ELENA MARQUEZ MINA                                                                                                                CEDULA DE CIUDADANIA -                                        34503110",

                "declaration": "1943814-02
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

    "message": "documentNumber maximum length exceeded.\n"

}
```

---

## 26. Colombian Citizen Information with Additional Data

**Location in the collection:** v2 › co › migracion › CE › Colombian Citizen Information with Additional Data

**What it does (summary):**

The endpoint "Colombian Citizen Identification Information with Additional Data" allows you to obtain additional information about a Colombian citizen's identification document beyond their basic identification information. This endpoint provides data such as date of birth, gender, and whether the person is alive, among others.

To use this endpoint, you must provide the identification number and type of identification document of the Colombian citizen. Upon successful verification, the response will contain not only the Colombian citizen's full name, first name, last name, and identification number, but also their date of birth, gender, and other relevant data.

Note: Please note that this endpoint is designed exclusively for identification documents of Colombian citizens. For other countries and ID document types, see the documentation for the appropriate endpoint.

**Query type:** `GET`

**Example full address** (with example values):

```
https://api.verifik.co/v2/co/foreigner-id/ce?documentNumber=844409&expeditionDate=13/10/2021
```

**Parameters in the address (after the `?`):**

| Name | Example value | Notes |
| --- | --- | --- |
| documentNumber | 844409 | (Required) Document number of the person to be consulted, without spaces or periods. |
| expeditionDate | 13/10/2021 | (Required) Format DD/MM/YYYY (day/month/year). |

**Common headers:**

| Name | Example value |
| --- | --- |
| Accept | application/json |

**Example with the `curl` tool (for those who request it from your technical team):**

```bash
curl -X GET "https://api.verifik.co/v2/co/foreigner-id/ce?documentNumber=844409&expeditionDate=13/10/2021" \
  -H "Accept: application/json"
```

**Answer examples saved by Postman:**

- **HTTP 200 (OK)**

```json
{

    "data": {

        "arrayName": [

            "ENDER",

            "JOSE",

            "BLANCO",

            "ROMERO"

        ],

        "documentNumber": "844409",

        "documentType": "CE",

        "expeditionDate": "2021-10-13",

        "firstName": "ENDER JOSE",

        "fullName": "ENDER JOSE BLANCO ROMERO",

        "lastName": "BLANCO ROMERO",

        "status": "VIGENTE"

    },

    "signature": {

        "dateTime": "April 9, 2026 3:08 PM",

        "message": "Certified by Verifik.co"

    },

    "id": "2CL2D"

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

## 27. Colombian Citizen Information with Additional Data

**Location in the collection:** v2 › co › migracion › PEP › Colombian Citizen Information with Additional Data

**What it does (summary):**

The endpoint "Colombian Citizen Identification Information with Additional Data" allows you to obtain additional information about a Colombian citizen's identification document beyond their basic identification information. This endpoint provides data such as date of birth, gender, and whether the person is alive, among others.

To use this endpoint, you must provide the identification number and type of identification document of the Colombian citizen. Upon successful verification, the response will contain not only the Colombian citizen's full name, first name, last name, and identification number, but also their date of birth, gender, and other relevant data.

Note: Please note that this endpoint is designed exclusively for identification documents of Colombian citizens. For other countries and ID document types, see the documentation for the appropriate endpoint.

**Query type:** `GET`

**Example full address** (with example values):

```
https://api.verifik.co/v2/co/foreigner-id/pep?documentNumber=821162718021982&expeditionDate=08/08/2018
```

**Parameters in the address (after the `?`):**

| Name | Example value | Notes |
| --- | --- | --- |
| documentNumber | 821162718021982 | (Required) Document number of the person to be consulted, without spaces or periods. |
| expeditionDate | 08/08/2018 | (Required) Date of issue of the document. Format DD/MM/YYYY (day/month/year). |

**Common headers:**

| Name | Example value |
| --- | --- |
| Accept | application/json |

**Example with the `curl` tool (for those who request it from your technical team):**

```bash
curl -X GET "https://api.verifik.co/v2/co/foreigner-id/pep?documentNumber=821162718021982&expeditionDate=08/08/2018" \
  -H "Accept: application/json"
```

**Answer examples saved by Postman:**

- **HTTP 200 (OK)**

```json
{

    "data": {

        "arrayName": [

            "JOSE",

            "RAFAEL",

            "FARFAN",

            "CORTEZ"

        ],

        "documentNumber": "821162718021982",

        "documentType": "PEP",

        "expeditionDate": "2018-08-08T00:00:00.000Z",

        "expirationDate": null,

        "firstName": "JOSE RAFAEL",

        "fullName": "JOSE RAFAEL FARFAN CORTEZ",

        "lastName": "FARFAN CORTEZ",

        "status": "VENCIDO"

    },

    "signature": {

        "dateTime": "April 9, 2026 3:08 PM",

        "message": "Certified by Verifik.co"

    },

    "id": "XUHU4"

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

## 28. Colombian Citizen Information with Additional Data

**Location in the collection:** v2 › co › migracion › PPT › Colombian Citizen Information with Additional Data

**What it does (summary):**

The endpoint "Colombian Citizen Identification Information with Additional Data" allows you to obtain additional information about a Colombian citizen's identification document beyond their basic identification information. This endpoint provides data such as date of birth, gender, and whether the person is alive, among others.

To use this endpoint, you must provide the identification number and type of identification document of the Colombian citizen. Upon successful verification, the response will contain not only the Colombian citizen's full name, first name, last name, and identification number, but also their date of birth, gender, and other relevant data.

Note: Please note that this endpoint is designed exclusively for identification documents of Colombian citizens. For other countries and ID document types, see the documentation for the appropriate endpoint.

**Query type:** `GET`

**Example full address** (with example values):

```
https://api.verifik.co/v2/co/foreigner-id/ppt?documentNumber=5519356&expeditionDate=01/12/2023
```

**Parameters in the address (after the `?`):**

| Name | Example value | Notes |
| --- | --- | --- |
| documentNumber | 5519356 | (Required) Document number of the person to be consulted, without spaces or periods. |
| expeditionDate | 01/12/2023 | (Required) Date of issue of the document. Format DD/MM/YYYY (day/month/year). |

**Common headers:**

| Name | Example value |
| --- | --- |
| Accept | application/json |

**Example with the `curl` tool (for those who request it from your technical team):**

```bash
curl -X GET "https://api.verifik.co/v2/co/foreigner-id/ppt?documentNumber=5519356&expeditionDate=01/12/2023" \
  -H "Accept: application/json"
```

**Answer examples saved by Postman:**

- **HTTP 200 (OK)**

```json
{

    "data": {

        "arrayName": [

            "NORIS",

            "ESMERALDA",

            "RODRIGUEZ",

            "MEDINA"

        ],

        "documentNumber": "5519356",

        "documentType": "PPT",

        "expeditionDate": "2023-12-01T00:00:00.000Z",

        "expirationDate": "30/05/2031",

        "firstName": "NORIS ESMERALDA",

        "fullName": "NORIS ESMERALDA RODRIGUEZ MEDINA",

        "lastName": "RODRIGUEZ MEDINA",

        "status": "VIGENTE"

    },

    "signature": {

        "dateTime": "April 9, 2026 3:09 PM",

        "message": "Certified by Verifik.co"

    },

    "id": "ILQSK"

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

## 29. Colombian Legal Processes API

**Location in the collection:** v2 › co › branch › processes › Colombian Legal Processes API

**What it does (summary):**

The Colombian Legal Processes API provides information about the legal processes associated with a Colombian citizen or company. Given a valid Colombian document number, this API returns a list of legal processes that match the query name of the subject, as well as information about each legal process, including the date of the process, the last action date, the office where it was processed, and the subjects involved in the process. This API is useful for people and organizations that need to verify the legal history of a person in Colombia.

Note: The Judicial Branch does not generate exact queries using the identity card data, the queries are made through the name, so Verifik does not guarantee a 100% successful response due to this limitation presented by the data source.

**Query type:** `GET`

**Example full address** (with example values):

```
https://api.verifik.co/v2/co/rama/procesos?documentType=CC&documentNumber=63535790
```

**Parameters in the address (after the `?`):**

| Name | Example value | Notes |
| --- | --- | --- |
| documentType | CC | (Required) Document type. Valid parameters: CC, NIT. |
| documentNumber | 63535790 | (Required) Document number of the person for whom you want to search for judicial processes. |

**Common headers:**

| Name | Example value |
| --- | --- |
| Accept | application/json |

**Example with the `curl` tool (for those who request it from your technical team):**

```bash
curl -X GET "https://api.verifik.co/v2/co/rama/procesos?documentType=CC&documentNumber=63535790" \
  -H "Accept: application/json"
```

**Answer examples saved by Postman:**

- **HTTP 200 (OK)**

```json
{

    "data": {

        "consultedSubject": "DIANA ROCIO GARCIA PEÑARANDA",

        "documentNumber": "63535790",

        "documentType": "CC",

        "list": [

            {

                "idProceso": "1812531344",

                "idConexion": "283",

                "llaveProceso": "20001310500120220007400",

                "fechaProceso": "2022-03-11T00:00:00",

                "fechaUltimaActuacion": "2023-07-24T00:00:00",

                "despacho": "JUZGADO 001 LABORAL  DE VALLEDUPAR ",

                "departamento": "CESAR",

                "sujetosProcesales": {

                    "demandante": "ANGELA  - LOPEZ VALERA",

                    "demandado": "DIANA ROCIO GARCIA PEÑARANDA"

                },

                "esPrivado": false

            },

            {

                "idProceso": "172173761",

                "idConexion": "149",

                "llaveProceso": "20001333300520240008000",

                "fechaProceso": "2024-04-12T00:00:00",

                "fechaUltimaActuacion": "2025-06-12T00:00:00",

                "despacho": "JUZGADO 005 ADMINISTRATIVO  DE VALLEDUPAR ",

                "departamento": "CESAR",

                "sujetosProcesales": {

                    "Sin Tipo de Sujeto": "AGENCIA NACIONAL DE DEFENSA JURÍDICA DEL ESTADO",

                    "demandante": "DIANA ROCIO GARCIA PEÑARANDA",

                    "demandado": "MUNICIPIO DE PAILITAS",

                    "ministerioPublico": "ANDY    ALEXANDER IBARRA USTARIZ"

                },

                "esPrivado": false

            },

            {

                "idProceso": "128369561",

                "idConexion": "345",

                "llaveProceso": "20001400300520200000400",

                "fechaProceso": "2020-01-14T00:00:00",

                "fechaUltimaActuacion": "2025-09-10T00:00:00",

                "despacho": "JUZGADO 005 CIVIL MUNICIPAL DE VALLEDUPAR ",

                "departamento": "CESAR",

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

    "message": "documentNumber maximum length exceeded.\n"

}
```

---

## 30. Get details of a legal process by number

**Location in collection:** v2 › co › branch › process › processNumber › Get details of a legal process by number

**What it does (summary):**

The Verifik.co API for the Judicial Branch allows users to obtain details of a specific legal process in Colombia by providing its number. The API returns a response in JSON format that contains information such as the type of process, class and subclass, the parties involved, actions taken, and more. The data is certified by Verifik.co and includes a signature with the date and time of certification.

This API can be useful for legal professionals and people who need to obtain legal information about a particular case.

**Query type:** `GET`

**Example full address** (with example values):

```
https://api.verifik.co/v2/co/rama/proceso/:processNumber
```

**Common headers:**

| Name | Example value |
| --- | --- |
| Accept | application/json |

**Example with the `curl` tool (for those who request it from your technical team):**

```bash
curl -X GET "https://api.verifik.co/v2/co/rama/proceso/:processNumber" \
  -H "Accept: application/json"
```

**Answer examples saved by Postman:**

- **HTTP 200 (OK)**

```json
{

    "data": {

        "actions": [

            {

                "idRegActuacion": "1237352083",

                "llaveProceso": "11001310504520230033800",

                "consActuacion": "8",

                "fechaActuacion": "2024-12-18T00:00:00",

                "actuacion": "Fijacion estado",

                "anotacion": "Actuación registrada el 18/12/2024 a las 15:15:21.",

                "fechaInicial": "2024-12-19T00:00:00",

                "fechaFinal": "2024-12-19T00:00:00",

                "fechaRegistro": "2024-12-18T00:00:00",

                "codRegla": "00",

                "conDocumentos": false,

                "cant": "8"

            },

            {

                "idRegActuacion": "1237352073",

                "llaveProceso": "11001310504520230033800",

                "consActuacion": "7",

                "fechaActuacion": "2024-12-18T00:00:00",

                "actuacion": "Auto requiere",

                "anotacion": "AUTO REQUIERE ",

                "fechaInicial": null,

                "fechaFinal": null,

                "fechaRegistro": "2024-12-18T00:00:00",

                "codRegla": "00",

                "conDocumentos": false,

                "cant": "8"

            },

            {

                "idRegActuacion": "1127570363",

                "llaveProceso": "11001310504520230033800",

                "consActuacion": "6",

                "fechaActuacion": "2024-07-08T00:00:00",

                "actuacion": "Al despacho",

                "anotacion": null,

                "fechaInicial": null,

                "fechaFinal": null,

                "fechaRegistro": "2024-07-08T00:00:00",

                "codRegla": "00",

                "conDocumentos": false,

                "cant": "8"

            },

            {

                "idRegActuacion": "1061569603",

                "llaveProceso": "11001310504520230033800",

                "consActuacion": "5",

                "fechaActuaci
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

    "code": "Conflict",

    "message": "Endpoint out of service."

}
```

---

## 31. Lawyer Verification API

**Location in collection:** v2 › co › branch › lawyers › Lawyer Verification API

**What it does (summary):**

The Lawyer Verification API provides a comprehensive solution to verify the professional credentials of lawyers in Colombia. This access point allows you to validate a lawyer's document number and type and obtain essential information about their professional status.

**Query type:** `GET`

**Example full address** (with example values):

```
https://api.verifik.co/v2/co/rama/abogados?documentType=CC&documentNumber=7570624
```

**Parameters in the address (after the `?`):**

| Name | Example value | Notes |
| --- | --- | --- |
| documentType | CC | (Required) Document type. Valid parameters: CC, NIT, CE. |
| documentNumber | 7570624 | (Required) Document number of the person for whom you want to search for judicial processes. |

**Common headers:**

| Name | Example value |
| --- | --- |
| Accept | application/json |

**Example with the `curl` tool (for those who request it from your technical team):**

```bash
curl -X GET "https://api.verifik.co/v2/co/rama/abogados?documentType=CC&documentNumber=7570624" \
  -H "Accept: application/json"
```

**Answer examples saved by Postman:**

- **HTTP 200 (OK)**

```json
{

    "data": {

        "arrayName": [

            "FABIAN",

            "ENRIQUE",

            "DAZA",

            "MORALES"

        ],

        "documentNumber": "7570624",

        "documentType": "CC",

        "firstName": "FABIAN ENRIQUE",

        "fullName": "FABIAN ENRIQUE DAZA MORALES",

        "lastName": "DAZA MORALES",

        "results": [

            {

                "contactId": "df541c14-ed72-e511-80f1-005056b16b17",

                "documentNumber": "7570624",

                "documentTypeId": "1",

                "documentTypeName": "Cédula de ciudadanía",

                "firstName": "FABIAN ENRIQUE",

                "lastName": "DAZA MORALES",

                "nonValidityReason": " - ",

                "numberOfRecords": "1",

                "personalEmail": "-",

                "statusName": "Vigente",

                "tarcarliceNumber": "152806"

            }

        ]

    },

    "signature": {

        "dateTime": "April 9, 2026 3:13 PM",

        "message": "Certified by Verifik.co"

    },

    "id": "AJ6NP"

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

## 32. Lawyers Validity Verification API

**Location in the collection:** v2 › co › branch › lawyers › Lawyers Validity Verification API

**What it does (summary):**

The Lawyer Verification API provides a comprehensive solution to verify the professional credentials of lawyers in Colombia. This access point allows you to validate a lawyer's document number and type and obtain essential information about their professional status.

**Query type:** `GET`

**Example full address** (with example values):

```
https://api.verifik.co/v2/co/rama/certificado/vigencia?documentType=CC&documentNumber=72257968&quality=ABG
```

**Parameters in the address (after the `?`):**

| Name | Example value | Notes |
| --- | --- | --- |
| documentType | CC | (Required) Document type. Valid parameters: CC, NIT, CE. |
| documentNumber | 72257968 | (Required) Document number of the person for whom you want to search for judicial processes. |
| quality | ABG |  |

**Common headers:**

| Name | Example value |
| --- | --- |
| Accept | application/json |

**Example with the `curl` tool (for those who request it from your technical team):**

```bash
curl -X GET "https://api.verifik.co/v2/co/rama/certificado/vigencia?documentType=CC&documentNumber=72257968&quality=ABG" \
  -H "Accept: application/json"
```

**Answer examples saved by Postman:**

- **HTTP 200 (OK)**

```json
{

    "data": {

        "certificado": "",

        "documentNumber": "72257968",

        "documentType": "CC",

        "encalidad": "Abogado",

        "estado": "Vigente",

        "fechaCreacion": "02/06/2009",

        "fechaExpedicion": "2009/06/02",

        "idHojaDeVida": "9d36050d-2e73-e511-80f1-005056b16b17",

        "motivoNoVigencia": " - ",

        "numeroTarCarLice": "180331",

        "observacionesPenaAccesoria": null,

        "quality": "ABG"

    },

    "signature": {

        "dateTime": "April 9, 2026 3:14 PM",

        "message": "Certified by Verifik.co"

    },

    "id": "LA1NG"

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

## 33. Lawyer Verification API

**Location in collection:** v2 › co › branch › files › Lawyer Verification API

**What it does (summary):**

The Lawyer Verification API provides a comprehensive solution to verify the professional credentials of lawyers in Colombia. This access point allows you to validate a lawyer's document number and type and obtain essential information about their professional status.

**Query type:** `GET`

**Example full address** (with example values):

```
https://api.verifik.co/v2/co/rama/juzgado/expedientes?documentType=CC&documentNumber=16452888&city=CALI
```

**Parameters in the address (after the `?`):**

| Name | Example value | Notes |
| --- | --- | --- |
| documentType | CC | (Required) Document type. Valid parameters: CC, NIT, CE. |
| documentNumber | 16452888 | (Required) Document number of the person for whom you want to search for judicial processes. |
| city ​​| CALI |  |

**Common headers:**

| Name | Example value |
| --- | --- |
| Accept | application/json |

**Example with the `curl` tool (for those who request it from your technical team):**

```bash
curl -X GET "https://api.verifik.co/v2/co/rama/juzgado/expedientes?documentType=CC&documentNumber=16452888&city=CALI" \
  -H "Accept: application/json"
```

**Answer examples saved by Postman:**

- **HTTP 200 (OK)**

```json
{

    "data": {

        "appeal": "00",

        "city": "CALI",

        "codeRoom": "04",

        "consOffice": "002",

        "corporation": "40",

        "court": "8021",

        "courtOfepms": "002",

        "documentNumber": "16452888",

        "documentType": "CC",

        "filingNumber": "76892400400220030002100",

        "municipality": "76892",

        "name": "MARCOS - HERNANDEZ",

        "receiptDate": "27/8/2010",

        "representative": "JOSE  ALBEIRO PARRA  PARRA",

        "year": "2003"

    },

    "signature": {

        "dateTime": "April 9, 2026 3:14 PM",

        "message": "Certified by Verifik.co"

    },

    "id": "YG6AF"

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

## 34. Fasecolda API per plate

**Location in the collection:** v2 › co › Fasecolda › Plate query › Fasecolda API by plate

**What it does (summary):**

The Colombian Legal Processes API provides information about the legal processes associated with a Colombian citizen or company. Given a valid Colombian document number, this API returns a list of legal processes that match the query name of the subject, as well as information about each legal process, including the date of the process, the last action date, the office where it was processed, and the subjects involved in the process. This API is useful for people and organizations that need to verify the legal history of a person in Colombia.

Note: The Judicial Branch does not generate exact queries using the identity card data, the queries are made through the name, so Verifik does not guarantee a 100% successful response due to this limitation presented by the data source.

**Query type:** `GET`

**Example full address** (with example values):

```
https://api.verifik.co/v2/co/fasecolda/values-by-plate?plate=CRL299
```

**Parameters in the address (after the `?`):**

| Name | Example value | Notes |
| --- | --- | --- |
| plates | CRL299 |  |

**Example with the `curl` tool (for those who request it from your technical team):**

```bash
curl -X GET "https://api.verifik.co/v2/co/fasecolda/values-by-plate?plate=CRL299"
```

**Answer examples saved by Postman:**

- **HTTP 200 (OK)**

```json
{

    "data": {

        "absShow": "SI",

        "airbags": "2",

        "airconditioningShow": "SI",

        "axles": "2",

        "bcpp": "92500",

        "brakes": "DISCO/DISCO",

        "capacityLoad": "0",

        "capacityPassengers": "5",

        "category": "LIVIANO PASAJEROS",

        "class": "AUTOMOVIL",

        "country": "KOR",

        "cylinderCapacity": "1796",

        "doors": "4",

        "electricChairs": "0",

        "electricGlasses": "4",

        "electricMirrors": "2",

        "explorersShow": "SI",

        "foodSystem": "NO APLICA",

        "fuel": "GASOLINA",

        "groupUpdate": "2",

        "homoloCode": "01601246",

        "importedShow": "SI",

        "line1": "CRUZE",

        "line2": "NICKEL [LS]",

        "line3": "AT 1800CC 4P CT",

        "long": "4600",

        "marke": "CHEVROLET",

        "novelty": "A",

        "observation": "",

        "plate": "CRL299",

        "power": "141",

        "rearSuspension": "NO APLICA",

        "reverseCameraShow": "NO",

        "segmentCylinder": "L",

        "segmentSize": "D",

        "sensorsShow": "NO",

        "service": "PARTICULAR",

        "sunroofShow": "SI",

        "tachometer": "NO APLICA",

        "traction": "DELANTERA",

        "transmission": "4X2",

        "typeAddress": "HIDRÁULICA",

        "typeAirConditioning": "AUTOMATICO",

        "typeBox": "AUTOMATICA",

        "typeHeadlights": "HALOGENO",

        "typology": "SEDAN",

        "upholsteryLeatherShow": "NO",

        "valueModel": [

            {

                "estado": "USADO",

                "idEstado": "1",

                "modelo": "2013",

                "modeloId": "44",

                "valor": "35300"

            },

            {

                "estado": "USADO",

                "idEstado": "1",

                "modelo": "2012",

                "modeloId": "43",

                "valor": "31800"

            },

            {

                "estado"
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

## 35. Colombian Legal Processes API

**Location in the collection:** v2 › co › Fascolda › Claims › Colombian Legal Processes API

**What it does (summary):**

The Colombian Legal Processes API provides information about the legal processes associated with a Colombian citizen or company. Given a valid Colombian document number, this API returns a list of legal processes that match the query name of the subject, as well as information about each legal process, including the date of the process, the last action date, the office where it was processed, and the subjects involved in the process. This API is useful for people and organizations that need to verify the legal history of a person in Colombia.

Note: The Judicial Branch does not generate exact queries using the identity card data, the queries are made through the name, so Verifik does not guarantee a 100% successful response due to this limitation presented by the data source.

**Query type:** `GET`

**Example full address** (with example values):

```
https://api.verifik.co/v2/co/fasecolda/sinister?plate=DCS022
```

**Parameters in the address (after the `?`):**

| Name | Example value | Notes |
| --- | --- | --- |
| plates | DCS022 | DCS022 |

**Common headers:**

| Name | Example value |
| --- | --- |
| Accept | application/json |

**Example with the `curl` tool (for those who request it from your technical team):**

```bash
curl -X GET "https://api.verifik.co/v2/co/fasecolda/sinister?plate=DCS022" \
  -H "Accept: application/json"
```

**Answer examples saved by Postman:**

- **HTTP 200 (OK)**

```json
{

    "data": {

        "plate": "DCS022",

        "sinister": [

            {

                "accidentDate": "20/10/2013",

                "id": "1",

                "protection": "PÃ©rdida Mayor CuantÃ­a"

            }

        ]

    },

    "signature": {

        "dateTime": "April 9, 2026 3:16 PM",

        "message": "Certified by Verifik.co"

    },

    "id": "F53V7"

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

## 36. Colombian Legal Process API Copy

**Location in the collection:** v2 › co › phasecolda › query code › Colombian Legal Processes API Copy

**What it does (summary):**

The Colombian Legal Processes API provides information about the legal processes associated with a Colombian citizen or company. Given a valid Colombian document number, this API returns a list of legal processes that match the query name of the subject, as well as information about each legal process, including the date of the process, the last action date, the office where it was processed, and the subjects involved in the process. This API is useful for people and organizations that need to verify the legal history of a person in Colombia.

Note: The Judicial Branch does not generate exact queries using the identity card data, the queries are made through the name, so Verifik does not guarantee a 100% successful response due to this limitation presented by the data source.

**Query type:** `GET`

**Example full address** (with example values):

```
https://api.verifik.co/v2/co/fasecolda/values-by-code?codeFasecolda=01635021
```

**Parameters in the address (after the `?`):**

| Name | Example value | Notes |
| --- | --- | --- |
| codeFasecolda | 01635021 |  |

**Common headers:**

| Name | Example value |
| --- | --- |
| Accept | application/json |

**Example with the `curl` tool (for those who request it from your technical team):**

```bash
curl -X GET "https://api.verifik.co/v2/co/fasecolda/values-by-code?codeFasecolda=01635021" \
  -H "Accept: application/json"
```

**Answer examples saved by Postman:**

- **HTTP 200 (OK)**

```json
{

    "data": {

        "absShow": "SI",

        "airbags": "6",

        "airconditioningShow": "SI",

        "axles": "2",

        "bcpp": "152500",

        "brakes": "DISCO/TAMBOR",

        "capacityLoad": "0",

        "capacityPassengers": "5",

        "category": "LIVIANO PASAJEROS",

        "class": "CAMIONETA PASAJ.",

        "code": "01635021",

        "codeFasecolda": "01635021",

        "country": "BRA",

        "cylinderCapacity": "1200",

        "doors": "5",

        "electricChairs": "0",

        "electricGlasses": "4",

        "electricMirrors": "2",

        "explorersShow": "SI",

        "foodSystem": "NO APLICA",

        "fuel": "GASOLINA",

        "groupUpdate": "2",

        "homoloCode": "01606249",

        "importedShow": "SI",

        "line1": "TRACKER [2]",

        "line2": "PREMIER",

        "line3": "TP 1200CC T CT",

        "long": "4270",

        "marke": "CHEVROLET",

        "novelty": "M",

        "observation": "",

        "power": "132",

        "rearSuspension": "NO APLICA",

        "reverseCameraShow": "SI",

        "segmentCylinder": "Y",

        "segmentSize": "B",

        "sensorsShow": "SI",

        "service": "PARTICULAR",

        "sunroofShow": "SI",

        "tachometer": "NO APLICA",

        "traction": "DELANTERA",

        "transmission": "4X2",

        "typeAddress": "ELÉCTRICA",

        "typeAirConditioning": "NO DISPONIBLE",

        "typeBox": "TIPTRONICA",

        "typeHeadlights": "LED",

        "typology": "UTILITARIO DEPORTIVO 4X2",

        "upholsteryLeatherShow": "NO",

        "valueModel": [

            {

                "estado": "USADO",

                "idEstado": "1",

                "modelo": "2024",

                "modeloId": "41007",

                "valor": "112200"

            },

            {

                "estado": "NUEVO",

                "idEstado": "1",

                "modelo": "2024",

                "modeloId": "41007",

                "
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

    "code": "Conflict",

    "message": "Endpoint out of service."

}
```

---

## 37. Comptroller's Certificate API

**Location in the collection:** v2 › co › comptroller › certificate › Comptroller's Certificate API

**What it does (summary):**

The Comptroller's Certificate API allows you to verify a certificate of good conduct issued by the Comptroller's Office of Colombia. Simply provide the document type and number, and the API will return the lookup date and a base64-encoded PDF of the certificate.

The API response is certified by Verifik.co to ensure the authenticity of the data. Use this API to quickly and easily confirm the good conduct of a Colombian company or individual.

**Query type:** `GET`

**Example full address** (with example values):

```
https://api.verifik.co/v2/co/contraloria/certificado?documentType=CC&documentNumber=1121329662
```

**Parameters in the address (after the `?`):**

| Name | Example value | Notes |
| --- | --- | --- |
| documentType | CC | (Required) Document type. Valid parameters: CC, CE, PA, PEP.  |
| documentNumber | 1121329662 | (Required) Document number of the person to be consulted, without spaces or periods. |

**Common headers:**

| Name | Example value |
| --- | --- |
| Accept | application/json |

**Example with the `curl` tool (for those who request it from your technical team):**

```bash
curl -X GET "https://api.verifik.co/v2/co/contraloria/certificado?documentType=CC&documentNumber=1121329662" \
  -H "Accept: application/json"
```

**Answer examples saved by Postman:**

- **HTTP 200 (OK)**

```json
{

    "data": {

        "documentType": "CC",

        "documentNumber": "1121329662",

        "searchDate": "2026-04-09T15:18:28.537Z",

        "pdfBase64": "data:application/pdf;base64,JVBERi0xLjQKJeLjz9MKMSAwIG9iago8PC9UeXBlL1hPYmplY3QvU3VidHlwZS9JbWFnZS9XaWR0aCAyNTAvSGVpZ2h0IDI1NC9GaWx0ZXIvRENURGVjb2RlL0NvbG9yU3BhY2UvRGV2aWNlUkdCL0JpdHNQZXJDb21wb25lbnQgOC9MZW5ndGggMzMyMj4+c3RyZWFtCv/Y/+AAEEpGSUYAAQEBAEgASAAA/9sAQwAGBAQEBQQGBQUGCQYFBgkLCAYGCAsMCgoLCgoMEAwMDAwMDBAMDg8QDw4MExMUFBMTHBsbGxwgICAgICAgICAg/9sAQwEHBwcNDA0YEBAYGhURFRogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAg/8AAEQgA/gD6AwERAAIRAQMRAf/EABsAAQACAwEBAAAAAAAAAAAAAAABBQIDBAYI/8QALhAAAgEDBAEEAQQCAgMAAAAAAAECAwQRBRIhMUETIjJRQgYjYXEUMxVSQ4Gx/8QAFAEBAAAAAAAAAAAAAAAAAAAAAP/EABQRAQAAAAAAAAAAAAAAAAAAAAD/2gAMAwEAAhEDEQA/APqkAAAAAAAAAAAMgYSqpAY+tnoDH1JsCG6oGFS69L5gRG/pvyBsV1B+QNirQYGSmgMgAAAAAAAAAAAAAAAAAAAAAAEOSXYGqVZ9RWQMcSfbwBO1L+QGV9AMgSmwKD9QympRwwKeNat4kBsjd14+QOilq1aHfIFhR1vPy4AsKGoUZ/lyB2wq7gM8oCQAAAAAAAAAAAAAAAAABqlW8RAwUW+ZATwugGQIAAAJQFD+ovlECmj0BIDAEYAmNSrDmLA77TWa1J+95QF5a6tRrpc4YHfComBmAAAAAAAAAAAAAABEpJdgaJSlUfHQE+2KAjkAAAnAD2rtga53VCHckBqepWy8gUuuXdOs47AKpdATlAAJAZAjbkApTg8xYFrp+tTi1Co+APQULqNRZT4A6E8gSAAAAAAAAAAAIlJRWQNHM3l9ATnwugIAASkBrq3FCkvfICtr65l7aMc/yBoS1K4eeYpgboaLcz5nUA3rQo+ZAZLQqPkDGWgUX0By1f02/wAWBwXGj3NLpZA4pRnHiSwBCaYEsABDiB12eo1aEsN+0D0ljfQrR4YHeAAAAAAAAAAQ2ksgc/NSXPxAyb8ICAAE8RW6XQFTeaxmXpW6zIDXQ0q5uXurvCYFrbaXb0ellgdail0BIAAAAAQ0n2By3GmW9btAUt9oE4ZlRAp5RnTltmuQAACMAb7O7nb1V9AersbuNammgOwAAAAAAAABoqS3SwugD4WEBAACKlSFKDnN4SApbi7uNQqejQyqf2BZ6fpNG2jmS3VPsCwAAAAAAAAAAAACv1HSaNzB4WJgeWurWtaVHCa9v2Br7/oABHgDt0q+lQqqLftA9XQrKcU10BuAAAAAABrqz2rjsDXFbVnyAAAJyjTg5y6QFJVnX1O49OHFFdgXVnY0bWmowXPlgdIAAAAjKAjegG9AN6AyyAAAAAHPeWNG5puM1z9geSv7CtZVnx+34YHMBIEPvIF3o+pdU5sD0MJbo5AyAAAAEN4QGj5T3eAD5YACf7Aqb6tUuqyoUvj5AtbKzp21JRiufLA6AAADGU0gOardxj28AcVbVILpgcstYkBj/wAxMDOGrvyB10tThLtgdtK6jJccgb1JMDIAAA5r2zp3NFwkufDA8fcW07aq6cv/AEBqAkCac3TqKSA9Xpd36tJAWIAAAA11ZYWAMFwgIAAc19W2U8LsB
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

    "message": "documentNumber maximum length exceeded.\n"

}
```

---

## 38. Comptroller's Copy Certificate API

**Location in the collection:** v2 › co › comptroller › certificate › Comptroller's Certificate API Copy

**What it does (summary):**

The Comptroller's Certificate API allows you to verify a certificate of good conduct issued by the Comptroller's Office of Colombia. Simply provide the document type and number, and the API will return the lookup date and a base64-encoded PDF of the certificate.

The API response is certified by Verifik.co to ensure the authenticity of the data. Use this API to quickly and easily confirm the good conduct of a Colombian company or individual.

**Query type:** `GET`

**Example full address** (with example values):

```
https://api.verifik.co/v2/co/contraloria/certificado?documentType=CC&documentNumber=1121329661
```

**Parameters in the address (after the `?`):**

| Name | Example value | Notes |
| --- | --- | --- |
| documentType | CC | (Required) Document type. Valid parameters: CC, CE, PA, PEP.  |
| documentNumber | 1121329661 | (Required) Document number of the person to be consulted, without spaces or periods. |

**Common headers:**

| Name | Example value |
| --- | --- |
| Accept | application/json |

**Example with the `curl` tool (for those who request it from your technical team):**

```bash
curl -X GET "https://api.verifik.co/v2/co/contraloria/certificado?documentType=CC&documentNumber=1121329661" \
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

## 39. Disciplinary Records in Colombia (Procuraduria)

**Location in the collection:** v2 › co › attorney's office › background › Disciplinary Records in Colombia (Procuraduria)

**What it does (summary):**

Use the Verifik API to verify the disciplinary records of individuals in Colombia. The API returns information about the type of document used, the document number, the name of the individual, and whether they have any disciplinary records. The response also includes details about penalties, instances, offenses, and ineligibility associated with the individual's registration.

**Query type:** `GET`

**Example full address** (with example values):

```
https://api.verifik.co/v2/co/procuraduria/antecedentes?documentType=CC&documentNumber=80086615
```

**Parameters in the address (after the `?`):**

| Name | Example value | Notes |
| --- | --- | --- |
| documentType | CC | (Required) Document type. Allowed parameter: CC, PEP, CE. |
| documentNumber | 80086615 | (Required) Document number to consult, without spaces or periods. |

**Common headers:**

| Name | Example value |
| --- | --- |
| Accept | application/json |

**Example with the `curl` tool (for those who request it from your technical team):**

```bash
curl -X GET "https://api.verifik.co/v2/co/procuraduria/antecedentes?documentType=CC&documentNumber=80086615" \
  -H "Accept: application/json"
```

**Answer examples saved by Postman:**

- **HTTP 200 (OK)**

```json
{

    "data": {

        "antecedentes": [

            {

                "name": "SIRI: 200993178",

                "sanciones": [

                    {

                        "sancion": "PRISION",

                        "termino": "22 AÑOS  10 MESES  15 DÍAS",

                        "clase": "PRINCIPAL",

                        "suspendida": ""

                    },

                    {

                        "sancion": "INHABILIDAD PARA EL EJERCICIO DE DERECHOS Y FUNCIONES PUBLICAS",

                        "termino": "20 AÑOS",

                        "clase": "ACCESORIA",

                        "suspendida": ""

                    }

                ],

                "delitos": [

                    {

                        "descripcionDelDelito": "CAPTACION MASIVA Y HABITUAL DE DINEROS AGRAVADA CUANDO SI PARA DICHOS FINES EL AGENTE HACE USO DE LOS MEDIOS DE COMUNICACIÓN SOCIAL U OTROS DE DIVULGACIÓN COLECTIVA(MODIFICADO.L.1357/2009, ART. 1°). (LEY 599 DE 2000)"

                    },

                    {

                        "descripcionDelDelito": "LAVADO DE ACTIVOS (LEY 599 DE 2000)"

                    }

                ],

                "instancias": [

                    {

                        "nombre": "PRIMERA",

                        "autoridad": "JUZGADO 4 PENAL DEL CIRCUITO ESPECIALIZADO - BOGOTA",

                        "fechaProvidencia": "16/12/2009",

                        "fechaEfectoJuridicos": "11/02/2016"

                    },

                    {

                        "nombre": "SEGUNDA",

                        "autoridad": "TRIBUNAL SUPERIOR DE BOGOTA",

                        "fechaProvidencia": "30/05/2013",

                        "fechaEfectoJuridicos": "11/02/2016"

                    },

                    {

                        "nombre": "CASACIÓN",

                        "autoridad": "CORTE SUPREMA DE JUSTICIA - SALA DE CASACION PENAL",

                        "fec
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

    "message": "documentNumber maximum length exceeded.\n"

}
```

---

## 40. Public Contracts API

**Location in collection:** v2 › co › contracts › Public Contracts API

**What it does (summary):**

The Public Contracts API allows you to obtain a list of public contracts associated with a person or company based on their number and document type. By providing the required document details, you can access valuable information about contracts, such as contractor details, contract values, entities involved, contract duration, and more.

This API allows transparency and facilitates the monitoring of public contracts with the state in Colombia.

**Query type:** `GET`

**Example full address** (with example values):

```
https://api.verifik.co/v2/co/contracts?documentType=NIT&documentNumber=63535790
```

**Parameters in the address (after the `?`):**

| Name | Example value | Notes |
| --- | --- | --- |
| documentType | NIT | (Required) Document type. Allowed parameter: CC, NIT. |
| documentNumber | 63535790 | (Required) Document number to consult, without spaces or periods. |

**Common headers:**

| Name | Example value |
| --- | --- |
| Accept | application/json |

**Example with the `curl` tool (for those who request it from your technical team):**

```bash
curl -X GET "https://api.verifik.co/v2/co/contracts?documentType=NIT&documentNumber=63535790" \
  -H "Accept: application/json"
```

**Answer examples saved by Postman:**

- **HTTP 200 (OK)**

```json
{

    "data": {

        "contractor": [

            {

                "contractor": "63535790",

                "contractor_name": "SOLUCIONES BIOMEDICASDIANA ROCIO GARCIA PENARANDA"

            },

            {

                "contractor": "63535790",

                "contractor_name": "SOLUCIONES BIOMEDICAS SAS"

            },

            {

                "contractor": "63535790",

                "contractor_name": "SOLUCIONES BIOMEDICAS DEL NORTE SAS  DIANA ROCIO GARCIA PENARANDA"

            },

            {

                "contractor": "63535790",

                "contractor_name": "SOLUCIONES BIOMEDICAS DEL NORTE SAS"

            },

            {

                "contractor": "63535790",

                "contractor_name": "SOLUCIONES BIOMEDICAS"

            },

            {

                "contractor": "63535790",

                "contractor_name": "DIANA ROCIO GARCIA PENARANDA"

            }

        ],

        "contracts": [

            {

                "contractor_reference": "18485086457741909",

                "contractor_id": "63535790",

                "contractor": "SOLUCIONES BIOMEDICAS",

                "entity_id": "892399994",

                "entity": "CESAR ESE HOSPITAL ROSARIO PUMAREJO DE LOPEZ VALLEDUPAR",

                "url": "https://www.contratos.gov.co/consultas/detalleProceso.do?numConstancia=18-4-8508645",

                "value": "187739800",

                "object": "SERVICIO ESPECIALIZADO BIOMEDICO PARA MANTENIMIENTO PREVENTIVO CORRECTIVO Y VERIFICACION A LOS EQUIPOS BIOMEDICOS RED Y SISTEMAS DE GASES MEDICINALES SISTEMAS DE ESTERILIZACION Y LOS EQUIPOS MEDICOS DE APOYO HOSPITALARIO DE LA ESE HOSPITAL ROSARIO PUMAREJO DE LOPEZ",

                "process_id": "154-2018",

                "department": "CESAR",

                "contract_start_date": "2018-10-01",

                "contract_end_date": "2019-01-01"

            },

            {

                "contractor_reference": "1894485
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

    "message": "documentNumber maximum length exceeded.\n"

}
```

---

## 42. Police Corrective Measures

**Location in the collection:** v2 › co › policia › rnmc › Policiia Corrective Measures

**What it does (summary):**

The RNMC Police API allows you to verify whether a person has pending corrective measures or not. This API provides information on the person's name, document type, document number, verification date, and details of any pending corrective action. The response also includes a signature certifying the authenticity of the information provided by Verifik.co. With this API, you can ensure that people comply with corrective actions and make informed decisions based on their compliance status.

**Query type:** `GET`

**Example full address** (with example values):

```
https://api.verifik.co/v2/co/policia/rnmc?documentType=CC&date=09/11/2006&documentNumber=1032423961
```

**Parameters in the address (after the `?`):**

| Name | Example value | Notes |
| --- | --- | --- |
| documentType | CC | (Required) Document type. Valid parameters: CC, , CE. |
| date | 09/11/2006 | Format DD/MM/YYYY (day/month/year). |
| documentNumber | 1032423961 |  |

**Common headers:**

| Name | Example value |
| --- | --- |
| Accept | application/json |

**Example with the `curl` tool (for those who request it from your technical team):**

```bash
curl -X GET "https://api.verifik.co/v2/co/policia/rnmc?documentType=CC&date=09/11/2006&documentNumber=1032423961" \
  -H "Accept: application/json"
```

**Answer examples saved by Postman:**

- **HTTP 200 (OK)**

```json
{

    "data": {

        "arrayName": [

            "MEJIA",

            "GOMEZ",

            "ALVARO",

            "ENRIQUE"

        ],

        "correctiveMeasures": [

            {

                "attribution": "COMANDANTE DE ESTACIÓN, SUBESTACIÓN, CAI, PERSONAL UNIFORMADO PONAL",

                "address": "Cra 14 Calle 42 Norte Sobre La \"Y\"",

                "status": "EN PROCESO",

                "measure": "Participación en programa comunitario o actividad pedagógica de convivencia",

                "referredTo": "CAI EL PORTICO"

            },

            {

                "attribution": "INSPECTOR DE POLICÍA",

                "address": "BARRIO CAÑAS GORDAS MZ 11 CASA 9",

                "status": "EN PROCESO",

                "measure": "Multa General Tipo 2",

                "referredTo": "INSP. DE POLICIA N 3"

            },

            {

                "attribution": "COMANDANTE DE ESTACIÓN, SUBESTACIÓN, CAI, PERSONAL UNIFORMADO PONAL",

                "address": "Cra 14 Calle 42 Norte Sobre La \"Y\"",

                "status": "CERRADO",

                "measure": "Destrucción de bien",

                "referredTo": "CAI EL PORTICO"

            }

        ],

        "date": "09/11/2006",

        "documentNumber": "1032423961",

        "documentType": "CC",

        "firstName": "MEJIA GOMEZ",

        "fullName": "MEJIA GOMEZ ALVARO ENRIQUE",

        "lastName": "ALVARO ENRIQUE",

        "records": [

            {

                "date": "03/11/2018 08:20:00 p. m.",

                "department": "QUINDIO",

                "expediente": "63-001-6-2018-7926",

                "format": "6300112762",

                "identification": "1032423961",

                "municipality": "ARMENIA (CT)",

                "offender": "MEJIA GOMEZ ALVARO ENRIQUE"

            }

        ]

    },

    "signature": {

        "dateTime": "April 9, 2026 3:23 PM",

        "message": "Certified by Verifik.co"

    },

    "id":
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

    "message": "documentNumber maximum length exceeded.\n"

}
```

---

## 43. SIMIT General Query API

**Location in collection:** v2 › co › simit › query › SIMIT General Query API

**What it does (summary):**

This API allows users to obtain information about fines and traffic summonses associated with a specific vehicle license plate number in Colombia. The response provides detailed information about each summons, including the type of violation, the amount of the fine, and the current status of the summons.

**Query type:** `GET`

**Example full address** (with example values):

```
https://api.verifik.co/v2/co/simit/consultar?documentType=CC&documentNumber=6325871
```

**Parameters in the address (after the `?`):**

| Name | Example value | Notes |
| --- | --- | --- |
| documentType | CC | (Required) Document type. Valid parameters: CC, PA, CE, , RC, NIT. |
| documentNumber | 6325871 | 6325871 |

**Common headers:**

| Name | Example value |
| --- | --- |
| Accept | application/json |

**Example with the `curl` tool (for those who request it from your technical team):**

```bash
curl -X GET "https://api.verifik.co/v2/co/simit/consultar?documentType=CC&documentNumber=6325871" \
  -H "Accept: application/json"
```

**Answer examples saved by Postman:**

- **HTTP 200 (OK)**

```json
{

    "data": {

        "acuerdosPago": [],

        "cancelada": false,

        "cantAcuerdosPagar": "0",

        "cantMultasPagar": "0",

        "comparendos": [],

        "cursos": [

            {

                "centroInstruccion": "CIA FORMAVIAL S.A.S",

                "certificado": "13359",

                "ciudadRealizacion": "Guacari",

                "estado": "Aplicado",

                "fechaCurso": "24/07/2023 00:00:00",

                "fechaReporte": "24/07/2023",

                "idTipoDocumento": "1",

                "numeroCurso": "13359",

                "numeroDoc": "6325871",

                "numeroMulta": "99999999000005653543",

                "secretaria": "76318000"

            }

        ],

        "documentNumber": "6325871",

        "documentType": "CC",

        "fechaDesdeCancelSuspen": null,

        "fechaHastaSuspencion": null,

        "mensajeValidacionPagoPlaca": null,

        "multas": [

            {

                "cisa": "N",

                "comparendo": false,

                "comparendoElectronico": false,

                "comparendosElectronicos": "N",

                "consecutivoComparendo": null,

                "contieneInfraccionesEmbriaguez": false,

                "contieneInfraccionesHG": false,

                "departamento": "Valle del Cauca",

                "estadoCartera": "Pendiente de pago",

                "estadoComparendo": null,

                "estadoPago": null,

                "fechaCoactivo": null,

                "fechaComparendo": "04/06/2024 00:00:00",

                "fechaHasta": "01/01/1900 00:00:00",

                "fechaNotificacion": null,

                "fechaResolucion": "27/11/2024 00:00:00",

                "idDepartamento": "140",

                "idEstadoCartera": "1",

                "idEstadoComparendo": "0",

                "idOrganismoTransito": "917",

                "idResolucion": "125584072",

                "idTipoResolucion": "1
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

    "message": "documentNumber maximum length exceeded.\n"

}
```

---

## 44. SIMIT board

**Location in collection:** v2 › co › simit › consult › SIMIT plate

**What it does (summary):**

This API allows users to obtain information about fines and traffic summonses associated with a specific vehicle license plate number in Colombia. The response provides detailed information about each summons, including the type of violation, the amount of the fine, and the current status of the summons.

**Query type:** `GET`

**Example full address** (with example values):

```
https://api.verifik.co/v2/co/simit/consultar/placa?plate=YTW20G
```

**Parameters in the address (after the `?`):**

| Name | Example value | Notes |
| --- | --- | --- |
| plates | YTW20G | (Required) Plate |

**Common headers:**

| Name | Example value |
| --- | --- |
| Accept | application/json |

**Example with the `curl` tool (for those who request it from your technical team):**

```bash
curl -X GET "https://api.verifik.co/v2/co/simit/consultar/placa?plate=YTW20G" \
  -H "Accept: application/json"
```

**Answer examples saved by Postman:**

- **HTTP 200 (OK)**

```json
{

    "data": {

        "acuerdosPago": [],

        "cancelada": false,

        "cantAcuerdosPagar": "0",

        "cantMultasPagar": "0",

        "comparendos": [],

        "cursos": [],

        "fechaDesdeCancelSuspen": null,

        "fechaHastaSuspencion": null,

        "mensajeValidacionPagoPlaca": "¿Está seguro que desea pagar?",

        "multas": [

            {

                "cisa": "N",

                "comparendo": false,

                "comparendoElectronico": false,

                "comparendosElectronicos": "N",

                "consecutivoComparendo": null,

                "contieneInfraccionesEmbriaguez": false,

                "contieneInfraccionesHG": false,

                "departamento": "Valle del Cauca",

                "estadoCartera": "Pendiente de pago",

                "estadoComparendo": null,

                "estadoPago": null,

                "fechaCoactivo": null,

                "fechaComparendo": "04/06/2024 00:00:00",

                "fechaHasta": "01/01/1900 00:00:00",

                "fechaNotificacion": null,

                "fechaResolucion": "27/11/2024 00:00:00",

                "idDepartamento": "140",

                "idEstadoCartera": "1",

                "idEstadoComparendo": "0",

                "idOrganismoTransito": "917",

                "idResolucion": "125584072",

                "idTipoResolucion": "1",

                "impreso": false,

                "infracciones": [

                    {

                        "codigoInfraccion": "C24",

                        "descripcionInfraccion": "Conducir motocicleta sin observar las normas establecidas en el presente código.",

                        "valorInfraccion": "572520"

                    }

                ],

                "infractor": {

                    "apellido": "CAI**** VE*** ",

                    "idTipoDocumento": "1",

                    "nombre": "JU** CAR*** ",

                    "numeroDocumento": "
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

## 45. SIMIT Comparisons API

**Location in the collection:** v2 › co › simit › comparendos › SIMIT Comparendos API

**What it does (summary):**

With this API, you can obtain information about traffic summonses, including the status, date, license plate, location, and type of violation committed. This data can be useful for creating traffic analysis reports, identifying patterns of traffic violations, and monitoring drivers' compliance with traffic laws in Colombia.

**Query type:** `GET`

**Example full address** (with example values):

```
https://api.verifik.co/v2/co/simit/comparendos?documentType=CC&documentNumber=123456789
```

**Parameters in the address (after the `?`):**

| Name | Example value | Notes |
| --- | --- | --- |
| documentType | CC | (Required) Document type. Valid parameters: CC, PA, CE, , RC,NIT. |
| documentNumber | 123456789 | (Required) Document number to consult, without spaces or periods. |

**Common headers:**

| Name | Example value |
| --- | --- |
| Accept | application/json |

**Example with the `curl` tool (for those who request it from your technical team):**

```bash
curl -X GET "https://api.verifik.co/v2/co/simit/comparendos?documentType=CC&documentNumber=123456789" \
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

        "documentNumber": "123456789",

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

## 46. SIMIT Suspensions API

**Location in the collection:** v2 › co › simit › suspensions › SIMIT Suspensions API

**What it does (summary):**

The SIMIT Suspensions API allows users to obtain information about suspended driver's licenses in Colombia. This API returns the suspension status of a driver's license, along with the suspension date and the number of the resolution that issued the suspension.

**Query type:** `GET`

**Example full address** (with example values):

```
https://api.verifik.co/v2/co/simit/suspensiones?documentType=CC&documentNumber=123456789
```

**Parameters in the address (after the `?`):**

| Name | Example value | Notes |
| --- | --- | --- |
| documentType | CC | (Required) Document type. Valid parameters: CC, PA, CE, , RC, NIT. |
| documentNumber | 123456789 | (Required) Document number to consult, without spaces or periods. |

**Common headers:**

| Name | Example value |
| --- | --- |
| Accept | application/json |

**Example with the `curl` tool (for those who request it from your technical team):**

```bash
curl -X GET "https://api.verifik.co/v2/co/simit/suspensiones?documentType=CC&documentNumber=123456789" \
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

        "documentNumber": "123456789",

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

## 47. SIMIT Agreements API

**Location in collection:** v2 › co › simit › agreements › SIMIT Agreements API

**What it does (summary):**

The SIMIT Agreements API provides a simple way to obtain payment agreements for traffic violations in Colombia's SIMIT system. The API returns a response in JSON format with the details of the agreement, including the name of the offender, the resolution number, the issuing secretariat, and the total amount owed.

Developers can use this API to automate the process of obtaining payment agreements for traffic violations and integrate the data into their applications.

**Query type:** `GET`

**Example full address** (with example values):

```
https://api.verifik.co/v2/co/simit/acuerdos?documentType=CC&documentNumber=12345
```

**Parameters in the address (after the `?`):**

| Name | Example value | Notes |
| --- | --- | --- |
| documentType | CC | (Required) Document type. Valid parameters: CC, PA, CE, , RC, NIT. |
| documentNumber | 12345 | (Required) Document number to consult, without spaces or periods. |

**Common headers:**

| Name | Example value |
| --- | --- |
| Accept | application/json |

**Example with the `curl` tool (for those who request it from your technical team):**

```bash
curl -X GET "https://api.verifik.co/v2/co/simit/acuerdos?documentType=CC&documentNumber=12345" \
  -H "Accept: application/json"
```

**Answer examples saved by Postman:**

- **HTTP 200 (OK)**

```json
{

    "data": {

        "acuerdosPagos": [

            {

                "estadosResoluciones": "2",

                "fechaComparendo": "1900/01/01",

                "fechaResolucion": "2018 00:00:00/02/16",

                "noComparendo": "NO REPORTADO",

                "permitePago": "S",

                "resoluciones": "324",

                "secretaria": "NO DISPONIBLE",

                "total": "837716"

            },

            {

                "estadosResoluciones": "2",

                "fechaComparendo": "1900/01/01",

                "fechaResolucion": "2018 00:00:00/07/09",

                "noComparendo": "NO REPORTADO",

                "permitePago": "S",

                "resoluciones": "09072018",

                "secretaria": "NO DISPONIBLE",

                "total": "390621"

            },

            {

                "estadosResoluciones": "2",

                "fechaComparendo": "1900/01/01",

                "fechaResolucion": "2018 00:00:00/07/09",

                "noComparendo": "NO REPORTADO",

                "permitePago": "S",

                "resoluciones": "0907182",

                "secretaria": "NO DISPONIBLE",

                "total": "380861"

            },

            {

                "estadosResoluciones": "2",

                "fechaComparendo": "1900/01/01",

                "fechaResolucion": "2018 00:00:00/07/09",

                "noComparendo": "NO REPORTADO",

                "permitePago": "S",

                "resoluciones": "0907181",

                "secretaria": "NO DISPONIBLE",

                "total": "527616"

            },

            {

                "estadosResoluciones": "2",

                "fechaComparendo": "1900/01/01",

                "fechaResolucion": "2018 00:00:00/07/09",

                "noComparendo": "NO REPORTADO",

                "permitePago": "S",

                "resoluciones": "090718",

                "secretaria": "NO DISPONIBLE",

                "to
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

    "message": "documentNumber maximum length exceeded.\n"

}
```

---

## 48. SIMIT Resolution API

**Location in collection:** v2 › co › simit › resolutions › SIMIT Resolutions API

**What it does (summary):**

The SIMIT Resolutions API provides access to information about traffic violation resolutions for a specific person or company. This API returns data such as the offender's name, resolution status, resolution date, and amount owed. The API is powered by Verifik.co and is updated regularly to ensure data accuracy.

Developers can use this API to build applications that help people keep track of their traffic violations and tickets.

**Query type:** `GET`

**Example full address** (with example values):

```
https://api.verifik.co/v2/co/simit/resoluciones?documentType=CC&documentNumber=123456789
```

**Parameters in the address (after the `?`):**

| Name | Example value | Notes |
| --- | --- | --- |
| documentType | CC | (Required) Document type. Valid parameters: CC, PA, CE, , RC, NIT. |
| documentNumber | 123456789 | (Required) Document number to consult, without spaces or periods. |

**Common headers:**

| Name | Example value |
| --- | --- |
| Accept | application/json |

**Example with the `curl` tool (for those who request it from your technical team):**

```bash
curl -X GET "https://api.verifik.co/v2/co/simit/resoluciones?documentType=CC&documentNumber=123456789" \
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

        "documentNumber": "123456789",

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

## 49. Driver's License Verification API in Colombia

**Location in collection:** v2 › co › runt › driver › Driver's License Verification API in Colombia

**What it does (summary):**

The Driver's License Verification API provides information about driver's license holders in Colombia. Using this API, you can obtain information such as document type and number, full name, expiration date, status, and license category. You can also check if the license is active, suspended or cancelled, along with getting details about road taxes and other related information.

This API is useful for organizations that need to verify driver's license information for various purposes, including insurance, employment, and other regulatory requirements.

**Query type:** `GET`

**Example full address** (with example values):

```
https://api.verifik.co/v2/co/runt/conductor?documentType=CC&documentNumber=53911355
```

**Parameters in the address (after the `?`):**

| Name | Example value | Notes |
| --- | --- | --- |
| documentType | CC |  |
| documentNumber | 53911355 | (Required) Driver's document number, without spaces or periods. |

**Common headers:**

| Name | Example value |
| --- | --- |
| Accept | application/json |

**Example with the `curl` tool (for those who request it from your technical team):**

```bash
curl -X GET "https://api.verifik.co/v2/co/runt/conductor?documentType=CC&documentNumber=53911355" \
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

        "documentNumber": "53911355",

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

## 50. Vehicle Information Service in Colombia

**Location in the collection:** v2 › co › runt › vehicle › Vehicle Information Service in Colombia

**What it does (summary):**

The Colombia Vehicle Information Service API provides access to real-time information about a vehicle registered in Colombia. It offers details such as the name and identification of the owner, color of the vehicle, make and model, registration status and expiration dates of the SOAT (mandatory traffic accident insurance) and the technical-mechanical inspection.

This API is ideal for automotive companies, insurance companies, and government agencies that want to verify vehicle information and regulatory compliance.

**Query type:** `GET`

**Example full address** (with example values):

```
https://api.verifik.co/v2/co/runt/vehiculo?documentType=CC&documentNumber=1102378802&plate=OSG43H
```

**Parameters in the address (after the `?`):**

| Name | Example value | Notes |
| --- | --- | --- |
| documentType | CC | (Required) Document Type. Allowed values ​​are: CC, , CE, PA, RC, NIT. |
| documentNumber | 1102378802 |  |
| plates | OSG43H |  |

**Common headers:**

| Name | Example value |
| --- | --- |
| Accept | application/json |

**Example with the `curl` tool (for those who request it from your technical team):**

```bash
curl -X GET "https://api.verifik.co/v2/co/runt/vehiculo?documentType=CC&documentNumber=1102378802&plate=OSG43H" \
  -H "Accept: application/json"
```

**Answer examples saved by Postman:**

- **HTTP 200 (OK)**

```json
{

    "data": {

        "plate": "OSG43H",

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

## 51. Vehicle Information by License Plate and Document Number

**Location in collection:** v2 › co › runt › vehicle-by-plate › Vehicle Information by Plate and Document Number

**What it does (summary):**

The Vehicle Information API allows you to obtain detailed information about a vehicle in Colombia by providing its license plate number and its owner's document number. With this API, you can access information such as the make, model, color and technical data of the vehicle. Additionally, you can obtain data on the vehicle's insurance history, including SOAT and liability policies, as well as technical inspections and warranties.

This API provides a valuable resource for businesses and individuals looking to access accurate and up-to-date information about vehicles in Colombia.

**Query type:** `GET`

**Example full address** (with example values):

```
https://api.verifik.co/v2/co/runt/vehicle-by-plate?documentType=CC&documentNumber=1018462413&plate=CCL040
```

**Parameters in the address (after the `?`):**

| Name | Example value | Notes |
| --- | --- | --- |
| documentType | CC |  |
| documentNumber | 1018462413 |  |
| plates | CCL040 |  |

**Common headers:**

| Name | Example value |
| --- | --- |
| Accept | application/json |

**Example with the `curl` tool (for those who request it from your technical team):**

```bash
curl -X GET "https://api.verifik.co/v2/co/runt/vehicle-by-plate?documentType=CC&documentNumber=1018462413&plate=CCL040" \
  -H "Accept: application/json"
```

**Answer examples saved by Postman:**

- **HTTP 200 (OK)**

```json
{

    "data": {

        "plate": "CCL040",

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

## 52. Simplified Vehicle Information by License Plate and Document Number

**Location in the collection:** v2 › co › runt › vehicle-by-plate-simplified › Simplified Vehicle Information by Plate and Document Number

**What it does (summary):**

The Vehicle Information API allows you to obtain detailed information about a vehicle in Colombia by providing its license plate number and its owner's document number. With this API, you can access information such as the make, model, color and technical data of the vehicle. Additionally, you can obtain data on the vehicle's insurance history, including SOAT and liability policies, as well as technical inspections and warranties.

This API provides a valuable resource for businesses and individuals looking to access accurate and up-to-date information about vehicles in Colombia.

**Query type:** `GET`

**Example full address** (with example values):

```
https://api.verifik.co/v2/co/runt/vehicle-by-plate-simplified?documentType=NIT&documentNumber=890903938&plate=NFQ486
```

**Parameters in the address (after the `?`):**

| Name | Example value | Notes |
| --- | --- | --- |
| documentType | NIT | (Required) Document Type. Allowed values ​​are: CC, CE, PA, RC, NIT. |
| documentNumber | 890903938 | (Required) Vehicle owner's document number, without spaces or periods |
| plates | NFQ486 | (Required) Vehicle license plate to consult. |

**Common headers:**

| Name | Example value |
| --- | --- |
| Accept | application/json |

**Example with the `curl` tool (for those who request it from your technical team):**

```bash
curl -X GET "https://api.verifik.co/v2/co/runt/vehicle-by-plate-simplified?documentType=NIT&documentNumber=890903938&plate=NFQ486" \
  -H "Accept: application/json"
```

**Answer examples saved by Postman:**

- **HTTP 200 (OK)**

```json
{

    "data": {

        "plate": "NFQ486",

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

## 53. Vehicle Information by VIN Number

**Location in collection:** v2 › co › runt › vehicle-by-vin › Vehicle Information by VIN Number

**What it does (summary):**

Verifik's Vehicle Information API allows you to obtain details about a vehicle registered in Colombia using its VIN (Vehicle Identification Number). This API provides information such as vehicle status, type of service, vehicle class, make, model, color and technical specifications such as weight and number of seats. Additionally, this API provides information about insurance policies and vehicle inspection records.

To use this API, simply provide the vehicle's VIN as a parameter and the API will return a JSON response with the vehicle details.

**Query type:** `GET`

**Example full address** (with example values):

```
https://api.verifik.co/v2/co/runt/vehicle-by-vin?vin=VR3KBDGH5TS001559
```

**Parameters in the address (after the `?`):**

| Name | Example value | Notes |
| --- | --- | --- |
| vin | VR3KBDGH5TS001559 | (Required) Unique VIN of the vehicle to consult. |

**Common headers:**

| Name | Example value |
| --- | --- |
| Accept | application/json |

**Example with the `curl` tool (for those who request it from your technical team):**

```bash
curl -X GET "https://api.verifik.co/v2/co/runt/vehicle-by-vin?vin=VR3KBDGH5TS001559" \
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

## 54. Vehicle by License Plate

**Location in the collection:** v2 › co › runt › full vehicle by plate › Vehicle by Plate

**What it does (summary):**

The Vehicle Information API allows you to obtain detailed information about a vehicle in Colombia by providing its license plate number and its owner's document number. With this API, you can access information such as the make, model, color and technical data of the vehicle. Additionally, you can obtain data on the vehicle's insurance history, including SOAT and liability policies, as well as technical inspections and warranties.

This API provides a valuable resource for businesses and individuals looking to access accurate and up-to-date information about vehicles in Colombia.

**Query type:** `GET`

**Example full address** (with example values):

```
https://api.verifik.co/v2/co/runt/vehiculo-completo?plate=NQW621
```

**Parameters in the address (after the `?`):**

| Name | Example value | Notes |
| --- | --- | --- |
| plates | NQW621 |  |

**Common headers:**

| Name | Example value |
| --- | --- |
| Accept | application/json |

**Example with the `curl` tool (for those who request it from your technical team):**

```bash
curl -X GET "https://api.verifik.co/v2/co/runt/vehiculo-completo?plate=NQW621" \
  -H "Accept: application/json"
```

**Answer examples saved by Postman:**

- **HTTP 200 (OK)**

```json
{

    "data": {

        "plate": "NQW621",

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

## 55. Vehicle by public license plate

**Location in the collection:** v2 › co › runt › Vehicle by Public License Plate

**What it does (summary):**

The Vehicle Information API allows you to obtain detailed information about a vehicle in Colombia by providing its license plate number and its owner's document number. With this API, you can access information such as the make, model, color and technical data of the vehicle. Additionally, you can obtain data on the vehicle's insurance history, including SOAT and liability policies, as well as technical inspections and warranties.

This API provides a valuable resource for businesses and individuals looking to access accurate and up-to-date information about vehicles in Colombia.

**Query type:** `GET`

**Example full address** (with example values):

```
https://api.verifik.co/v2/co/public/vehicle?plate=CRL299
```

**Parameters in the address (after the `?`):**

| Name | Example value | Notes |
| --- | --- | --- |
| plates | CRL299 |  |

**Common headers:**

| Name | Example value |
| --- | --- |
| Accept | application/json |

**Example with the `curl` tool (for those who request it from your technical team):**

```bash
curl -X GET "https://api.verifik.co/v2/co/public/vehicle?plate=CRL299" \
  -H "Accept: application/json"
```

**Answer examples saved by Postman:**

- **HTTP 200 (OK)**

```json
{

    "data": {

        "plate": "CRL299",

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

## 56. Consult SISCONMP Training in Colombia

**Location in the collection:** v2 › co › sisconmp › trainings › Consult SISCONMP Training in Colombia

**What it does (summary):**

This API allows you to consult the training registered in the SISCONMP (Personnel Control and Monitoring System) in Colombia. Simply provide the participant's document number and type to obtain detailed information about the training completed. The response will include data such as the document number, type of document, first and last names of the participant, name of the educational institution, name of the training, issuance and expiration dates, license status, among other relevant details.

Use this API to obtain updated and verified information about the training carried out in Colombia through SISCONMP.

**Query type:** `GET`

**Example full address** (with example values):

```
https://api.verifik.co/v2/co/sisconmp/trainings?documentType=CC&documentNumber=3599676
```

**Parameters in the address (after the `?`):**

| Name | Example value | Notes |
| --- | --- | --- |
| documentType | CC | (Required) Document type: Allowed values ​​are: CC, , CE, PA, RC. |
| documentNumber | 3599676 | 79324123 |

**Common headers:**

| Name | Example value |
| --- | --- |
| Accept | application/json |

**Example with the `curl` tool (for those who request it from your technical team):**

```bash
curl -X GET "https://api.verifik.co/v2/co/sisconmp/trainings?documentType=CC&documentNumber=3599676" \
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

        "documentNumber": "3599676",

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

## 57. Registration Certificate

**Location in the collection:** v2 › co › registration › certificate › Certificate of Registration

**What it does (summary):**

The Certificate of Registration API provides a programmatic way to verify the validity of a Colombian ID document and obtain the certificate status. This API uses the document number and date to query the National Registry of Civil Status database and returns a response in JSON format with the status of the certificate, any possible notifications or exceptions, and the base64-encoded PDF file of the certificate.

This API can be used by institutions, companies or people in Colombia that need to verify the authenticity of a Colombian identity document or certificate.

**Query type:** `GET`

**Example full address** (with example values):

```
https://api.verifik.co/v2/co/registraduria/certificado?documentNumber=112132966&date=16/07/2007
```

**Parameters in the address (after the `?`):**

| Name | Example value | Notes |
| --- | --- | --- |
| documentNumber | 112132966 | (Required) Document number of the person to be consulted, without spaces or periods. |
| date | 16/07/2007 | (Required) Date of issue of the ID to consult. Format DD/MM/YYYY (day/month/year). |
| date | 12/05/1977 | Format DD/MM/YYYY (day/month/year). |
| documentNumber | 77006438 |  |

**Common headers:**

| Name | Example value |
| --- | --- |
| Accept | application/json |

**Example with the `curl` tool (for those who request it from your technical team):**

```bash
curl -X GET "https://api.verifik.co/v2/co/registraduria/certificado?documentNumber=112132966&date=16/07/2007" \
  -H "Accept: application/json"
```

**Answer examples saved by Postman:**

- **HTTP 200 (OK)**

```json
{

    "data": {

        "documentNumber": "112132966",

        "date": "16/07/2007"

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

## 58. Voting Information for Colombian Citizens

**Location in the collection:** v2 › co › registration › voting › Voting Information for Colombian Citizens

**What it does (summary):**

This API allows you to obtain voting information for Colombian citizens from the National Registry of Civil Status. By providing the citizen's document number, you can access details such as address, department, municipality, polling station and voting station.

Use this API to seamlessly integrate election information into your applications or services.

**Query type:** `GET`

**Example full address** (with example values):

```
https://api.verifik.co/v2/co/registraduria/votacion?documentNumber=1010103248
```

**Parameters in the address (after the `?`):**

| Name | Example value | Notes |
| --- | --- | --- |
| documentNumber | 1010103248 | (Required) Document number of the person to be consulted, without spaces or periods. |

**Common headers:**

| Name | Example value |
| --- | --- |
| Accept | application/json |

**Example with the `curl` tool (for those who request it from your technical team):**

```bash
curl -X GET "https://api.verifik.co/v2/co/registraduria/votacion?documentNumber=1010103248" \
  -H "Accept: application/json"
```

**Answer examples saved by Postman:**

- **HTTP 200 (OK)**

```json
{
    "data": {
        "documentNumber": "1121329661",
        "NUIP": "1121329661",
        "department": "LA GUAJIRA",
        "municipality": "VILLANUEVA",
        "votingStation": "COLEGIO SILVESTRE DANGOND DAZA",
        "address": "CRA 10  #  23 - 120",
        "pollingTable": "3"
    },
    "signature": {
        "dateTime": "March 7, 2026 10:05 PM",
        "message": "Certified by Verifik.co"
    },
    "id": "0NFN3"
}
```

---

## 59. public voting registration

**Location in the collection:** v2 › co › registration › voting › public voting registration

**Query type:** `GET`

**Example full address** (with example values):

```
https://api.verifik.co/v2/co/public/registraduria/votacion?documentNumber=1058843805
```

**Parameters in the address (after the `?`):**

| Name | Example value | Notes |
| --- | --- | --- |
| documentNumber | 1058843805 |  |

**Example with the `curl` tool (for those who request it from your technical team):**

```bash
curl -X GET "https://api.verifik.co/v2/co/public/registraduria/votacion?documentNumber=1058843805"
```

**Answer examples saved by Postman:**

- **HTTP 200 (OK)**

```json
{

    "data": {

        "documentNumber": "1058843805"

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

## 60. RUES V2 API

**Location in collection:** v2 › co › rues › RUES V2 API

**What it does (summary):**

The RUES API provides a way to search for information about companies registered with the Colombian Chamber of Commerce. When submitting a request with the company's NIT (Tax Identification Number), the API will return information such as the company name, address, telephone number, state, city, main activity and license category.

**Query type:** `GET`

**Example full address** (with example values):

```
https://api.verifik.co/v2/co/rues?documentType=NIT&documentNumber=900265177
```

**Parameters in the address (after the `?`):**

| Name | Example value | Notes |
| --- | --- | --- |
| documentType | NIT |  |
| documentNumber | 900265177 | 890700148 |

**Common headers:**

| Name | Example value |
| --- | --- |
| Accept | application/json |

**Example with the `curl` tool (for those who request it from your technical team):**

```bash
curl -X GET "https://api.verifik.co/v2/co/rues?documentType=NIT&documentNumber=900265177" \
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

        "documentNumber": "900265177",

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

## 61. Full RUES API V2

**Location in collection:** v2 › co › rues › RUES API Complete V2

**What it does (summary):**

The RUES API provides a way to search for information about companies registered with the Colombian Chamber of Commerce. When submitting a request with the company's NIT (Tax Identification Number), the API will return information such as the company name, address, telephone number, state, city, main activity and license category.

**Query type:** `GET`

**Example full address** (with example values):

```
https://api.verifik.co/v2/co/rues/complete?documentType=NIT&documentNumber=1121329661
```

**Parameters in the address (after the `?`):**

| Name | Example value | Notes |
| --- | --- | --- |
| documentType | NIT |  |
| documentNumber | 1121329661 |  |

**Common headers:**

| Name | Example value |
| --- | --- |
| Accept | application/json |

**Example with the `curl` tool (for those who request it from your technical team):**

```bash
curl -X GET "https://api.verifik.co/v2/co/rues/complete?documentType=NIT&documentNumber=1121329661" \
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

## 62. RUES V3 API

**Location in collection:** v2 › co › rues › RUES V3 API

**What it does (summary):**

The RUES API provides a way to search for information about companies registered with the Colombian Chamber of Commerce. When submitting a request with the company's NIT (Tax Identification Number), the API will return information such as the company name, address, telephone number, state, city, main activity and license category.

**Query type:** `GET`

**Example full address** (with example values):

```
https://api.verifik.co/v3/co/rues?documentType=NIT&documentNumber=900265177&category=RNT
```

**Parameters in the address (after the `?`):**

| Name | Example value | Notes |
| --- | --- | --- |
| documentType | NIT |  |
| documentNumber | 900265177 |  |
| category | RNT |  |

**Common headers:**

| Name | Example value |
| --- | --- |
| Accept | application/json |

**Example with the `curl` tool (for those who request it from your technical team):**

```bash
curl -X GET "https://api.verifik.co/v3/co/rues?documentType=NIT&documentNumber=900265177&category=RNT" \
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

        "documentNumber": "900265177",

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

## 63. Full RUES API V3

**Location in collection:** v2 › co › rues › RUES API Full V3

**What it does (summary):**

The RUES API provides a way to search for information about companies registered with the Colombian Chamber of Commerce. When submitting a request with the company's NIT (Tax Identification Number), the API will return information such as the company name, address, telephone number, state, city, main activity and license category.

**Query type:** `GET`

**Example full address** (with example values):

```
https://api.verifik.co/v3/co/rues-complete?documentType=NIT&documentNumber=900265177&category=RM
```

**Parameters in the address (after the `?`):**

| Name | Example value | Notes |
| --- | --- | --- |
| documentType | NIT |  |
| documentNumber | 900265177 |  |
| category | RM |  |

**Common headers:**

| Name | Example value |
| --- | --- |
| Accept | application/json |

**Example with the `curl` tool (for those who request it from your technical team):**

```bash
curl -X GET "https://api.verifik.co/v3/co/rues-complete?documentType=NIT&documentNumber=900265177&category=RM" \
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

        "documentNumber": "900265177",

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

## 64. Verify Legal Biller in the DIAN for Colombian Companies

**Location in the collection:** v2 › co › company › dian › invoicer › Verify Legal Invoice in the DIAN for Colombian Companies

**What it does (summary):**

This API allows you to verify if a company is registered with the DIAN (National Tax and Customs Directorate) as a legal invoicer. A successful response indicates that the company is registered as such.

**Query type:** `GET`

**Example full address** (with example values):

```
https://api.verifik.co/v2/co/company/dian/invoicer?documentType=NIT&documentNumber=901708460
```

**Parameters in the address (after the `?`):**

| Name | Example value | Notes |
| --- | --- | --- |
| documentType | NIT | (Required) Valid parameter: NIT |
| documentNumber | 901708460 | (Required) NIT of the company, without spaces, points and without verification number. |

**Common headers:**

| Name | Example value |
| --- | --- |
| Accept | application/json |

**Example with the `curl` tool (for those who request it from your technical team):**

```bash
curl -X GET "https://api.verifik.co/v2/co/company/dian/invoicer?documentType=NIT&documentNumber=901708460" \
  -H "Accept: application/json"
```

**Answer examples saved by Postman:**

- **HTTP 200 (OK)**

```json
{

    "data": {

        "documentType": "NIT",

        "documentNumber": "901708460",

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

## 65. Verification of Colombian Companies in the DIAN

**Location in the collection:** v2 › co › company › dian › Verification of Colombian Companies in the DIAN

**What it does (summary):**

The Colombia DIAN Company Verification API allows you to verify the registration status and information of Colombian companies registered with the DIAN (National Tax and Customs Directorate). Simply provide the NIT (Tax Identification Number) and the type of document, and the API will return the registration date, status and name or company name of the company.

**Query type:** `GET`

**Example full address** (with example values):

```
https://api.verifik.co/v2/co/company/dian?documentType=NIT&documentNumber=80086615
```

**Parameters in the address (after the `?`):**

| Name | Example value | Notes |
| --- | --- | --- |
| documentType | NIT | (Required) Valid parameter: NIT |
| documentNumber | 80086615 | (Required) NIT of the company, without spaces, points and without verification number. |

**Common headers:**

| Name | Example value |
| --- | --- |
| Accept | application/json |

**Example with the `curl` tool (for those who request it from your technical team):**

```bash
curl -X GET "https://api.verifik.co/v2/co/company/dian?documentType=NIT&documentNumber=80086615" \
  -H "Accept: application/json"
```

**Answer examples saved by Postman:**

- **HTTP 200 (OK)**

```json
{

    "data": {

        "documentType": "NIT",

        "documentNumber": "80086615",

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

## 66. Verification of the Military Status in Colombia

**Location in the collection:** v2 › co › military-situation › Verification of Military Status in Colombia

**What it does (summary):**

The Colombia Military Status Verification API allows developers to integrate military status verification into their applications. With this API, users can provide a Colombian national identification number and its type, and receive a response indicating the person's current military status, including their rank and military district office.

This API can be useful for government agencies, employers or any organization that needs to verify the military status of a person in Colombia.

**Query type:** `GET`

**Example full address** (with example values):

```
https://api.verifik.co/v2/co/situacion-militar?documentType=CC&documentNumber=1121329661
```

**Parameters in the address (after the `?`):**

| Name | Example value | Notes |
| --- | --- | --- |
| documentType | CC | (Required) Document type. Allowed parameter: CC, . |
| documentNumber | 1121329661 | (Required) Document number to consult, without spaces or periods. |

**Common headers:**

| Name | Example value |
| --- | --- |
| Accept | application/json |

**Example with the `curl` tool (for those who request it from your technical team):**

```bash
curl -X GET "https://api.verifik.co/v2/co/situacion-militar?documentType=CC&documentNumber=1121329661" \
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

## 67. Colombian Affiliations

**Location in collection:** v2 › co › affiliations › Colombian Affiliations

**What it does (summary):**

The Verify Colombian Affiliations API provided by Verifik.co allows users to obtain information related to a person's affiliations to various entities in Colombia.

This API receives parameters such as document type, document number and date, and returns a response in JSON format containing data about the person's personal information, their affiliations to EPS (health care provider), ARL (occupational risk insurance), AP (pension fund), compensation fund and severance pay (unemployment fund).

This API is especially useful for companies and organizations that need to verify a person's affiliations in Colombia for various purposes, such as employment or benefit eligibility.

**Query type:** `GET`

**Example full address** (with example values):

```
https://api.verifik.co/v2/co/afiliaciones?documentType=CC&documentNumber=1121329662&date=16/07/2007
```

**Parameters in the address (after the `?`):**

| Name | Example value | Notes |
| --- | --- | --- |
| documentType | CC | (Required) Document type. Valid parameters: CC, PA, CE, PEP, . |
| documentNumber | 1121329662 | (Required) Document number of the person to be consulted, without spaces or periods. |
| date | 16/07/2007 | (Required) Date of issue of the document. Format DD/MM/YYYY (day/month/year). |

**Common headers:**

| Name | Example value |
| --- | --- |
| Accept | application/json |

**Example with the `curl` tool (for those who request it from your technical team):**

```bash
curl -X GET "https://api.verifik.co/v2/co/afiliaciones?documentType=CC&documentNumber=1121329662&date=16/07/2007" \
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

        "documentNumber": "1121329662",

        "documentType": "CC",

        "firstName": "NOMBRE SEGUNDO",

        "fullName": "NOMBRE SEGUNDO APELLIDO",

        "lastName": "APELLIDO",

        "date": "16/07/2007"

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

## 68. Eligibility API for Work at Height

**Location in collection:** v2 › co › ministry-of-labor › certificates › Eligibility API for Work at Height

**What it does (summary):**

The Eligibility for High Altitude Jobs API allows you to check if a citizen is eligible to work in jobs that require being in high altitude areas. This API returns a list of courses the citizen has taken related to working in high altitude areas, as well as the institutions that provided those courses.

**Query type:** `GET`

**Example full address** (with example values):

```
https://api.verifik.co/v2/co/ministerio-de-trabajo/certificados?documentType=CC&documentNumber=1057582023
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
curl -X GET "https://api.verifik.co/v2/co/ministerio-de-trabajo/certificados?documentType=CC&documentNumber=1057582023" \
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

## 69. sisben

**Location in collection:** v2 › co › sisben › sisben

**What it does (summary):**

The SENA Certificates API allows developers to access certification data of people who have completed courses with the National Learning Service (SENA), a Colombian institution that offers training and technical education. By providing parameters such as the document type and the person's number, the API returns a response in JSON format that includes information about the title, type, program, certification date, and download link of each certificate obtained by the person.

This API can be used to automate certificate verification processes or to create custom certificate management applications.

**Query type:** `GET`

**Example full address** (with example values):

```
https://api.verifik.co/v2/co/sisben?documentType=CC&documentNumber=1121329661
```

**Parameters in the address (after the `?`):**

| Name | Example value | Notes |
| --- | --- | --- |
| documentType | CC | (Required) Document type. Valid parameters: CC, , CE, PA, RC, PEP.  |
| documentNumber | 1121329661 | (Required) Document number of the person to be consulted, without spaces or periods. |

**Common headers:**

| Name | Example value |
| --- | --- |
| Accept | application/json |

**Example with the `curl` tool (for those who request it from your technical team):**

```bash
curl -X GET "https://api.verifik.co/v2/co/sisben?documentType=CC&documentNumber=1121329661" \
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

## 70. inspection

**Location in collection:** v2 › co › inpec › inpec

**What it does (summary):**

The SENA Certificates API allows developers to access certification data of people who have completed courses with the National Learning Service (SENA), a Colombian institution that offers training and technical education. By providing parameters such as the document type and the person's number, the API returns a response in JSON format that includes information about the title, type, program, certification date, and download link of each certificate obtained by the person.

This API can be used to automate certificate verification processes or to create custom certificate management applications.

**Query type:** `GET`

**Example full address** (with example values):

```
https://api.verifik.co/v2/co/inpec?documentType=CC&documentNumber=80086615&firstSurname=MURCIA
```

**Parameters in the address (after the `?`):**

| Name | Example value | Notes |
| --- | --- | --- |
| documentType | CC | (Required) Document type. Valid parameters: CC, , CE, PA, RC, PEP.  |
| documentNumber | 80086615 | (Required) Document number of the person to be consulted, without spaces or periods. |
| firstSurname | MURCIA |  |

**Common headers:**

| Name | Example value |
| --- | --- |
| Accept | application/json |

**Example with the `curl` tool (for those who request it from your technical team):**

```bash
curl -X GET "https://api.verifik.co/v2/co/inpec?documentType=CC&documentNumber=80086615&firstSurname=MURCIA" \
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

        "documentNumber": "80086615",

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

## 71. SIGEP

**Location in collection:** v2 › co › SIGEP › SIGEP

**What it does (summary):**

The SENA Certificates API allows developers to access certification data of people who have completed courses with the National Learning Service (SENA), a Colombian institution that offers training and technical education. By providing parameters such as the document type and the person's number, the API returns a response in JSON format that includes information about the title, type, program, certification date, and download link of each certificate obtained by the person.

This API can be used to automate certificate verification processes or to create custom certificate management applications.

**Query type:** `GET`

**Example full address** (with example values):

```
https://api.verifik.co/v2/co/sigep/number?documentType=CC&documentNumber=7702040
```

**Parameters in the address (after the `?`):**

| Name | Example value | Notes |
| --- | --- | --- |
| documentType | CC | (Required) Document type. Valid parameters: CC, , CE, PA, RC, PEP.  |
| documentNumber | 7702040 | (Required) Document number of the person to be consulted, without spaces or periods. |

**Common headers:**

| Name | Example value |
| --- | --- |
| Accept | application/json |

**Example with the `curl` tool (for those who request it from your technical team):**

```bash
curl -X GET "https://api.verifik.co/v2/co/sigep/number?documentType=CC&documentNumber=7702040" \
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

        "documentNumber": "7702040",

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

## 72. SIGEP by name

**Location in collection:** v2 › co › SIGEP › SIGEP by name

**What it does (summary):**

The SENA Certificates API allows developers to access certification data of people who have completed courses with the National Learning Service (SENA), a Colombian institution that offers training and technical education. By providing parameters such as the document type and the person's number, the API returns a response in JSON format that includes information about the title, type, program, certification date, and download link of each certificate obtained by the person.

This API can be used to automate certificate verification processes or to create custom certificate management applications.

**Query type:** `GET`

**Example full address** (with example values):

```
https://api.verifik.co/v2/co/sigep/name?fullName=URIEL ALFREDO PRIETO ATUESTA
```

**Parameters in the address (after the `?`):**

| Name | Example value | Notes |
| --- | --- | --- |
| fullName | URIEL ALFREDO PRIETO ATUESTA | (Required) Document number of the person to be consulted, without spaces or periods. |

**Common headers:**

| Name | Example value |
| --- | --- |
| Accept | application/json |

**Example with the `curl` tool (for those who request it from your technical team):**

```bash
curl -X GET "https://api.verifik.co/v2/co/sigep/name?fullName=URIEL ALFREDO PRIETO ATUESTA" \
  -H "Accept: application/json"
```

**Answer examples saved by Postman:**

- **HTTP 200 (OK)**

```json
{

    "data": {

        "fullName": "URIEL ALFREDO PRIETO ATUESTA",

        "matchStatus": "FOUND",

        "records": []

    },

    "signature": {

        "dateTime": "April 8, 2026 11:00 PM",

        "message": "Certified by Verifik.co"

    },

    "id": "SRCH1"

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

## 73. SENA Certificates

**Location in the collection:** v2 › co › sena › certificates › SENA certificates

**What it does (summary):**

The SENA Certificates API allows developers to access certification data of people who have completed courses with the National Learning Service (SENA), a Colombian institution that offers training and technical education. By providing parameters such as the document type and the person's number, the API returns a response in JSON format that includes information about the title, type, program, certification date, and download link of each certificate obtained by the person.

This API can be used to automate certificate verification processes or to create custom certificate management applications.

**Query type:** `GET`

**Example full address** (with example values):

```
https://api.verifik.co/v2/co/sena/certificados?documentType=CC&documentNumber=1121329661
```

**Parameters in the address (after the `?`):**

| Name | Example value | Notes |
| --- | --- | --- |
| documentType | CC | (Required) Document type. Valid parameters: CC, , CE, PA, RC, PEP.  |
| documentNumber | 1121329661 | (Required) Document number of the person to be consulted, without spaces or periods. |

**Common headers:**

| Name | Example value |
| --- | --- |
| Accept | application/json |

**Example with the `curl` tool (for those who request it from your technical team):**

```bash
curl -X GET "https://api.verifik.co/v2/co/sena/certificados?documentType=CC&documentNumber=1121329661" \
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

## 74. Delinquent Debtors API

**Location in collection:** v2 › co › delinquent debtors › Delinquent Debtors API

**What it does (summary):**

The Delinquent Debtors API allows users to consult the status of their debts with the Colombian government. Users can enter their NIT (Tax Identification Number) or citizen identification number to obtain information about any outstanding debt, including the type of debt, object of the debt, year, period and date.

**Query type:** `GET`

**Example full address** (with example values):

```
https://api.verifik.co/v2/co/deudoresmorosos?documentType=NIT&documentNumber=800096561
```

**Parameters in the address (after the `?`):**

| Name | Example value | Notes |
| --- | --- | --- |
| documentType | NIT | (Required) Type of document to consult, allowed values: CC, , NIT, CE. |
| documentNumber | 800096561 | (Required) Document number of the person or company to consult, without spaces or points and in the case of a company without a verification code. |

**Common headers:**

| Name | Example value |
| --- | --- |
| Accept | application/json |

**Example with the `curl` tool (for those who request it from your technical team):**

```bash
curl -X GET "https://api.verifik.co/v2/co/deudoresmorosos?documentType=NIT&documentNumber=800096561" \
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

        "documentNumber": "800096561",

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

## 75. Politically Exposed People in Colombia

**Location in the collection:** v2 › co › politically-exposed-persons › Politically Exposed Persons in Colombia

**What it does (summary):**

The Politically Exposed Persons (PEP) Verification API in Colombia allows you to verify if a person is designated as a politically exposed person in Colombia.

PEPs are individuals who hold or have held prominent public positions or functions and may represent a higher risk of corruption or money laundering.

This API provides information such as the person's full name, document number, entity name, designated position, and disengagement and attachment dates. Please note that this service is only available for Colombian people.

**Query type:** `GET`

**Example full address** (with example values):

```
https://api.verifik.co/v2/co/politically-exposed-persons?documentType=CC&documentNumber=208079
```

**Parameters in the address (after the `?`):**

| Name | Example value | Notes |
| --- | --- | --- |
| documentType | CC |  |
| documentNumber | 208079 | (Required) Document number of the person to be consulted, without spaces or periods. |

**Common headers:**

| Name | Example value |
| --- | --- |
| Accept | application/json |

**Example with the `curl` tool (for those who request it from your technical team):**

```bash
curl -X GET "https://api.verifik.co/v2/co/politically-exposed-persons?documentType=CC&documentNumber=208079" \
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

        "documentNumber": "208079",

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

## 76. API Verifik Peak and Plate for Bogotá

**Location in the collection:** v2 › co › bogota › API Verifik Pico y Placa for Bogotá

**What it does (summary):**

The Verifik Pico y Placa API for Bogotá provides real-time information about the Pico y Placa schedule for vehicles registered in Bogotá, Colombia. Pico y Placa is a traffic restriction policy that limits the circulation of vehicles according to the last digit of the license plate. This API allows developers to query the Peak and Plate schedule for a given vehicle license plate and obtain information about exceptions or special conditions that may apply.

Please note that this service only works for vehicles registered in Bogotá and is intended for informational purposes only.

**Query type:** `GET`

**Example full address** (with example values):

```
https://api.verifik.co/v2/co/vehiculo/pico-y-placa?plate=BJO582
```

**Parameters in the address (after the `?`):**

| Name | Example value | Notes |
| --- | --- | --- |
| plates | BJO582 | (Required) Plate number to consult, without spaces or periods. |
| city ​​| BOGOTA |  |
| serviceType | INDIVIDUALS |  |

**Common headers:**

| Name | Example value |
| --- | --- |
| Accept | application/json |

**Example with the `curl` tool (for those who request it from your technical team):**

```bash
curl -X GET "https://api.verifik.co/v2/co/vehiculo/pico-y-placa?plate=BJO582" \
  -H "Accept: application/json"
```

**Answer examples saved by Postman:**

- **HTTP 200 (OK)**

```json
{

    "data": {

        "plate": "BJO582",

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

## 77. API Verifik Drivers Taxi plate

**Location in the collection:** v2 › co › bogota › API Verifik Drivers Taxi plate

**What it does (summary):**

The Verifik Pico y Placa API for Bogotá provides real-time information about the Pico y Placa schedule for vehicles registered in Bogotá, Colombia. Pico y Placa is a traffic restriction policy that limits the circulation of vehicles according to the last digit of the license plate. This API allows developers to query the Peak and Plate schedule for a given vehicle license plate and obtain information about exceptions or special conditions that may apply.

Please note that this service only works for vehicles registered in Bogotá and is intended for informational purposes only.

**Query type:** `GET`

**Example full address** (with example values):

```
https://api.verifik.co/v2/co/bogota/taxi-drivers/plate/LSZ913
```

**Common headers:**

| Name | Example value |
| --- | --- |
| Accept | application/json |

**Example with the `curl` tool (for those who request it from your technical team):**

```bash
curl -X GET "https://api.verifik.co/v2/co/bogota/taxi-drivers/plate/LSZ913" \
  -H "Accept: application/json"
```

**Answer examples saved by Postman:**

- **HTTP 200 (OK)**

```json
{

    "data": {

        "status": "ok",

        "resource": "taxi-drivers/plate/LSZ913"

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

## 78. API Verifik Card Drivers

**Location in the collection:** v2 › co › bogota › API Verifik Conductores card

**What it does (summary):**

The Verifik Pico y Placa API for Bogotá provides real-time information about the Pico y Placa schedule for vehicles registered in Bogotá, Colombia. Pico y Placa is a traffic restriction policy that limits the circulation of vehicles according to the last digit of the license plate. This API allows developers to query the Peak and Plate schedule for a given vehicle license plate and obtain information about exceptions or special conditions that may apply.

Please note that this service only works for vehicles registered in Bogotá and is intended for informational purposes only.

**Query type:** `GET`

**Example full address** (with example values):

```
https://api.verifik.co/v2/co/bogota/taxi-drivers/card/300283
```

**Common headers:**

| Name | Example value |
| --- | --- |
| Accept | application/json |

**Example with the `curl` tool (for those who request it from your technical team):**

```bash
curl -X GET "https://api.verifik.co/v2/co/bogota/taxi-drivers/card/300283" \
  -H "Accept: application/json"
```

**Answer examples saved by Postman:**

- **HTTP 200 (OK)**

```json
{

    "data": {

        "status": "ok",

        "resource": "taxi-drivers/card/300283"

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

## 79. Bogota vehicle taxes

**Location in the collection:** v2 › co › bogota › vehicle taxes bogota

**Query type:** `GET`

**Example full address** (with example values):

```
https://api.verifik.co/v2/co/bogota/vehicle/tax?documentType=CC&documentNumber=1019005801&plate=JMU866
```

**Parameters in the address (after the `?`):**

| Name | Example value | Notes |
| --- | --- | --- |
| documentType | CC |  |
| documentNumber | 1019005801 | WITH DEBT |
| plates | JMU866 | WITH DEBT |
| documentNumber | 79611422 | NO DEBT |
| plates | UGK190 | NO DEBT |
| documentNumber | 860059294 | fiduciary |
| plates | HVL031 | fiduciary |

**Example with the `curl` tool (for those who request it from your technical team):**

```bash
curl -X GET "https://api.verifik.co/v2/co/bogota/vehicle/tax?documentType=CC&documentNumber=1019005801&plate=JMU866"
```

**Answer examples saved by Postman:**

- **HTTP 200 (OK)**

```json
{

    "data": {

        "plate": "JMU866",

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

## 80. ACCIDENTAL CONSULTATION IN BOGOTÁ

**Location in the collection:** v2 › co › bogota › CONSULTATION OF ACCIDENTS IN BOGOTÁ

**Query type:** `GET`

**Example full address** (with example values):

```
https://api.verifik.co/v2/co/bogota/vehicle/accidentality?plate=BRH797
```

**Parameters in the address (after the `?`):**

| Name | Example value | Notes |
| --- | --- | --- |
| plates | BRH797 |  |

**Example with the `curl` tool (for those who request it from your technical team):**

```bash
curl -X GET "https://api.verifik.co/v2/co/bogota/vehicle/accidentality?plate=BRH797"
```

**Answer examples saved by Postman:**

- **HTTP 200 (OK)**

```json
{

    "data": {

        "plate": "BRH797",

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

## 81. BOGOTÁ fines

**Location in the collection:** v2 › co › bogota › BOGOTÁ fines

**Query type:** `GET`

**Example full address** (with example values):

```
https://api.verifik.co/v2/co/bogota/vehicle/fines?plate=BWX999
```

**Parameters in the address (after the `?`):**

| Name | Example value | Notes |
| --- | --- | --- |
| plates | BWX999 |  |

**Example with the `curl` tool (for those who request it from your technical team):**

```bash
curl -X GET "https://api.verifik.co/v2/co/bogota/vehicle/fines?plate=BWX999"
```

**Answer examples saved by Postman:**

- **HTTP 200 (OK)**

```json
{

    "data": {

        "plate": "BWX999",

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

## 82. Medellin fines

**Location in the collection:** v2 › co › medellin › Medellin fines

**Query type:** `GET`

**Example full address** (with example values):

```
https://api.verifik.co/v2/co/medellin/vehicle/fines?plate=MOR050
```

**Parameters in the address (after the `?`):**

| Name | Example value | Notes |
| --- | --- | --- |
| plates | MOR050 |  |

**Example with the `curl` tool (for those who request it from your technical team):**

```bash
curl -X GET "https://api.verifik.co/v2/co/medellin/vehicle/fines?plate=MOR050"
```

**Answer examples saved by Postman:**

- **HTTP 200 (OK)**

```json
{

    "data": {

        "plate": "MOR050",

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

## 83. RETHUS Medicos Colombiano

**Location in the collection:** v2 › co › rethus › RETHUS Medicos Colombiano

**What it does (summary):**

This API allows you to verify the authenticity of a Colombian identity card (ID) and obtain information from the database of the Single National Registry of Human Talent in Health (RETHUS). With the type and document number provided, the full name, RETHUS status, and academic and SSO data if available are obtained. The RETHUS data includes information on the health professional's academic titles and Social Security affiliation, including benefits and modalities.

**Query type:** `GET`

**Example full address** (with example values):

```
https://api.verifik.co/v2/co/cedula/rethus?documentType=CC&documentNumber=1032386359
```

**Parameters in the address (after the `?`):**

| Name | Example value | Notes |
| --- | --- | --- |
| documentType | CC | (Required) Document type. Valid parameter: CC. |
| documentNumber | 1032386359 | 1032386359 |

**Common headers:**

| Name | Example value |
| --- | --- |
| Accept | application/json |

**Example with the `curl` tool (for those who request it from your technical team):**

```bash
curl -X GET "https://api.verifik.co/v2/co/cedula/rethus?documentType=CC&documentNumber=1032386359" \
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

        "documentNumber": "1032386359",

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
