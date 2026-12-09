# Chile — Verifik public API

> Non-indexed Chile endpoints. Direct URL only.

> Canonical docs: https://docs.verifik.co/london-stock-exchange-integration/chile/
**English** (this page) · [Versión en español](/verifik-es/london-stock-exchange-integration/chile/)

# Chile

## 18. Chilean ID

**Location in the collection:** v2 › cl › cedula › Chilean Cedula

**What it does (summary):**

This API allows you to verify the authenticity of Chilean identity cards (RUT). Simply enter the RUT number and you will receive a response with the full name, first name, last name and name arrangement of the cardholder, along with the verification signature.

This API can be used by companies or individuals to ensure the validity of Chilean identity cards for various purposes, such as employment, financial transactions or legal requirements.

**Query type:** `GET`

**Example full address** (with example values):

```
https://api.verifik.co/v2/cl/cedula?documentType=RUN&documentNumber=18.562.530-3
```

**Parameters in the address (after the `?`):**

| Name | Example value | Notes |
| --- | --- | --- |
| documentType | RUN |  |
| documentNumber | 18.562.530-3 |  |

**Common headers:**

| Name | Example value |
| --- | --- |
| Accept | application/json |

**Example with the `curl` tool (for those who request it from your technical team):**

```bash
curl -X GET "https://api.verifik.co/v2/cl/cedula?documentType=RUN&documentNumber=18.562.530-3" \
  -H "Accept: application/json"
```

**Answer examples saved by Postman:**

- **HTTP 200 (OK)**

```json
{

    "data": {

        "arrayName": [

            "VERONICA",

            "ANDREA",

            "BAEZ",

            "MALDINI"

        ],

        "documentNumber": "185625303",

        "documentType": "RUN",

        "firstName": "VERONICA ANDREA",

        "fullName": "VERONICA ANDREA BAEZ MALDINI",

        "lastName": "BAEZ MALDINI"

    },

    "signature": {

        "dateTime": "April 9, 2026 2:57 PM",

        "message": "Certified by Verifik.co"

    },

    "id": "HN1W5"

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

## 19. Chilean Company

**Location in the collection:** v2 › cl › company › Chilean Company

**What it does (summary):**

This API allows you to obtain information about a company in Chile by providing its type and document number. The API response will contain the company name, its business category, subcategory, and activity. Additionally, this endpoint will provide you with a list of services that the company is authorized to work for.

**Query type:** `GET`

**Example full address** (with example values):

```
https://api.verifik.co/v2/cl/company?documentType=RUT&documentNumber=77398220
```

**Parameters in the address (after the `?`):**

| Name | Example value | Notes |
| --- | --- | --- |
| documentType | RUT | (Required) Document type. Allowed parameter: RUT. |
| documentNumber | 77398220 | (Required) RUT of the company you wish to consult, enter this parameter with dots and dashes as established in the native documentation. |

**Common headers:**

| Name | Example value |
| --- | --- |
| Accept | application/json |

**Example with the `curl` tool (for those who request it from your technical team):**

```bash
curl -X GET "https://api.verifik.co/v2/cl/company?documentType=RUT&documentNumber=77398220" \
  -H "Accept: application/json"
