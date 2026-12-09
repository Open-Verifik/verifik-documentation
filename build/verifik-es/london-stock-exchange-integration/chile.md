# Chile — API pública Verifik

> Endpoints de Chile, sin indexar. Solo URL directa.

> Canonical docs: https://docs.verifik.co/verifik-es/london-stock-exchange-integration/chile/
[English version](/london-stock-exchange-integration/chile/) · **Español** (esta página)

# Chile

## 18. Cedula Chilena

**Ubicación en la colección:** v2 › cl › cedula › Cedula Chilena

**Qué hace (resumen):**

Esta API le permite verificar la autenticidad de las cédulas de identidad chilenas (RUT). Simplemente ingrese el número de RUT y recibirá una respuesta con el nombre completo, primer nombre, apellido y arreglo de nombres del titular de la tarjeta, junto con la firma de verificación.

Esta API puede ser utilizada por empresas o particulares para garantizar la validez de las cédulas de identidad chilenas para diversos fines, como empleo, transacciones financieras o requisitos legales.

**Tipo de consulta:** `GET`

**Ejemplo de dirección completa** (con valores de ejemplo):

```
https://api.verifik.co/v2/cl/cedula?documentType=RUN&documentNumber=18.562.530-3
```

**Parámetros en la dirección (después del `?`):**

| Nombre | Valor de ejemplo | Notas |
| --- | --- | --- |
| documentType | RUN |  |
| documentNumber | 18.562.530-3 |  |

**Cabeceras habituales:**

| Nombre | Valor de ejemplo |
| --- | --- |
| Accept | application/json |

**Ejemplo con la herramienta `curl` (para quien lo pida tu equipo técnico):**

```bash
curl -X GET "https://api.verifik.co/v2/cl/cedula?documentType=RUN&documentNumber=18.562.530-3" \
  -H "Accept: application/json"
```

**Ejemplos de respuesta que guarda Postman:**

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

## 19. Empresa Chilena

**Ubicación en la colección:** v2 › cl › company › Empresa Chilena

**Qué hace (resumen):**

Este API le permite obtener información sobre una empresa en Chile al proporcionar su tipo y número de documento. La respuesta de la API contendrá el nombre de la empresa, su categoría comercial, subcategoría y actividad. Además, este punto final le proporcionará una lista de los servicios para los cuales la empresa está autorizada a trabajar.

**Tipo de consulta:** `GET`

**Ejemplo de dirección completa** (con valores de ejemplo):

```
https://api.verifik.co/v2/cl/company?documentType=RUT&documentNumber=77398220
```

**Parámetros en la dirección (después del `?`):**

| Nombre | Valor de ejemplo | Notas |
| --- | --- | --- |
| documentType | RUT | (Required) Tipo de documento. parametro permitido: RUT. |
| documentNumber | 77398220 | (Required) RUT de la empresa que se desea consultar, digitar este parametro con puntos y guiones como lo establece la documentación nativa. |

**Cabeceras habituales:**

| Nombre | Valor de ejemplo |
| --- | --- |
| Accept | application/json |

**Ejemplo con la herramienta `curl` (para quien lo pida tu equipo técnico):**

```bash
curl -X GET "https://api.verifik.co/v2/cl/company?documentType=RUT&documentNumber=77398220" \
  -H "Accept: application/json"
```

**Ejemplos de respuesta que guarda Postman:**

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

## 20. Vehículo Chile

**Ubicación en la colección:** v2 › cl › vehicle › Vehículo Chile

**Qué hace (resumen):**

Este API le permite verificar la información de un vehículo registrado en Chile al proporcionar su número de placa de matrícula. La respuesta incluye detalles como el número de chasis, número de motor, fabricante, modelo, año, color y cualquier multa pendiente asociada al vehículo. Además, la API también proporciona información sobre el propietario del vehículo, su tipo y origen, cuando esté disponible.

Tenga en cuenta que debe proporcionar el número de placa de matrícula del vehículo para consultar su información.

**Tipo de consulta:** `GET`

**Ejemplo de dirección completa** (con valores de ejemplo):

```
https://api.verifik.co/v2/cl/vehicle?plate=BB985
```

**Parámetros en la dirección (después del `?`):**

| Nombre | Valor de ejemplo | Notas |
| --- | --- | --- |
| plate | BB985 | (Requerido) Placa a consultar, sin espacios ni puntos. |
| force | true | Opcional; reservado para forzar actualización cuando el servicio lo permita. |

**Cabeceras habituales:**

| Nombre | Valor de ejemplo |
| --- | --- |
| Accept | application/json |

**Ejemplo con la herramienta `curl` (para quien lo pida tu equipo técnico):**

```bash
curl -X GET "https://api.verifik.co/v2/cl/vehicle?plate=BB985" \
  -H "Accept: application/json"
```

**Ejemplos de respuesta que guarda Postman:**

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

## 21. Licencia Conductor  Chile

**Ubicación en la colección:** v2 › cl › driver-license › Licencia Conductor  Chile

**Qué hace (resumen):**

Esta API devuelve datos de la **licencia de conducir** chilena a partir del **número de licencia** (`documentNumber`), no es la consulta de cédula/RUN. Suele incluir **RUT**, **clase**, **restricciones**, **fechas de control**, **comuna** y **domicilio**, según disponibilidad en el registro—útil para **flotas**, **cumplimiento laboral** y validación de **habilitación para conducir**.

**Tipo de consulta:** `GET`

**Ejemplo de dirección completa** (con valores de ejemplo):

```
https://api.verifik.co/v2/cl/driver-license?documentNumber=06230840
```

**Parámetros en la dirección (después del `?`):**

| Nombre | Valor de ejemplo | Notas |
| --- | --- | --- |
| documentNumber | 06230840 |  |

**Cabeceras habituales:**

| Nombre | Valor de ejemplo |
| --- | --- |
| Accept | application/json |

**Ejemplo con la herramienta `curl` (para quien lo pida tu equipo técnico):**

```bash
curl -X GET "https://api.verifik.co/v2/cl/driver-license?documentNumber=06230840" \
  -H "Accept: application/json"
```

**Ejemplos de respuesta que guarda Postman:**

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

## 22. Contribuyente rut Chile

**Ubicación en la colección:** v2 › cl › Contribuyente › Contribuyente rut Chile

**Qué hace (resumen):**

Esta API realiza una **consulta de contribuyente (RUT)** en Chile: envíe `documentType=RUT` y el identificador en `documentNumber`. La respuesta se orienta al **registro tributario** (nombre estructurado) para **KYB**, **proveedores** y validación de **facturación**—distinta de la **cédula** civil (`v2/cl/cedula`) y de la **licencia de conducir** (`v2/cl/driver-license`).

**Tipo de consulta:** `GET`

**Ejemplo de dirección completa** (con valores de ejemplo):

```
https://api.verifik.co/v2/cl/taxpayer?documentType=RUT&documentNumber=263007905
```

**Parámetros en la dirección (después del `?`):**

| Nombre | Valor de ejemplo | Notas |
| --- | --- | --- |
| documentType | RUT |  |
| documentNumber | 263007905 |  |

**Cabeceras habituales:**

| Nombre | Valor de ejemplo |
| --- | --- |
| Accept | application/json |

**Ejemplo con la herramienta `curl` (para quien lo pida tu equipo técnico):**

```bash
curl -X GET "https://api.verifik.co/v2/cl/taxpayer?documentType=RUT&documentNumber=263007905" \
  -H "Accept: application/json"
```

**Ejemplos de respuesta que guarda Postman:**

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