```

**Answer examples saved by Postman:**

- **HTTP 200 (OK)**

```json
{

    "data": {

        "activities": "Contribuyente presenta Inicio de Actividades: SI",

        "currentEconomicActivities": [

            {

                "activity": "VENTA AL POR MAYOR DE BEBIDAS ALCOHOLICAS Y NO ALCOHOLICAS",

                "code": "463020",

                "category": "Primera",

                "affectIVA": "Si",

                "date": "18-07-2023"

            },

            {

                "activity": "VENTA AL POR MAYOR DE OTROS TIPOS DE MAQUINARIA Y EQUIPO N.C.P.",

                "code": "465909",

                "category": "Primera",

                "affectIVA": "Si",

                "date": "20-03-2020"

            },

            {

                "activity": "VENTA AL POR MENOR EN COMERCIOS DE VESTUARIO Y PRODUCTOS PARA EL HOGAR",

                "code": "471910",

                "category": "Primera",

                "affectIVA": "Si",

                "date": "20-03-2020"

            },

            {

                "activity": "OTRAS ACTIVIDADES DE VENTA AL POR MENOR EN COMERCIOS NO ESPECIALIZADOS",

                "code": "471990",

                "category": "Primera",

                "affectIVA": "Si",

                "date": "20-03-2020"

            },

            {

                "activity": "VENTA AL POR MENOR DE BEBIDAS ALCOHOLICAS Y NO ALCOHOLICAS EN COMERCIO",

                "code": "472200",

                "category": "Primera",

                "affectIVA": "Si",

                "date": "18-07-2023"

            },

            {

                "activity": "VENTA AL POR MENOR DE COMPUTADORES, EQUIPO PERIFERICO, PROGRAMAS INFOR",

                "code": "474100",

                "category": "Primera",

                "affectIVA": "Si",

                "date": "20-03-2020"

            },

            {

                "activity": "VENTA AL POR MENOR DE ARTICULOS DE FERRETERIA Y MATERIALES DE CONSTRUC",

                "code": "475201",

                "category": "Primer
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

## 20. Chile Vehicle

**Location in the collection:** v2 › cl › vehicle › Vehicle Chile

**What it does (summary):**

This API allows you to verify the information of a vehicle registered in Chile by providing its license plate number. The response includes details such as the chassis number, engine number, manufacturer, model, year, color and any outstanding fines associated with the vehicle. In addition, the API also provides information about the vehicle owner, its type and origin, when available.

Please note that you must provide the vehicle's license plate number to view its information.

**Query type:** `GET`

**Example full address** (with example values):

```
https://api.verifik.co/v2/cl/vehicle?plate=BB985
```

**Parameters in the address (after the `?`):**

| Name | Example value | Notes |
| --- | --- | --- |
| plate | BB985 | (Required) Plate to consult, without spaces or points. |
| force | true | Optional; reserved for cache-bypass behavior when supported. |

**Common headers:**

| Name | Example value |
| --- | --- |
| Accept | application/json |

**Example with the `curl` tool (for those who request it from your technical team):**

```bash
curl -X GET "https://api.verifik.co/v2/cl/vehicle?plate=BB985" \
  -H "Accept: application/json"
```

**Answer examples saved by Postman:**

- **HTTP 200 (OK)**

```json
{

    "data": {

        "chasisNumber": "ME1KG0447E2066723",

        "color": "NEGRO",

        "engineNumber": "1ES3032465",

        "fines": "NO POSEE MULTAS",

        "manufacturer": "INDIA YAMAHA MOTOR PVT. LTD",

        "mark": "YAMAHA",

        "model": "FZ 16",

        "orderTheft": "NO DISPONIBLE",

        "origin": "INDIA",

        "owner": "SALAH-EDDINE SALIHI",

        "plate": "BB985",

        "publicTrans": "NO",

        "revision": "AGOSTO (REVISION VENCIDA - SIN SELLO)",

        "rut": "26043542-6",

        "type": "MOTO",

        "typeTransPub": "NO APLICA",

        "year": "2014"

    },

    "signature": {

        "dateTime": "April 9, 2026 3:00 PM",

        "message": "Certified by Verifik.co"

    },

    "id": "VVBWL"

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

## 21. Chile Driver License

**Location in the collection:** v2 › cl › driver-license › Chile Driver License

**What it does (summary):**

This API returns **driver license** details for Chile using the **license number** (`documentNumber`), not the national ID lookup. Typical fields include **RUT**, **license class**, **restrictions**, **control dates**, **municipality**, and **address**, depending on registry availability—use it for **fleet**, **workforce compliance**, or any flow where **driving credentials** must be confirmed.

**Query type:** `GET`

**Example full address** (with example values):

```
https://api.verifik.co/v2/cl/driver-license?documentNumber=06230840
```

**Parameters in the address (after the `?`):**

| Name | Example value | Notes |
| --- | --- | --- |
| documentNumber | 06230840 |  |

**Common headers:**

| Name | Example value |
| --- | --- |
| Accept | application/json |

**Example with the `curl` tool (for those who request it from your technical team):**

```bash
curl -X GET "https://api.verifik.co/v2/cl/driver-license?documentNumber=06230840" \
  -H "Accept: application/json"
```

**Answer examples saved by Postman:**

- **HTTP 200 (OK)**

```json
{

    "data": {

        "RUT": "7.896.377-8",

        "address": "SAN ISIDRO 311",

        "class": "B",

        "controlDate": "31/10/2013",

        "documentNumber": "06230840",

        "lastControlDate": "31/10/2007",

        "lastName": "SOLIS PLAZA",

        "license": "CA-6230840",

        "municipality": "SANTIAGO",

        "names": "LUIS EMILIO",

        "procedure": ".",

        "restrictions": ".USAR LENTES O DE CONTACTO. "

    },

    "signature": {

        "dateTime": "April 9, 2026 3:01 PM",

        "message": "Certified by Verifik.co"

    },

    "id": "AIXZB"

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

## 22. Taxpayer rut Chile

**Location in the collection:** v2 › cl › Taxpayer › Taxpayer rut Chile

**What it does (summary):**

This API performs a **taxpayer (RUT) lookup** for Chile: supply `documentType=RUT` and the **tax ID** in `documentNumber`. The response aligns with **tax-registry-oriented** name fields (e.g. structured full name) for **KYB**, **vendor**, and **invoice** validation—distinct from the civil-registry **cedula** (`v2/cl/cedula`) and from **driver license** (`v2/cl/driver-license`).

**Query type:** `GET`

**Example full address** (with example values):

```
https://api.verifik.co/v2/cl/taxpayer?documentType=RUT&documentNumber=263007905
```

**Parameters in the address (after the `?`):**

| Name | Example value | Notes |
| --- | --- | --- |
| documentType | RUT |  |
| documentNumber | 263007905 |  |

**Common headers:**

| Name | Example value |
| --- | --- |
| Accept | application/json |

**Example with the `curl` tool (for those who request it from your technical team):**

```bash
curl -X GET "https://api.verifik.co/v2/cl/taxpayer?documentType=RUT&documentNumber=263007905" \
  -H "Accept: application/json"
```

**Answer examples saved by Postman:**

- **HTTP 200 (OK)**

```json
{

    "data": {

        "arrayName": [

            "RICHARD",

            "DANIEL",

            "BARBERA",

            "MARICHAL"

        ],

        "documentNumber": "263007905",

        "documentType": "RUT",

        "firstName": "RICHARD DANIEL",

        "fullName": "RICHARD DANIEL BARBERA MARICHAL",

        "lastName": "BARBERA MARICHAL"

    },

    "signature": {

        "dateTime": "April 9, 2026 3:02 PM",

        "message": "Certified by Verifik.co"

    },

    "id": "S40CG"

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
