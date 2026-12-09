# Colombia — API pública Verifik

> Endpoints de Colombia, sin indexar. Solo URL directa.

> Canonical docs: https://docs.verifik.co/verifik-es/london-stock-exchange-integration/colombia/
[English version](/london-stock-exchange-integration/colombia/) · **Español** (esta página)

# Colombia

## 23. Cedula extra Colombia

**Ubicación en la colección:** v2 › co › cedula › extra › Cedula extra Colombia

`/v2/co/cedula/extra` exige `date` (la fecha de expedición de la cédula). Formato DD/MM/YYYY (día/mes/año). `/v2/co/cedula/premium` no lleva fecha.

**Qué hace (resumen):**

El endpoint "Información de Identificación del Ciudadano Colombiano con Datos Adicionales" te permite obtener información adicional sobre el documento de identificación de un ciudadano colombiano más allá de su información básica de identificación. Este endpoint proporciona datos como la fecha de nacimiento, género y si la persona está viva, entre otros.

Para utilizar este endpoint, deberás proporcionar el número de identificación y el tipo de documento de identificación del ciudadano colombiano. Tras una verificación exitosa, la respuesta contendrá no solo el nombre completo, primer nombre, apellido y número de identificación del ciudadano colombiano, sino también su fecha de nacimiento, género y otros datos relevantes.

Nota: Ten en cuenta que este endpoint está diseñado exclusivamente para documentos de identificación de ciudadanos colombianos. Para otros países y tipos de documentos de identificación, consulta la documentación correspondiente al endpoint apropiado.

**Tipo de consulta:** `GET`

**Ejemplo de dirección completa** (con valores de ejemplo):

```
https://api.verifik.co/v2/co/cedula/extra?documentType=CC&documentNumber=1121329663&date=16/07/2007
```

**Parámetros en la dirección (después del `?`):**

| Nombre | Valor de ejemplo | Notas |
| --- | --- | --- |
| documentType | CC | (Required) Tipo de documento. Único valor permitido: CC. |
| documentNumber | 1121329663 |  |
| date | 16/07/2007 | (Obligatorio) Fecha de expedición de la cédula. Formato DD/MM/YYYY (día/mes/año). |

**Cabeceras habituales:**

| Nombre | Valor de ejemplo |
| --- | --- |
| Accept | application/json |

**Ejemplo con la herramienta `curl` (para quien lo pida tu equipo técnico):**

```bash
curl -X GET "https://api.verifik.co/v2/co/cedula/extra?documentType=CC&documentNumber=1121329663&date=16/07/2007" \
  -H "Accept: application/json"
```

**Ejemplos de respuesta que guarda Postman:**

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

## 24. Cedula Colombia

**Ubicación en la colección:** v2 › co › cedula › Cedula › Cedula Colombia

`/v2/co/cedula` no lleva fecha. `/v2/co/cedula/extra` exige `date` (la fecha de expedición de la cédula, DD/MM/YYYY). `/v2/co/cedula/premium` no necesita fecha.

**Qué hace (resumen):**

El endpoint de Identificación del Ciudadano Colombiano permite obtener información sobre el documento de identificación de un ciudadano colombiano, como su nombre completo y número de identificación. Esto puede ser útil para una variedad de propósitos, como verificación de identidad o verificación de antecedentes.

Para utilizar este servicio, deberás proporcionar el número de identificación y el tipo de documento de identificación del ciudadano colombiano. Tras una verificación exitosa, la respuesta contendrá el nombre completo, nombres, apellidos y número de identificación del ciudadano colombiano.

**Nota:** Ten en cuenta que este servicio está diseñado exclusivamente para documentos de identificación de ciudadanos colombianos. Para otros países y tipos de documentos de identificación, consulta la documentación correspondiente al servicio apropiado.

**Tipo de consulta:** `GET`

**Ejemplo de dirección completa** (con valores de ejemplo):

```
https://api.verifik.co/v2/co/cedula?documentType=cc&documentNumber=1121329662
```

**Parámetros en la dirección (después del `?`):**

| Nombre | Valor de ejemplo | Notas |
| --- | --- | --- |
| documentType | cc | (Required) Tipo de documento. Valores permitidos: CC, CE, PPT, PEP, NIT. |
| documentNumber | 1121329662 |  |

**Cabeceras habituales:**

| Nombre | Valor de ejemplo |
| --- | --- |
| Accept | application/json |

**Ejemplo con la herramienta `curl` (para quien lo pida tu equipo técnico):**

```bash
curl -X GET "https://api.verifik.co/v2/co/cedula?documentType=cc&documentNumber=1121329662" \
  -H "Accept: application/json"
```

**Ejemplos de respuesta que guarda Postman:**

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

## 25. Información de Ciudadano Colombiano

**Ubicación en la colección:** v2 › co › PEPoliticamente › Información de Ciudadano Colombiano

**Qué hace (resumen):**

El endpoint de Identificación del Ciudadano Colombiano permite obtener información sobre el documento de identificación de un ciudadano colombiano, como su nombre completo y número de identificación. Esto puede ser útil para una variedad de propósitos, como verificación de identidad o verificación de antecedentes.

Para utilizar este servicio, deberás proporcionar el número de identificación y el tipo de documento de identificación del ciudadano colombiano. Tras una verificación exitosa, la respuesta contendrá el nombre completo, nombres, apellidos y número de identificación del ciudadano colombiano.

**Nota:** Ten en cuenta que este servicio está diseñado exclusivamente para documentos de identificación de ciudadanos colombianos. Para otros países y tipos de documentos de identificación, consulta la documentación correspondiente al servicio apropiado.

**Tipo de consulta:** `GET`

**Ejemplo de dirección completa** (con valores de ejemplo):

```
https://api.verifik.co/v2/co/politically-exposed-persons?documentType=CC&documentNumber=34503110
```

**Parámetros en la dirección (después del `?`):**

| Nombre | Valor de ejemplo | Notas |
| --- | --- | --- |
| documentType | CC |  |
| documentNumber | 34503110 | CC 208079, 39773381, 34503110, 1026566862, 7185863 |

**Cabeceras habituales:**

| Nombre | Valor de ejemplo |
| --- | --- |
| Accept | application/json |

**Ejemplo con la herramienta `curl` (para quien lo pida tu equipo técnico):**

```bash
curl -X GET "https://api.verifik.co/v2/co/politically-exposed-persons?documentType=CC&documentNumber=34503110" \
  -H "Accept: application/json"
```

**Ejemplos de respuesta que guarda Postman:**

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

## 26. Información de Ciudadano Colombiano con Datos Adicionales

**Ubicación en la colección:** v2 › co › migracion › CE › Información de Ciudadano Colombiano con Datos Adicionales

**Qué hace (resumen):**

El endpoint "Información de Identificación del Ciudadano Colombiano con Datos Adicionales" te permite obtener información adicional sobre el documento de identificación de un ciudadano colombiano más allá de su información básica de identificación. Este endpoint proporciona datos como la fecha de nacimiento, género y si la persona está viva, entre otros.

Para utilizar este endpoint, deberás proporcionar el número de identificación y el tipo de documento de identificación del ciudadano colombiano. Tras una verificación exitosa, la respuesta contendrá no solo el nombre completo, primer nombre, apellido y número de identificación del ciudadano colombiano, sino también su fecha de nacimiento, género y otros datos relevantes.

Nota: Ten en cuenta que este endpoint está diseñado exclusivamente para documentos de identificación de ciudadanos colombianos. Para otros países y tipos de documentos de identificación, consulta la documentación correspondiente al endpoint apropiado.

**Tipo de consulta:** `GET`

**Ejemplo de dirección completa** (con valores de ejemplo):

```
https://api.verifik.co/v2/co/foreigner-id/ce?documentNumber=844409&expeditionDate=13/10/2021
```

**Parámetros en la dirección (después del `?`):**

| Nombre | Valor de ejemplo | Notas |
| --- | --- | --- |
| documentNumber | 844409 | (Required) Número de documento de la persona a consultar, sin espacios ni puntos. |
| expeditionDate | 13/10/2021 | (Obligatorio) Formato DD/MM/YYYY (día/mes/año). |

**Cabeceras habituales:**

| Nombre | Valor de ejemplo |
| --- | --- |
| Accept | application/json |

**Ejemplo con la herramienta `curl` (para quien lo pida tu equipo técnico):**

```bash
curl -X GET "https://api.verifik.co/v2/co/foreigner-id/ce?documentNumber=844409&expeditionDate=13/10/2021" \
  -H "Accept: application/json"
```

**Ejemplos de respuesta que guarda Postman:**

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

## 27. Información de Ciudadano Colombiano con Datos Adicionales

**Ubicación en la colección:** v2 › co › migracion › PEP › Información de Ciudadano Colombiano con Datos Adicionales

**Qué hace (resumen):**

El endpoint "Información de Identificación del Ciudadano Colombiano con Datos Adicionales" te permite obtener información adicional sobre el documento de identificación de un ciudadano colombiano más allá de su información básica de identificación. Este endpoint proporciona datos como la fecha de nacimiento, género y si la persona está viva, entre otros.

Para utilizar este endpoint, deberás proporcionar el número de identificación y el tipo de documento de identificación del ciudadano colombiano. Tras una verificación exitosa, la respuesta contendrá no solo el nombre completo, primer nombre, apellido y número de identificación del ciudadano colombiano, sino también su fecha de nacimiento, género y otros datos relevantes.

Nota: Ten en cuenta que este endpoint está diseñado exclusivamente para documentos de identificación de ciudadanos colombianos. Para otros países y tipos de documentos de identificación, consulta la documentación correspondiente al endpoint apropiado.

**Tipo de consulta:** `GET`

**Ejemplo de dirección completa** (con valores de ejemplo):

```
https://api.verifik.co/v2/co/foreigner-id/pep?documentNumber=821162718021982&expeditionDate=08/08/2018
```

**Parámetros en la dirección (después del `?`):**

| Nombre | Valor de ejemplo | Notas |
| --- | --- | --- |
| documentNumber | 821162718021982 | (Required) Número de documento de la persona a consultar, sin espacios ni puntos. |
| expeditionDate | 08/08/2018 | (Required) Fecha de expedición del documento. Formato DD/MM/YYYY (día/mes/año). |

**Cabeceras habituales:**

| Nombre | Valor de ejemplo |
| --- | --- |
| Accept | application/json |

**Ejemplo con la herramienta `curl` (para quien lo pida tu equipo técnico):**

```bash
curl -X GET "https://api.verifik.co/v2/co/foreigner-id/pep?documentNumber=821162718021982&expeditionDate=08/08/2018" \
  -H "Accept: application/json"
```

**Ejemplos de respuesta que guarda Postman:**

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

## 28. Información de Ciudadano Colombiano con Datos Adicionales

**Ubicación en la colección:** v2 › co › migracion › PPT › Información de Ciudadano Colombiano con Datos Adicionales

**Qué hace (resumen):**

El endpoint "Información de Identificación del Ciudadano Colombiano con Datos Adicionales" te permite obtener información adicional sobre el documento de identificación de un ciudadano colombiano más allá de su información básica de identificación. Este endpoint proporciona datos como la fecha de nacimiento, género y si la persona está viva, entre otros.

Para utilizar este endpoint, deberás proporcionar el número de identificación y el tipo de documento de identificación del ciudadano colombiano. Tras una verificación exitosa, la respuesta contendrá no solo el nombre completo, primer nombre, apellido y número de identificación del ciudadano colombiano, sino también su fecha de nacimiento, género y otros datos relevantes.

Nota: Ten en cuenta que este endpoint está diseñado exclusivamente para documentos de identificación de ciudadanos colombianos. Para otros países y tipos de documentos de identificación, consulta la documentación correspondiente al endpoint apropiado.

**Tipo de consulta:** `GET`

**Ejemplo de dirección completa** (con valores de ejemplo):

```
https://api.verifik.co/v2/co/foreigner-id/ppt?documentNumber=5519356&expeditionDate=01/12/2023
```

**Parámetros en la dirección (después del `?`):**

| Nombre | Valor de ejemplo | Notas |
| --- | --- | --- |
| documentNumber | 5519356 | (Required) Número de documento de la persona a consultar, sin espacios ni puntos. |
| expeditionDate | 01/12/2023 | (Required) Fecha de expedición del documento. Formato DD/MM/YYYY (día/mes/año). |

**Cabeceras habituales:**

| Nombre | Valor de ejemplo |
| --- | --- |
| Accept | application/json |

**Ejemplo con la herramienta `curl` (para quien lo pida tu equipo técnico):**

```bash
curl -X GET "https://api.verifik.co/v2/co/foreigner-id/ppt?documentNumber=5519356&expeditionDate=01/12/2023" \
  -H "Accept: application/json"
```

**Ejemplos de respuesta que guarda Postman:**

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

## 29. API de Procesos Legales Colombianos

**Ubicación en la colección:** v2 › co › rama › procesos › API de Procesos Legales Colombianos

**Qué hace (resumen):**

La API de Procesos Legales Colombianos proporciona información sobre los procesos legales asociados a un ciudadano o empresa colombiana. Dado un número de documento colombiano válido, esta API devuelve una lista de procesos legales que coinciden con el nombre consultado del sujeto, así como información sobre cada proceso legal, incluyendo la fecha del proceso, la última fecha de acción, la oficina donde se procesó y los sujetos involucrados en el proceso. Esta API es útil para personas y organizaciones que necesitan verificar el historial legal de una persona en Colombia.

Nota: La Rama Judicial no genera consultas exactas utilizando los datos de la cédula de identidad, las consultas se realizan a través del nombre, por lo que Verifik no garantiza una respuesta exitosa al 100% debido a esta limitación que presenta la fuente de datos.

**Tipo de consulta:** `GET`

**Ejemplo de dirección completa** (con valores de ejemplo):

```
https://api.verifik.co/v2/co/rama/procesos?documentType=CC&documentNumber=63535790
```

**Parámetros en la dirección (después del `?`):**

| Nombre | Valor de ejemplo | Notas |
| --- | --- | --- |
| documentType | CC | (Required) Tipo de documento. Parámetros válidos: CC, NIT. |
| documentNumber | 63535790 | (Required) Número de documento de la persona de la cual se quiere buscar procesos judiciales. |

**Cabeceras habituales:**

| Nombre | Valor de ejemplo |
| --- | --- |
| Accept | application/json |

**Ejemplo con la herramienta `curl` (para quien lo pida tu equipo técnico):**

```bash
curl -X GET "https://api.verifik.co/v2/co/rama/procesos?documentType=CC&documentNumber=63535790" \
  -H "Accept: application/json"
```

**Ejemplos de respuesta que guarda Postman:**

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

## 30. Obtener detalles de un proceso legal por número

**Ubicación en la colección:** v2 › co › rama › proceso › processNumber › Obtener detalles de un proceso legal por número

**Qué hace (resumen):**

La API de Verifik.co para la Rama Judicial permite a los usuarios obtener detalles de un proceso legal específico en Colombia proporcionando su número. La API devuelve una respuesta en formato JSON que contiene información como el tipo de proceso, clase y subclase, las partes involucradas, acciones tomadas y más. Los datos están certificados por Verifik.co e incluyen una firma con la fecha y hora de certificación.

Esta API puede ser útil para profesionales legales y personas que necesiten obtener información legal sobre un caso en particular.

**Tipo de consulta:** `GET`

**Ejemplo de dirección completa** (con valores de ejemplo):

```
https://api.verifik.co/v2/co/rama/proceso/:processNumber
```

**Cabeceras habituales:**

| Nombre | Valor de ejemplo |
| --- | --- |
| Accept | application/json |

**Ejemplo con la herramienta `curl` (para quien lo pida tu equipo técnico):**

```bash
curl -X GET "https://api.verifik.co/v2/co/rama/proceso/:processNumber" \
  -H "Accept: application/json"
```

**Ejemplos de respuesta que guarda Postman:**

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

## 31. API de Verificación de Abogados

**Ubicación en la colección:** v2 › co › rama › abogados › API de Verificación de Abogados

**Qué hace (resumen):**

La API de Verificación de Abogados proporciona una solución integral para verificar las credenciales profesionales de los abogados en Colombia. Este punto de acceso te permite validar el número y tipo de documento de un abogado y obtener información esencial sobre su estado profesional.

**Tipo de consulta:** `GET`

**Ejemplo de dirección completa** (con valores de ejemplo):

```
https://api.verifik.co/v2/co/rama/abogados?documentType=CC&documentNumber=7570624
```

**Parámetros en la dirección (después del `?`):**

| Nombre | Valor de ejemplo | Notas |
| --- | --- | --- |
| documentType | CC | (Required) Tipo de documento. Parámetros válidos: CC, NIT, CE. |
| documentNumber | 7570624 | (Required) Número de documento de la persona de la cual se quiere buscar procesos judiciales. |

**Cabeceras habituales:**

| Nombre | Valor de ejemplo |
| --- | --- |
| Accept | application/json |

**Ejemplo con la herramienta `curl` (para quien lo pida tu equipo técnico):**

```bash
curl -X GET "https://api.verifik.co/v2/co/rama/abogados?documentType=CC&documentNumber=7570624" \
  -H "Accept: application/json"
```

**Ejemplos de respuesta que guarda Postman:**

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

## 32. API de Verificación de vigencia  Abogados

**Ubicación en la colección:** v2 › co › rama › abogados › API de Verificación de vigencia  Abogados

**Qué hace (resumen):**

La API de Verificación de Abogados proporciona una solución integral para verificar las credenciales profesionales de los abogados en Colombia. Este punto de acceso te permite validar el número y tipo de documento de un abogado y obtener información esencial sobre su estado profesional.

**Tipo de consulta:** `GET`

**Ejemplo de dirección completa** (con valores de ejemplo):

```
https://api.verifik.co/v2/co/rama/certificado/vigencia?documentType=CC&documentNumber=72257968&quality=ABG
```

**Parámetros en la dirección (después del `?`):**

| Nombre | Valor de ejemplo | Notas |
| --- | --- | --- |
| documentType | CC | (Required) Tipo de documento. Parámetros válidos: CC, NIT, CE. |
| documentNumber | 72257968 | (Required) Número de documento de la persona de la cual se quiere buscar procesos judiciales. |
| quality | ABG |  |

**Cabeceras habituales:**

| Nombre | Valor de ejemplo |
| --- | --- |
| Accept | application/json |

**Ejemplo con la herramienta `curl` (para quien lo pida tu equipo técnico):**

```bash
curl -X GET "https://api.verifik.co/v2/co/rama/certificado/vigencia?documentType=CC&documentNumber=72257968&quality=ABG" \
  -H "Accept: application/json"
```

**Ejemplos de respuesta que guarda Postman:**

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

## 33. API de Verificación de Abogados

**Ubicación en la colección:** v2 › co › rama › expedientes › API de Verificación de Abogados

**Qué hace (resumen):**

La API de Verificación de Abogados proporciona una solución integral para verificar las credenciales profesionales de los abogados en Colombia. Este punto de acceso te permite validar el número y tipo de documento de un abogado y obtener información esencial sobre su estado profesional.

**Tipo de consulta:** `GET`

**Ejemplo de dirección completa** (con valores de ejemplo):

```
https://api.verifik.co/v2/co/rama/juzgado/expedientes?documentType=CC&documentNumber=16452888&city=CALI
```

**Parámetros en la dirección (después del `?`):**

| Nombre | Valor de ejemplo | Notas |
| --- | --- | --- |
| documentType | CC | (Required) Tipo de documento. Parámetros válidos: CC, NIT, CE. |
| documentNumber | 16452888 | (Required) Número de documento de la persona de la cual se quiere buscar procesos judiciales. |
| city | CALI |  |

**Cabeceras habituales:**

| Nombre | Valor de ejemplo |
| --- | --- |
| Accept | application/json |

**Ejemplo con la herramienta `curl` (para quien lo pida tu equipo técnico):**

```bash
curl -X GET "https://api.verifik.co/v2/co/rama/juzgado/expedientes?documentType=CC&documentNumber=16452888&city=CALI" \
  -H "Accept: application/json"
```

**Ejemplos de respuesta que guarda Postman:**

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

## 34. API de Fasecolda  por placa

**Ubicación en la colección:** v2 › co › fasecolda › consulta placa › API de Fasecolda  por placa

**Qué hace (resumen):**

La API de Procesos Legales Colombianos proporciona información sobre los procesos legales asociados a un ciudadano o empresa colombiana. Dado un número de documento colombiano válido, esta API devuelve una lista de procesos legales que coinciden con el nombre consultado del sujeto, así como información sobre cada proceso legal, incluyendo la fecha del proceso, la última fecha de acción, la oficina donde se procesó y los sujetos involucrados en el proceso. Esta API es útil para personas y organizaciones que necesitan verificar el historial legal de una persona en Colombia.

Nota: La Rama Judicial no genera consultas exactas utilizando los datos de la cédula de identidad, las consultas se realizan a través del nombre, por lo que Verifik no garantiza una respuesta exitosa al 100% debido a esta limitación que presenta la fuente de datos.

**Tipo de consulta:** `GET`

**Ejemplo de dirección completa** (con valores de ejemplo):

```
https://api.verifik.co/v2/co/fasecolda/values-by-plate?plate=CRL299
```

**Parámetros en la dirección (después del `?`):**

| Nombre | Valor de ejemplo | Notas |
| --- | --- | --- |
| plate | CRL299 |  |

**Ejemplo con la herramienta `curl` (para quien lo pida tu equipo técnico):**

```bash
curl -X GET "https://api.verifik.co/v2/co/fasecolda/values-by-plate?plate=CRL299"
```

**Ejemplos de respuesta que guarda Postman:**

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

## 35. API de Procesos Legales Colombianos

**Ubicación en la colección:** v2 › co › fasecolda › sinsiestros › API de Procesos Legales Colombianos

**Qué hace (resumen):**

La API de Procesos Legales Colombianos proporciona información sobre los procesos legales asociados a un ciudadano o empresa colombiana. Dado un número de documento colombiano válido, esta API devuelve una lista de procesos legales que coinciden con el nombre consultado del sujeto, así como información sobre cada proceso legal, incluyendo la fecha del proceso, la última fecha de acción, la oficina donde se procesó y los sujetos involucrados en el proceso. Esta API es útil para personas y organizaciones que necesitan verificar el historial legal de una persona en Colombia.

Nota: La Rama Judicial no genera consultas exactas utilizando los datos de la cédula de identidad, las consultas se realizan a través del nombre, por lo que Verifik no garantiza una respuesta exitosa al 100% debido a esta limitación que presenta la fuente de datos.

**Tipo de consulta:** `GET`

**Ejemplo de dirección completa** (con valores de ejemplo):

```
https://api.verifik.co/v2/co/fasecolda/sinister?plate=DCS022
```

**Parámetros en la dirección (después del `?`):**

| Nombre | Valor de ejemplo | Notas |
| --- | --- | --- |
| plate | DCS022 | DCS022 |

**Cabeceras habituales:**

| Nombre | Valor de ejemplo |
| --- | --- |
| Accept | application/json |

**Ejemplo con la herramienta `curl` (para quien lo pida tu equipo técnico):**

```bash
curl -X GET "https://api.verifik.co/v2/co/fasecolda/sinister?plate=DCS022" \
  -H "Accept: application/json"
```

**Ejemplos de respuesta que guarda Postman:**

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

## 36. API de Procesos Legales Colombianos Copy

**Ubicación en la colección:** v2 › co › fasecolda › consulta codigo › API de Procesos Legales Colombianos Copy

**Qué hace (resumen):**

La API de Procesos Legales Colombianos proporciona información sobre los procesos legales asociados a un ciudadano o empresa colombiana. Dado un número de documento colombiano válido, esta API devuelve una lista de procesos legales que coinciden con el nombre consultado del sujeto, así como información sobre cada proceso legal, incluyendo la fecha del proceso, la última fecha de acción, la oficina donde se procesó y los sujetos involucrados en el proceso. Esta API es útil para personas y organizaciones que necesitan verificar el historial legal de una persona en Colombia.

Nota: La Rama Judicial no genera consultas exactas utilizando los datos de la cédula de identidad, las consultas se realizan a través del nombre, por lo que Verifik no garantiza una respuesta exitosa al 100% debido a esta limitación que presenta la fuente de datos.

**Tipo de consulta:** `GET`

**Ejemplo de dirección completa** (con valores de ejemplo):

```
https://api.verifik.co/v2/co/fasecolda/values-by-code?codeFasecolda=01635021
```

**Parámetros en la dirección (después del `?`):**

| Nombre | Valor de ejemplo | Notas |
| --- | --- | --- |
| codeFasecolda | 01635021 |  |

**Cabeceras habituales:**

| Nombre | Valor de ejemplo |
| --- | --- |
| Accept | application/json |

**Ejemplo con la herramienta `curl` (para quien lo pida tu equipo técnico):**

```bash
curl -X GET "https://api.verifik.co/v2/co/fasecolda/values-by-code?codeFasecolda=01635021" \
  -H "Accept: application/json"
```

**Ejemplos de respuesta que guarda Postman:**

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

## 37. API de Certificado de la Contraloría

**Ubicación en la colección:** v2 › co › contraloria › certificado › API de Certificado de la Contraloría

**Qué hace (resumen):**

La API de Certificado de la Contraloría te permite verificar un certificado de buena conducta emitido por la Contraloría de Colombia. Simplemente proporciona el tipo y número de documento, y la API devolverá la fecha de búsqueda y un PDF codificado en base64 del certificado.

La respuesta de la API está certificada por Verifik.co para garantizar la autenticidad de los datos. Utiliza esta API para confirmar de manera rápida y sencilla la buena conducta de una empresa o individuo colombiano.

**Tipo de consulta:** `GET`

**Ejemplo de dirección completa** (con valores de ejemplo):

```
https://api.verifik.co/v2/co/contraloria/certificado?documentType=CC&documentNumber=1121329662
```

**Parámetros en la dirección (después del `?`):**

| Nombre | Valor de ejemplo | Notas |
| --- | --- | --- |
| documentType | CC | (Required) Tipo de documento. Parámetros válidos: CC, CE, PA, PEP.  |
| documentNumber | 1121329662 | (Required) Número de documento de la persona a consultar, sin espacios ni puntos. |

**Cabeceras habituales:**

| Nombre | Valor de ejemplo |
| --- | --- |
| Accept | application/json |

**Ejemplo con la herramienta `curl` (para quien lo pida tu equipo técnico):**

```bash
curl -X GET "https://api.verifik.co/v2/co/contraloria/certificado?documentType=CC&documentNumber=1121329662" \
  -H "Accept: application/json"
```

**Ejemplos de respuesta que guarda Postman:**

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

## 38. API de Certificado de la Contraloría Copy

**Ubicación en la colección:** v2 › co › contraloria › certificado › API de Certificado de la Contraloría Copy

**Qué hace (resumen):**

La API de Certificado de la Contraloría te permite verificar un certificado de buena conducta emitido por la Contraloría de Colombia. Simplemente proporciona el tipo y número de documento, y la API devolverá la fecha de búsqueda y un PDF codificado en base64 del certificado.

La respuesta de la API está certificada por Verifik.co para garantizar la autenticidad de los datos. Utiliza esta API para confirmar de manera rápida y sencilla la buena conducta de una empresa o individuo colombiano.

**Tipo de consulta:** `GET`

**Ejemplo de dirección completa** (con valores de ejemplo):

```
https://api.verifik.co/v2/co/contraloria/certificado?documentType=CC&documentNumber=1121329661
```

**Parámetros en la dirección (después del `?`):**

| Nombre | Valor de ejemplo | Notas |
| --- | --- | --- |
| documentType | CC | (Required) Tipo de documento. Parámetros válidos: CC, CE, PA, PEP.  |
| documentNumber | 1121329661 | (Required) Número de documento de la persona a consultar, sin espacios ni puntos. |

**Cabeceras habituales:**

| Nombre | Valor de ejemplo |
| --- | --- |
| Accept | application/json |

**Ejemplo con la herramienta `curl` (para quien lo pida tu equipo técnico):**

```bash
curl -X GET "https://api.verifik.co/v2/co/contraloria/certificado?documentType=CC&documentNumber=1121329661" \
  -H "Accept: application/json"
```

**Ejemplos de respuesta que guarda Postman:**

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

## 39. Registros Disciplinarios en Colombia (Procuraduria)

**Ubicación en la colección:** v2 › co › procuraduría › antecedentes › Registros Disciplinarios en Colombia (Procuraduria)

**Qué hace (resumen):**

Utiliza la API de Verifik para verificar los registros disciplinarios de individuos en Colombia. La API devuelve información sobre el tipo de documento utilizado, el número de documento, el nombre del individuo y si tienen algún registro disciplinario. La respuesta también incluye detalles sobre sanciones, instancias, delitos e inelegibilidades asociadas al registro del individuo.

**Tipo de consulta:** `GET`

**Ejemplo de dirección completa** (con valores de ejemplo):

```
https://api.verifik.co/v2/co/procuraduria/antecedentes?documentType=CC&documentNumber=80086615
```

**Parámetros en la dirección (después del `?`):**

| Nombre | Valor de ejemplo | Notas |
| --- | --- | --- |
| documentType | CC | (Required) Tipo de documento. Parámetro permitido: CC, PEP, CE. |
| documentNumber | 80086615 | (Required)  Número de documento a consultar, sin espacios ni puntos. |

**Cabeceras habituales:**

| Nombre | Valor de ejemplo |
| --- | --- |
| Accept | application/json |

**Ejemplo con la herramienta `curl` (para quien lo pida tu equipo técnico):**

```bash
curl -X GET "https://api.verifik.co/v2/co/procuraduria/antecedentes?documentType=CC&documentNumber=80086615" \
  -H "Accept: application/json"
```

**Ejemplos de respuesta que guarda Postman:**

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

## 40. API de Contratos Públicos

**Ubicación en la colección:** v2 › co › contracts › API de Contratos Públicos

**Qué hace (resumen):**

La API de Contratos Públicos te permite obtener una lista de contratos públicos asociados a una persona o empresa basándose en su número y tipo de documento. Al proporcionar los detalles del documento requeridos, puedes acceder a información valiosa sobre los contratos, como detalles del contratista, valores del contrato, entidades involucradas, duración del contrato y más.

Esta API permite la transparencia y facilita el monitoreo de los contratos públicos con el estado en Colombia.

**Tipo de consulta:** `GET`

**Ejemplo de dirección completa** (con valores de ejemplo):

```
https://api.verifik.co/v2/co/contracts?documentType=NIT&documentNumber=63535790
```

**Parámetros en la dirección (después del `?`):**

| Nombre | Valor de ejemplo | Notas |
| --- | --- | --- |
| documentType | NIT | (Required) Tipo de documento. Parámetro permitido: CC, NIT. |
| documentNumber | 63535790 | (Required)  Número de documento a consultar, sin espacios ni puntos. |

**Cabeceras habituales:**

| Nombre | Valor de ejemplo |
| --- | --- |
| Accept | application/json |

**Ejemplo con la herramienta `curl` (para quien lo pida tu equipo técnico):**

```bash
curl -X GET "https://api.verifik.co/v2/co/contracts?documentType=NIT&documentNumber=63535790" \
  -H "Accept: application/json"
```

**Ejemplos de respuesta que guarda Postman:**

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

## 42. Policiia  Medidas Correctivas

**Ubicación en la colección:** v2 › co › policia › rnmc › Policiia  Medidas Correctivas

**Qué hace (resumen):**

La API de RNMC Policial te permite verificar si una persona tiene medidas correctivas pendientes o no. Esta API proporciona información sobre el nombre de la persona, tipo de documento, número de documento, fecha de verificación y detalles de cualquier medida correctiva pendiente. La respuesta también incluye una firma que certifica la autenticidad de la información proporcionada por Verifik.co. Con esta API, puedes asegurarte de que las personas cumplan con las medidas correctivas y tomar decisiones informadas basadas en su estado de cumplimiento.

**Tipo de consulta:** `GET`

**Ejemplo de dirección completa** (con valores de ejemplo):

```
https://api.verifik.co/v2/co/policia/rnmc?documentType=CC&date=09/11/2006&documentNumber=1032423961
```

**Parámetros en la dirección (después del `?`):**

| Nombre | Valor de ejemplo | Notas |
| --- | --- | --- |
| documentType | CC | (Required) Tipo de documento. Parámetros válidos: CC, , CE. |
| date | 09/11/2006 | Formato DD/MM/YYYY (día/mes/año). |
| documentNumber | 1032423961 |  |

**Cabeceras habituales:**

| Nombre | Valor de ejemplo |
| --- | --- |
| Accept | application/json |

**Ejemplo con la herramienta `curl` (para quien lo pida tu equipo técnico):**

```bash
curl -X GET "https://api.verifik.co/v2/co/policia/rnmc?documentType=CC&date=09/11/2006&documentNumber=1032423961" \
  -H "Accept: application/json"
```

**Ejemplos de respuesta que guarda Postman:**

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

## 43. API de Consulta General de SIMIT

**Ubicación en la colección:** v2 › co › simit › consultar › API de Consulta General de SIMIT

**Qué hace (resumen):**

Este API permite a los usuarios obtener información sobre multas y comparendos de tráfico asociados a un número de placa de vehículo específico en Colombia. La respuesta proporciona información detallada sobre cada comparendo, incluyendo el tipo de infracción, el monto de la multa y el estado actual del comparendo.

**Tipo de consulta:** `GET`

**Ejemplo de dirección completa** (con valores de ejemplo):

```
https://api.verifik.co/v2/co/simit/consultar?documentType=CC&documentNumber=6325871
```

**Parámetros en la dirección (después del `?`):**

| Nombre | Valor de ejemplo | Notas |
| --- | --- | --- |
| documentType | CC | (Required) Tipo de documento. Parámetros válidos: CC, PA, CE, , RC, NIT. |
| documentNumber | 6325871 | 6325871 |

**Cabeceras habituales:**

| Nombre | Valor de ejemplo |
| --- | --- |
| Accept | application/json |

**Ejemplo con la herramienta `curl` (para quien lo pida tu equipo técnico):**

```bash
curl -X GET "https://api.verifik.co/v2/co/simit/consultar?documentType=CC&documentNumber=6325871" \
  -H "Accept: application/json"
```

**Ejemplos de respuesta que guarda Postman:**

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

## 44. placa de SIMIT

**Ubicación en la colección:** v2 › co › simit › consultar › placa de SIMIT

**Qué hace (resumen):**

Este API permite a los usuarios obtener información sobre multas y comparendos de tráfico asociados a un número de placa de vehículo específico en Colombia. La respuesta proporciona información detallada sobre cada comparendo, incluyendo el tipo de infracción, el monto de la multa y el estado actual del comparendo.

**Tipo de consulta:** `GET`

**Ejemplo de dirección completa** (con valores de ejemplo):

```
https://api.verifik.co/v2/co/simit/consultar/placa?plate=YTW20G
```

**Parámetros en la dirección (después del `?`):**

| Nombre | Valor de ejemplo | Notas |
| --- | --- | --- |
| plate | YTW20G | (Required) Plate |

**Cabeceras habituales:**

| Nombre | Valor de ejemplo |
| --- | --- |
| Accept | application/json |

**Ejemplo con la herramienta `curl` (para quien lo pida tu equipo técnico):**

```bash
curl -X GET "https://api.verifik.co/v2/co/simit/consultar/placa?plate=YTW20G" \
  -H "Accept: application/json"
```

**Ejemplos de respuesta que guarda Postman:**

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

## 45. API de Comparendos SIMIT

**Ubicación en la colección:** v2 › co › simit › comparendos › API de Comparendos SIMIT

**Qué hace (resumen):**

Con este API, puedes obtener información sobre los comparendos de tráfico, incluyendo el estado, la fecha, la placa del vehículo, la ubicación y el tipo de infracción cometida. Estos datos pueden ser útiles para crear informes de análisis de tráfico, identificar patrones de violaciones de tráfico y monitorear el cumplimiento de los conductores con las leyes de tránsito en Colombia.

**Tipo de consulta:** `GET`

**Ejemplo de dirección completa** (con valores de ejemplo):

```
https://api.verifik.co/v2/co/simit/comparendos?documentType=CC&documentNumber=123456789
```

**Parámetros en la dirección (después del `?`):**

| Nombre | Valor de ejemplo | Notas |
| --- | --- | --- |
| documentType | CC | (Required) Tipo de documento. Parámetros válidos: CC, PA, CE, , RC,NIT. |
| documentNumber | 123456789 | (Required)  Número de documento a consultar, sin espacios ni puntos. |

**Cabeceras habituales:**

| Nombre | Valor de ejemplo |
| --- | --- |
| Accept | application/json |

**Ejemplo con la herramienta `curl` (para quien lo pida tu equipo técnico):**

```bash
curl -X GET "https://api.verifik.co/v2/co/simit/comparendos?documentType=CC&documentNumber=123456789" \
  -H "Accept: application/json"
```

**Ejemplos de respuesta que guarda Postman:**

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

## 46. API de Suspensiónes SIMIT

**Ubicación en la colección:** v2 › co › simit › suspensiones › API de Suspensiónes SIMIT

**Qué hace (resumen):**

La API de Suspensiónes SIMIT permite a los usuarios obtener información sobre las licencias de conducir suspendidas en Colombia. Esta API devuelve el estado de suspensión de una licencia de conducir, junto con la fecha de suspensión y el número de la resolución que emitió la suspensión.

**Tipo de consulta:** `GET`

**Ejemplo de dirección completa** (con valores de ejemplo):

```
https://api.verifik.co/v2/co/simit/suspensiones?documentType=CC&documentNumber=123456789
```

**Parámetros en la dirección (después del `?`):**

| Nombre | Valor de ejemplo | Notas |
| --- | --- | --- |
| documentType | CC | (Required) Tipo de documento. Parámetros válidos: CC, PA, CE, , RC, NIT. |
| documentNumber | 123456789 | (Required)  Número de documento a consultar, sin espacios ni puntos. |

**Cabeceras habituales:**

| Nombre | Valor de ejemplo |
| --- | --- |
| Accept | application/json |

**Ejemplo con la herramienta `curl` (para quien lo pida tu equipo técnico):**

```bash
curl -X GET "https://api.verifik.co/v2/co/simit/suspensiones?documentType=CC&documentNumber=123456789" \
  -H "Accept: application/json"
```

**Ejemplos de respuesta que guarda Postman:**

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

## 47. API de Acuerdos SIMIT

**Ubicación en la colección:** v2 › co › simit › acuerdos › API de Acuerdos SIMIT

**Qué hace (resumen):**

La API de Acuerdos SIMIT proporciona una forma sencilla de obtener los acuerdos de pago para infracciones de tráfico en el sistema SIMIT de Colombia. La API devuelve una respuesta en formato JSON con los detalles del acuerdo, incluyendo el nombre del infractor, el número de resolución, la secretaría emisora y el monto total adeudado.

Los desarrolladores pueden utilizar esta API para automatizar el proceso de obtención de acuerdos de pago para infracciones de tráfico e integrar los datos en sus aplicaciones.

**Tipo de consulta:** `GET`

**Ejemplo de dirección completa** (con valores de ejemplo):

```
https://api.verifik.co/v2/co/simit/acuerdos?documentType=CC&documentNumber=12345
```

**Parámetros en la dirección (después del `?`):**

| Nombre | Valor de ejemplo | Notas |
| --- | --- | --- |
| documentType | CC | (Required) Tipo de documento. Parámetros válidos: CC, PA, CE, , RC, NIT. |
| documentNumber | 12345 | (Required)  Número de documento a consultar, sin espacios ni puntos. |

**Cabeceras habituales:**

| Nombre | Valor de ejemplo |
| --- | --- |
| Accept | application/json |

**Ejemplo con la herramienta `curl` (para quien lo pida tu equipo técnico):**

```bash
curl -X GET "https://api.verifik.co/v2/co/simit/acuerdos?documentType=CC&documentNumber=12345" \
  -H "Accept: application/json"
```

**Ejemplos de respuesta que guarda Postman:**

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

## 48. API de Resoluciones SIMIT

**Ubicación en la colección:** v2 › co › simit › resoluciones › API de Resoluciones SIMIT

**Qué hace (resumen):**

La API de Resoluciones SIMIT brinda acceso a información sobre las resoluciones de infracciones de tráfico para una persona o empresa específica. Esta API devuelve datos como el nombre del infractor, el estado de la resolución, la fecha de la resolución y el monto adeudado. La API está impulsada por Verifik.co y se actualiza regularmente para garantizar la precisión de los datos.

Los desarrolladores pueden utilizar esta API para construir aplicaciones que ayuden a las personas a realizar un seguimiento de sus infracciones de tráfico y multas.

**Tipo de consulta:** `GET`

**Ejemplo de dirección completa** (con valores de ejemplo):

```
https://api.verifik.co/v2/co/simit/resoluciones?documentType=CC&documentNumber=123456789
```

**Parámetros en la dirección (después del `?`):**

| Nombre | Valor de ejemplo | Notas |
| --- | --- | --- |
| documentType | CC | (Required) Tipo de documento. Parámetros válidos: CC, PA, CE, , RC, NIT. |
| documentNumber | 123456789 | (Required)  Número de documento a consultar, sin espacios ni puntos. |

**Cabeceras habituales:**

| Nombre | Valor de ejemplo |
| --- | --- |
| Accept | application/json |

**Ejemplo con la herramienta `curl` (para quien lo pida tu equipo técnico):**

```bash
curl -X GET "https://api.verifik.co/v2/co/simit/resoluciones?documentType=CC&documentNumber=123456789" \
  -H "Accept: application/json"
```

**Ejemplos de respuesta que guarda Postman:**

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

## 49. API de Verificación de Licencia de Conducir en Colombia

**Ubicación en la colección:** v2 › co › runt › conductor › API de Verificación de Licencia de Conducir en Colombia

**Qué hace (resumen):**

La API de Verificación de Licencia de Conducir proporciona información sobre los titulares de licencias de conducir en Colombia. Mediante esta API, puedes obtener información como el tipo y número de documento, nombre completo, fecha de vencimiento, estado y categoría de la licencia. También puedes verificar si la licencia está activa, suspendida o cancelada, además de obtener detalles sobre impuestos de tránsito y otra información relacionada.

Esta API es útil para organizaciones que necesitan verificar información de licencias de conducir para diversos propósitos, incluyendo seguros, empleo y otros requisitos regulatorios.

**Tipo de consulta:** `GET`

**Ejemplo de dirección completa** (con valores de ejemplo):

```
https://api.verifik.co/v2/co/runt/conductor?documentType=CC&documentNumber=53911355
```

**Parámetros en la dirección (después del `?`):**

| Nombre | Valor de ejemplo | Notas |
| --- | --- | --- |
| documentType | CC |  |
| documentNumber | 53911355 | (Required) Número de documento del conductor, sin espacios ni puntos. |

**Cabeceras habituales:**

| Nombre | Valor de ejemplo |
| --- | --- |
| Accept | application/json |

**Ejemplo con la herramienta `curl` (para quien lo pida tu equipo técnico):**

```bash
curl -X GET "https://api.verifik.co/v2/co/runt/conductor?documentType=CC&documentNumber=53911355" \
  -H "Accept: application/json"
```

**Ejemplos de respuesta que guarda Postman:**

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

## 50. Servicio de Información de Vehículos en Colombia

**Ubicación en la colección:** v2 › co › runt › vehículo › Servicio de Información de Vehículos en Colombia

**Qué hace (resumen):**

La API del Servicio de Información de Vehículos en Colombia proporciona acceso a información en tiempo real sobre un vehículo registrado en Colombia. Ofrece detalles como el nombre e identificación del propietario, color del vehículo, marca y modelo, estado de registro y fechas de vencimiento del SOAT (seguro obligatorio de accidentes de tránsito) y la revisión técnico-mecánica.

Esta API es ideal para empresas del sector automotriz, compañías de seguros y agencias gubernamentales que deseen verificar información de vehículos y el cumplimiento de regulaciones.

**Tipo de consulta:** `GET`

**Ejemplo de dirección completa** (con valores de ejemplo):

```
https://api.verifik.co/v2/co/runt/vehiculo?documentType=CC&documentNumber=1102378802&plate=OSG43H
```

**Parámetros en la dirección (después del `?`):**

| Nombre | Valor de ejemplo | Notas |
| --- | --- | --- |
| documentType | CC | (Required) Tipo de Documento. Valores permitidos son: CC, , CE, PA, RC, NIT. |
| documentNumber | 1102378802 |  |
| plate | OSG43H |  |

**Cabeceras habituales:**

| Nombre | Valor de ejemplo |
| --- | --- |
| Accept | application/json |

**Ejemplo con la herramienta `curl` (para quien lo pida tu equipo técnico):**

```bash
curl -X GET "https://api.verifik.co/v2/co/runt/vehiculo?documentType=CC&documentNumber=1102378802&plate=OSG43H" \
  -H "Accept: application/json"
```

**Ejemplos de respuesta que guarda Postman:**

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

## 51. Información de Vehículo por Placa y Número de Documento

**Ubicación en la colección:** v2 › co › runt › vehicle-by-plate › Información de Vehículo por Placa y Número de Documento

**Qué hace (resumen):**

La API de Información de Vehículo te permite obtener información detallada sobre un vehículo en Colombia al proporcionar su número de placa y el número de documento de su propietario. Con esta API, puedes acceder a información como la marca, modelo, color y datos técnicos del vehículo. Además, puedes obtener datos sobre el historial de seguros del vehículo, incluyendo el SOAT y pólizas de responsabilidad civil, así como inspecciones técnicas y garantías.

Esta API proporciona un recurso valioso para empresas e individuos que buscan acceder a información precisa y actualizada sobre vehículos en Colombia.

**Tipo de consulta:** `GET`

**Ejemplo de dirección completa** (con valores de ejemplo):

```
https://api.verifik.co/v2/co/runt/vehicle-by-plate?documentType=CC&documentNumber=1018462413&plate=CCL040
```

**Parámetros en la dirección (después del `?`):**

| Nombre | Valor de ejemplo | Notas |
| --- | --- | --- |
| documentType | CC |  |
| documentNumber | 1018462413 |  |
| plate | CCL040 |  |

**Cabeceras habituales:**

| Nombre | Valor de ejemplo |
| --- | --- |
| Accept | application/json |

**Ejemplo con la herramienta `curl` (para quien lo pida tu equipo técnico):**

```bash
curl -X GET "https://api.verifik.co/v2/co/runt/vehicle-by-plate?documentType=CC&documentNumber=1018462413&plate=CCL040" \
  -H "Accept: application/json"
```

**Ejemplos de respuesta que guarda Postman:**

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

## 52. Información de Vehículo por Placa y Número de Documento Simplificada

**Ubicación en la colección:** v2 › co › runt › vehicle-by-plate-simplified › Información de Vehículo por Placa y Número de Documento Simplificada

**Qué hace (resumen):**

La API de Información de Vehículo te permite obtener información detallada sobre un vehículo en Colombia al proporcionar su número de placa y el número de documento de su propietario. Con esta API, puedes acceder a información como la marca, modelo, color y datos técnicos del vehículo. Además, puedes obtener datos sobre el historial de seguros del vehículo, incluyendo el SOAT y pólizas de responsabilidad civil, así como inspecciones técnicas y garantías.

Esta API proporciona un recurso valioso para empresas e individuos que buscan acceder a información precisa y actualizada sobre vehículos en Colombia.

**Tipo de consulta:** `GET`

**Ejemplo de dirección completa** (con valores de ejemplo):

```
https://api.verifik.co/v2/co/runt/vehicle-by-plate-simplified?documentType=NIT&documentNumber=890903938&plate=NFQ486
```

**Parámetros en la dirección (después del `?`):**

| Nombre | Valor de ejemplo | Notas |
| --- | --- | --- |
| documentType | NIT | (Required) Tipo de Documento. Valores permitidos son: CC, CE, PA, RC, NIT. |
| documentNumber | 890903938 | (Required) Número de documento del propietario del vehículo, sin espacios ni puntos |
| plate | NFQ486 | (Required) Placa del vehículo a consultar. |

**Cabeceras habituales:**

| Nombre | Valor de ejemplo |
| --- | --- |
| Accept | application/json |

**Ejemplo con la herramienta `curl` (para quien lo pida tu equipo técnico):**

```bash
curl -X GET "https://api.verifik.co/v2/co/runt/vehicle-by-plate-simplified?documentType=NIT&documentNumber=890903938&plate=NFQ486" \
  -H "Accept: application/json"
```

**Ejemplos de respuesta que guarda Postman:**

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

## 53. Información de Vehículo por Número de VIN

**Ubicación en la colección:** v2 › co › runt › vehicle-by-vin › Información de Vehículo por Número de VIN

**Qué hace (resumen):**

La API de Información de Vehículo de Verifik te permite obtener detalles sobre un vehículo registrado en Colombia mediante su VIN (Número de Identificación del Vehículo). Esta API proporciona información como el estado del vehículo, tipo de servicio, clase del vehículo, marca, modelo, color y especificaciones técnicas como peso y número de asientos. Además, esta API proporciona información sobre pólizas de seguros y registros de inspección del vehículo.

Para utilizar esta API, simplemente proporciona el VIN del vehículo como parámetro y la API devolverá una respuesta JSON con los detalles del vehículo.

**Tipo de consulta:** `GET`

**Ejemplo de dirección completa** (con valores de ejemplo):

```
https://api.verifik.co/v2/co/runt/vehicle-by-vin?vin=VR3KBDGH5TS001559
```

**Parámetros en la dirección (después del `?`):**

| Nombre | Valor de ejemplo | Notas |
| --- | --- | --- |
| vin | VR3KBDGH5TS001559 | (Required) VIN unico del vehículo a consultar. |

**Cabeceras habituales:**

| Nombre | Valor de ejemplo |
| --- | --- |
| Accept | application/json |

**Ejemplo con la herramienta `curl` (para quien lo pida tu equipo técnico):**

```bash
curl -X GET "https://api.verifik.co/v2/co/runt/vehicle-by-vin?vin=VR3KBDGH5TS001559" \
  -H "Accept: application/json"
```

**Ejemplos de respuesta que guarda Postman:**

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

## 54. Vehículo por Placa

**Ubicación en la colección:** v2 › co › runt › full vehicle by plate › Vehículo por Placa

**Qué hace (resumen):**

La API de Información de Vehículo te permite obtener información detallada sobre un vehículo en Colombia al proporcionar su número de placa y el número de documento de su propietario. Con esta API, puedes acceder a información como la marca, modelo, color y datos técnicos del vehículo. Además, puedes obtener datos sobre el historial de seguros del vehículo, incluyendo el SOAT y pólizas de responsabilidad civil, así como inspecciones técnicas y garantías.

Esta API proporciona un recurso valioso para empresas e individuos que buscan acceder a información precisa y actualizada sobre vehículos en Colombia.

**Tipo de consulta:** `GET`

**Ejemplo de dirección completa** (con valores de ejemplo):

```
https://api.verifik.co/v2/co/runt/vehiculo-completo?plate=NQW621
```

**Parámetros en la dirección (después del `?`):**

| Nombre | Valor de ejemplo | Notas |
| --- | --- | --- |
| plate | NQW621 |  |

**Cabeceras habituales:**

| Nombre | Valor de ejemplo |
| --- | --- |
| Accept | application/json |

**Ejemplo con la herramienta `curl` (para quien lo pida tu equipo técnico):**

```bash
curl -X GET "https://api.verifik.co/v2/co/runt/vehiculo-completo?plate=NQW621" \
  -H "Accept: application/json"
```

**Ejemplos de respuesta que guarda Postman:**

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

## 55. Vehículo por Placa publico

**Ubicación en la colección:** v2 › co › runt › Vehículo por Placa publico

**Qué hace (resumen):**

La API de Información de Vehículo te permite obtener información detallada sobre un vehículo en Colombia al proporcionar su número de placa y el número de documento de su propietario. Con esta API, puedes acceder a información como la marca, modelo, color y datos técnicos del vehículo. Además, puedes obtener datos sobre el historial de seguros del vehículo, incluyendo el SOAT y pólizas de responsabilidad civil, así como inspecciones técnicas y garantías.

Esta API proporciona un recurso valioso para empresas e individuos que buscan acceder a información precisa y actualizada sobre vehículos en Colombia.

**Tipo de consulta:** `GET`

**Ejemplo de dirección completa** (con valores de ejemplo):

```
https://api.verifik.co/v2/co/public/vehicle?plate=CRL299
```

**Parámetros en la dirección (después del `?`):**

| Nombre | Valor de ejemplo | Notas |
| --- | --- | --- |
| plate | CRL299 |  |

**Cabeceras habituales:**

| Nombre | Valor de ejemplo |
| --- | --- |
| Accept | application/json |

**Ejemplo con la herramienta `curl` (para quien lo pida tu equipo técnico):**

```bash
curl -X GET "https://api.verifik.co/v2/co/public/vehicle?plate=CRL299" \
  -H "Accept: application/json"
```

**Ejemplos de respuesta que guarda Postman:**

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

## 56. Consultar Entrenamientos SISCONMP en Colombia

**Ubicación en la colección:** v2 › co › sisconmp › trainings › Consultar Entrenamientos SISCONMP en Colombia

**Qué hace (resumen):**

Esta API te permite consultar los entrenamientos registrados en el SISCONMP (Sistema de Control y Monitoreo de Personal) en Colombia. Simplemente proporciona el número y tipo de documento del participante para obtener información detallada sobre el entrenamiento realizado. La respuesta incluirá datos como el número de documento, tipo de documento, nombres y apellidos del participante, nombre de la institución educativa, nombre del entrenamiento, fechas de expedición y vencimiento, estado de la licencia, entre otros detalles relevantes.

Utiliza esta API para obtener información actualizada y verificada sobre los entrenamientos realizados en Colombia a través del SISCONMP.

**Tipo de consulta:** `GET`

**Ejemplo de dirección completa** (con valores de ejemplo):

```
https://api.verifik.co/v2/co/sisconmp/trainings?documentType=CC&documentNumber=3599676
```

**Parámetros en la dirección (después del `?`):**

| Nombre | Valor de ejemplo | Notas |
| --- | --- | --- |
| documentType | CC | (Required) Tipo de documento: Valores permitidos son: CC, , CE, PA, RC. |
| documentNumber | 3599676 | 79324123 |

**Cabeceras habituales:**

| Nombre | Valor de ejemplo |
| --- | --- |
| Accept | application/json |

**Ejemplo con la herramienta `curl` (para quien lo pida tu equipo técnico):**

```bash
curl -X GET "https://api.verifik.co/v2/co/sisconmp/trainings?documentType=CC&documentNumber=3599676" \
  -H "Accept: application/json"
```

**Ejemplos de respuesta que guarda Postman:**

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

## 57. Certificado de Registraduria

**Ubicación en la colección:** v2 › co › registraduría › certificado › Certificado de Registraduria

**Qué hace (resumen):**

El API Certificado de Registro proporciona una forma programática de verificar la validez de un documento de identidad colombiano y obtener el estado del certificado. Esta API utiliza el número de documento y la fecha para consultar la base de datos de la Registraduría Nacional del Estado Civil y devuelve una respuesta en formato JSON con el estado del certificado, cualquier notificación o excepción posible, y el archivo PDF del certificado codificado en base64.

Este API puede ser utilizado por instituciones, empresas o personas en Colombia que necesiten verificar la autenticidad de un documento de identidad colombiano o certificado.

**Tipo de consulta:** `GET`

**Ejemplo de dirección completa** (con valores de ejemplo):

```
https://api.verifik.co/v2/co/registraduria/certificado?documentNumber=112132966&date=16/07/2007
```

**Parámetros en la dirección (después del `?`):**

| Nombre | Valor de ejemplo | Notas |
| --- | --- | --- |
| documentNumber | 112132966 | (Required) Número de documento de la persona a consultar, sin espacios ni puntos. |
| date | 16/07/2007 | (Required) Fecha de expedición de la cedula a consultar. Formato DD/MM/YYYY (día/mes/año). |
| date | 12/05/1977 | Formato DD/MM/YYYY (día/mes/año). |
| documentNumber | 77006438 |  |

**Cabeceras habituales:**

| Nombre | Valor de ejemplo |
| --- | --- |
| Accept | application/json |

**Ejemplo con la herramienta `curl` (para quien lo pida tu equipo técnico):**

```bash
curl -X GET "https://api.verifik.co/v2/co/registraduria/certificado?documentNumber=112132966&date=16/07/2007" \
  -H "Accept: application/json"
```

**Ejemplos de respuesta que guarda Postman:**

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

## 58. Información de Votación para Ciudadanos Colombianos

**Ubicación en la colección:** v2 › co › registraduria › votacion › Información de Votación para Ciudadanos Colombianos

**Qué hace (resumen):**

Este API te permite obtener información de votación para ciudadanos colombianos de la Registraduría Nacional del Estado Civil. Al proporcionar el número de documento del ciudadano, puedes acceder a detalles como la dirección, departamento, municipio, mesa de votación y puesto de votación.

Utiliza esta API para integrar sin problemas información electoral en tus aplicaciones o servicios.

**Tipo de consulta:** `GET`

**Ejemplo de dirección completa** (con valores de ejemplo):

```
https://api.verifik.co/v2/co/registraduria/votacion?documentNumber=1010103248
```

**Parámetros en la dirección (después del `?`):**

| Nombre | Valor de ejemplo | Notas |
| --- | --- | --- |
| documentNumber | 1010103248 | (Required) Número de documento de la persona a consultar, sin espacios ni puntos. |

**Cabeceras habituales:**

| Nombre | Valor de ejemplo |
| --- | --- |
| Accept | application/json |

**Ejemplo con la herramienta `curl` (para quien lo pida tu equipo técnico):**

```bash
curl -X GET "https://api.verifik.co/v2/co/registraduria/votacion?documentNumber=1010103248" \
  -H "Accept: application/json"
```

**Ejemplos de respuesta que guarda Postman:**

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

## 59. registraduria votacion publico

**Ubicación en la colección:** v2 › co › registraduria › votacion › registraduria votacion publico

**Tipo de consulta:** `GET`

**Ejemplo de dirección completa** (con valores de ejemplo):

```
https://api.verifik.co/v2/co/public/registraduria/votacion?documentNumber=1058843805
```

**Parámetros en la dirección (después del `?`):**

| Nombre | Valor de ejemplo | Notas |
| --- | --- | --- |
| documentNumber | 1058843805 |  |

**Ejemplo con la herramienta `curl` (para quien lo pida tu equipo técnico):**

```bash
curl -X GET "https://api.verifik.co/v2/co/public/registraduria/votacion?documentNumber=1058843805"
```

**Ejemplos de respuesta que guarda Postman:**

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

## 60. API RUES V2

**Ubicación en la colección:** v2 › co › rues › API RUES V2

**Qué hace (resumen):**

El API RUES proporciona una forma de buscar información sobre empresas registradas en la Cámara de Comercio de Colombia. Al enviar una solicitud con el NIT (Número de Identificación Tributaria) de la empresa, el API devolverá información como el nombre de la empresa, dirección, número de teléfono, estado, ciudad, actividad principal y categoría de la licencia.

**Tipo de consulta:** `GET`

**Ejemplo de dirección completa** (con valores de ejemplo):

```
https://api.verifik.co/v2/co/rues?documentType=NIT&documentNumber=900265177
```

**Parámetros en la dirección (después del `?`):**

| Nombre | Valor de ejemplo | Notas |
| --- | --- | --- |
| documentType | NIT |  |
| documentNumber | 900265177 | 890700148 |

**Cabeceras habituales:**

| Nombre | Valor de ejemplo |
| --- | --- |
| Accept | application/json |

**Ejemplo con la herramienta `curl` (para quien lo pida tu equipo técnico):**

```bash
curl -X GET "https://api.verifik.co/v2/co/rues?documentType=NIT&documentNumber=900265177" \
  -H "Accept: application/json"
```

**Ejemplos de respuesta que guarda Postman:**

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

## 61. API RUES Completo V2

**Ubicación en la colección:** v2 › co › rues › API RUES Completo V2

**Qué hace (resumen):**

El API RUES proporciona una forma de buscar información sobre empresas registradas en la Cámara de Comercio de Colombia. Al enviar una solicitud con el NIT (Número de Identificación Tributaria) de la empresa, el API devolverá información como el nombre de la empresa, dirección, número de teléfono, estado, ciudad, actividad principal y categoría de la licencia.

**Tipo de consulta:** `GET`

**Ejemplo de dirección completa** (con valores de ejemplo):

```
https://api.verifik.co/v2/co/rues/complete?documentType=NIT&documentNumber=1121329661
```

**Parámetros en la dirección (después del `?`):**

| Nombre | Valor de ejemplo | Notas |
| --- | --- | --- |
| documentType | NIT |  |
| documentNumber | 1121329661 |  |

**Cabeceras habituales:**

| Nombre | Valor de ejemplo |
| --- | --- |
| Accept | application/json |

**Ejemplo con la herramienta `curl` (para quien lo pida tu equipo técnico):**

```bash
curl -X GET "https://api.verifik.co/v2/co/rues/complete?documentType=NIT&documentNumber=1121329661" \
  -H "Accept: application/json"
```

**Ejemplos de respuesta que guarda Postman:**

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

## 62. API RUES  V3

**Ubicación en la colección:** v2 › co › rues › API RUES  V3

**Qué hace (resumen):**

El API RUES proporciona una forma de buscar información sobre empresas registradas en la Cámara de Comercio de Colombia. Al enviar una solicitud con el NIT (Número de Identificación Tributaria) de la empresa, el API devolverá información como el nombre de la empresa, dirección, número de teléfono, estado, ciudad, actividad principal y categoría de la licencia.

**Tipo de consulta:** `GET`

**Ejemplo de dirección completa** (con valores de ejemplo):

```
https://api.verifik.co/v3/co/rues?documentType=NIT&documentNumber=900265177&category=RNT
```

**Parámetros en la dirección (después del `?`):**

| Nombre | Valor de ejemplo | Notas |
| --- | --- | --- |
| documentType | NIT |  |
| documentNumber | 900265177 |  |
| category | RNT |  |

**Cabeceras habituales:**

| Nombre | Valor de ejemplo |
| --- | --- |
| Accept | application/json |

**Ejemplo con la herramienta `curl` (para quien lo pida tu equipo técnico):**

```bash
curl -X GET "https://api.verifik.co/v3/co/rues?documentType=NIT&documentNumber=900265177&category=RNT" \
  -H "Accept: application/json"
```

**Ejemplos de respuesta que guarda Postman:**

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

## 63. API RUES Completo V3

**Ubicación en la colección:** v2 › co › rues › API RUES Completo V3

**Qué hace (resumen):**

El API RUES proporciona una forma de buscar información sobre empresas registradas en la Cámara de Comercio de Colombia. Al enviar una solicitud con el NIT (Número de Identificación Tributaria) de la empresa, el API devolverá información como el nombre de la empresa, dirección, número de teléfono, estado, ciudad, actividad principal y categoría de la licencia.

**Tipo de consulta:** `GET`

**Ejemplo de dirección completa** (con valores de ejemplo):

```
https://api.verifik.co/v3/co/rues-complete?documentType=NIT&documentNumber=900265177&category=RM
```

**Parámetros en la dirección (después del `?`):**

| Nombre | Valor de ejemplo | Notas |
| --- | --- | --- |
| documentType | NIT |  |
| documentNumber | 900265177 |  |
| category | RM |  |

**Cabeceras habituales:**

| Nombre | Valor de ejemplo |
| --- | --- |
| Accept | application/json |

**Ejemplo con la herramienta `curl` (para quien lo pida tu equipo técnico):**

```bash
curl -X GET "https://api.verifik.co/v3/co/rues-complete?documentType=NIT&documentNumber=900265177&category=RM" \
  -H "Accept: application/json"
```

**Ejemplos de respuesta que guarda Postman:**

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

## 64. Verificar Facturador Legal en la DIAN para Empresas Colombianas

**Ubicación en la colección:** v2 › co › company › dian › invoicer › Verificar Facturador Legal en la DIAN para Empresas Colombianas

**Qué hace (resumen):**

Esta API te permite verificar si una empresa está registrada en la DIAN (Dirección de Impuestos y Aduanas Nacionales) como facturador legal. Una respuesta exitosa indica que la empresa está registrada como tal.

**Tipo de consulta:** `GET`

**Ejemplo de dirección completa** (con valores de ejemplo):

```
https://api.verifik.co/v2/co/company/dian/invoicer?documentType=NIT&documentNumber=901708460
```

**Parámetros en la dirección (después del `?`):**

| Nombre | Valor de ejemplo | Notas |
| --- | --- | --- |
| documentType | NIT | (Required) Parámetro válido: NIT |
| documentNumber | 901708460 | (Required) NIT de la empresa, sin espacios, puntos y sin Número de verificación. |

**Cabeceras habituales:**

| Nombre | Valor de ejemplo |
| --- | --- |
| Accept | application/json |

**Ejemplo con la herramienta `curl` (para quien lo pida tu equipo técnico):**

```bash
curl -X GET "https://api.verifik.co/v2/co/company/dian/invoicer?documentType=NIT&documentNumber=901708460" \
  -H "Accept: application/json"
```

**Ejemplos de respuesta que guarda Postman:**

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

## 65. Verificación de Empresas Colombianas en la DIAN

**Ubicación en la colección:** v2 › co › company › dian › Verificación de Empresas Colombianas en la DIAN

**Qué hace (resumen):**

La API de Verificación de Empresas DIAN de Colombia te permite verificar el estado de registro e información de empresas colombianas registradas en la DIAN (Dirección de Impuestos y Aduanas Nacionales). Simplemente proporciona el NIT (Número de Identificación Tributaria) y el tipo de documento, y la API devolverá la fecha de registro, estado y nombre o razón social de la empresa.

**Tipo de consulta:** `GET`

**Ejemplo de dirección completa** (con valores de ejemplo):

```
https://api.verifik.co/v2/co/company/dian?documentType=NIT&documentNumber=80086615
```

**Parámetros en la dirección (después del `?`):**

| Nombre | Valor de ejemplo | Notas |
| --- | --- | --- |
| documentType | NIT | (Required) Parámetro válido: NIT |
| documentNumber | 80086615 | (Required) NIT de la empresa, sin espacios, puntos y sin Número de verificación. |

**Cabeceras habituales:**

| Nombre | Valor de ejemplo |
| --- | --- |
| Accept | application/json |

**Ejemplo con la herramienta `curl` (para quien lo pida tu equipo técnico):**

```bash
curl -X GET "https://api.verifik.co/v2/co/company/dian?documentType=NIT&documentNumber=80086615" \
  -H "Accept: application/json"
```

**Ejemplos de respuesta que guarda Postman:**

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

## 66. Verificación del Estado Militar en Colombia

**Ubicación en la colección:** v2 › co › situacion-militar › Verificación del Estado Militar en Colombia

**Qué hace (resumen):**

El API de Verificación del Estado Militar en Colombia permite a los desarrolladores integrar la verificación del estado militar en sus aplicaciones. Con esta API, los usuarios pueden proporcionar un número de identificación nacional colombiano y su tipo, y recibir una respuesta que indique el estado militar actual de la persona, incluyendo su rango y la oficina militar de distrito.

Esta API puede ser útil para agencias gubernamentales, empleadores u cualquier organización que necesite verificar el estado militar de una persona en Colombia.

**Tipo de consulta:** `GET`

**Ejemplo de dirección completa** (con valores de ejemplo):

```
https://api.verifik.co/v2/co/situacion-militar?documentType=CC&documentNumber=1121329661
```

**Parámetros en la dirección (después del `?`):**

| Nombre | Valor de ejemplo | Notas |
| --- | --- | --- |
| documentType | CC | (Required) Tipo de documento. Parámetro permitido: CC, . |
| documentNumber | 1121329661 | (Required) Número de documento a consultar, sin espacios ni puntos. |

**Cabeceras habituales:**

| Nombre | Valor de ejemplo |
| --- | --- |
| Accept | application/json |

**Ejemplo con la herramienta `curl` (para quien lo pida tu equipo técnico):**

```bash
curl -X GET "https://api.verifik.co/v2/co/situacion-militar?documentType=CC&documentNumber=1121329661" \
  -H "Accept: application/json"
```

**Ejemplos de respuesta que guarda Postman:**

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

## 67. Afiliaciones Colombianas

**Ubicación en la colección:** v2 › co › afiliaciones › Afiliaciones Colombianas

**Qué hace (resumen):**

La API Verificar Afiliaciones Colombianas proporcionada por Verifik.co permite a los usuarios obtener información relacionada con las afiliaciones de una persona a diversas entidades en Colombia.

Esta API recibe parámetros como el tipo de documento, el número de documento y la fecha, y devuelve una respuesta en formato JSON que contiene datos sobre la información personal de la persona, sus afiliaciones a EPS (proveedor de servicios de salud), ARL (seguro de riesgos laborales), AP (fondo de pensiones), caja de compensación y cesantías (fondo de desempleo).

Esta API es especialmente útil para empresas y organizaciones que necesitan verificar las afiliaciones de una persona en Colombia para diversos fines, como empleo o elegibilidad para beneficios.

**Tipo de consulta:** `GET`

**Ejemplo de dirección completa** (con valores de ejemplo):

```
https://api.verifik.co/v2/co/afiliaciones?documentType=CC&documentNumber=1121329662&date=16/07/2007
```

**Parámetros en la dirección (después del `?`):**

| Nombre | Valor de ejemplo | Notas |
| --- | --- | --- |
| documentType | CC | (Required) Tipo de documento. Parámetros válidos: CC, PA, CE, PEP, . |
| documentNumber | 1121329662 | (Required) Número de documento de la persona a consultar, sin espacios ni puntos. |
| date | 16/07/2007 | (Required) Fecha de expedición del documento. Formato DD/MM/YYYY (día/mes/año). |

**Cabeceras habituales:**

| Nombre | Valor de ejemplo |
| --- | --- |
| Accept | application/json |

**Ejemplo con la herramienta `curl` (para quien lo pida tu equipo técnico):**

```bash
curl -X GET "https://api.verifik.co/v2/co/afiliaciones?documentType=CC&documentNumber=1121329662&date=16/07/2007" \
  -H "Accept: application/json"
```

**Ejemplos de respuesta que guarda Postman:**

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

## 68. API de Elegibilidad para Trabajos de Altura

**Ubicación en la colección:** v2 › co › ministerio-de-trabajo › certificados › API de Elegibilidad para Trabajos de Altura

**Qué hace (resumen):**

La API de Elegibilidad para Trabajos de Altura te permite verificar si un ciudadano es elegible para trabajar en empleos que requieren estar en áreas de alta altitud. Esta API devuelve una lista de cursos que el ciudadano ha realizado relacionados con el trabajo en áreas de alta altitud, así como las instituciones que proporcionaron dichos cursos.

**Tipo de consulta:** `GET`

**Ejemplo de dirección completa** (con valores de ejemplo):

```
https://api.verifik.co/v2/co/ministerio-de-trabajo/certificados?documentType=CC&documentNumber=1057582023
```

**Parámetros en la dirección (después del `?`):**

| Nombre | Valor de ejemplo | Notas |
| --- | --- | --- |
| documentType | CC | (Required) Tipo de documento. Parámetros válidos: CC, , CE. |
| documentNumber | 1057582023 |  |

**Cabeceras habituales:**

| Nombre | Valor de ejemplo |
| --- | --- |
| Accept | application/json |

**Ejemplo con la herramienta `curl` (para quien lo pida tu equipo técnico):**

```bash
curl -X GET "https://api.verifik.co/v2/co/ministerio-de-trabajo/certificados?documentType=CC&documentNumber=1057582023" \
  -H "Accept: application/json"
```

**Ejemplos de respuesta que guarda Postman:**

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

**Ubicación en la colección:** v2 › co › sisben › sisben

**Qué hace (resumen):**

La API de Certificados del SENA permite a los desarrolladores acceder a los datos de certificación de personas que han completado cursos con el Servicio Nacional de Aprendizaje (SENA), una institución colombiana que ofrece formación y educación técnica. Al proporcionar parámetros como el tipo de documento y el número de la persona, la API devuelve una respuesta en formato JSON que incluye información sobre el título, tipo, programa, fecha de certificación y enlace de descarga de cada certificado obtenido por la persona.

Esta API se puede utilizar para automatizar procesos de verificación de certificados o para crear aplicaciones personalizadas de gestión de certificados.

**Tipo de consulta:** `GET`

**Ejemplo de dirección completa** (con valores de ejemplo):

```
https://api.verifik.co/v2/co/sisben?documentType=CC&documentNumber=1121329661
```

**Parámetros en la dirección (después del `?`):**

| Nombre | Valor de ejemplo | Notas |
| --- | --- | --- |
| documentType | CC | (Required) Tipo de documento. Parámetros válidos: CC, , CE, PA, RC, PEP.  |
| documentNumber | 1121329661 | (Required) Número de documento de la persona a consultar, sin espacios ni puntos. |

**Cabeceras habituales:**

| Nombre | Valor de ejemplo |
| --- | --- |
| Accept | application/json |

**Ejemplo con la herramienta `curl` (para quien lo pida tu equipo técnico):**

```bash
curl -X GET "https://api.verifik.co/v2/co/sisben?documentType=CC&documentNumber=1121329661" \
  -H "Accept: application/json"
```

**Ejemplos de respuesta que guarda Postman:**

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

## 70. inpec

**Ubicación en la colección:** v2 › co › inpec › inpec

**Qué hace (resumen):**

La API de Certificados del SENA permite a los desarrolladores acceder a los datos de certificación de personas que han completado cursos con el Servicio Nacional de Aprendizaje (SENA), una institución colombiana que ofrece formación y educación técnica. Al proporcionar parámetros como el tipo de documento y el número de la persona, la API devuelve una respuesta en formato JSON que incluye información sobre el título, tipo, programa, fecha de certificación y enlace de descarga de cada certificado obtenido por la persona.

Esta API se puede utilizar para automatizar procesos de verificación de certificados o para crear aplicaciones personalizadas de gestión de certificados.

**Tipo de consulta:** `GET`

**Ejemplo de dirección completa** (con valores de ejemplo):

```
https://api.verifik.co/v2/co/inpec?documentType=CC&documentNumber=80086615&firstSurname=MURCIA
```

**Parámetros en la dirección (después del `?`):**

| Nombre | Valor de ejemplo | Notas |
| --- | --- | --- |
| documentType | CC | (Required) Tipo de documento. Parámetros válidos: CC, , CE, PA, RC, PEP.  |
| documentNumber | 80086615 | (Required) Número de documento de la persona a consultar, sin espacios ni puntos. |
| firstSurname | MURCIA |  |

**Cabeceras habituales:**

| Nombre | Valor de ejemplo |
| --- | --- |
| Accept | application/json |

**Ejemplo con la herramienta `curl` (para quien lo pida tu equipo técnico):**

```bash
curl -X GET "https://api.verifik.co/v2/co/inpec?documentType=CC&documentNumber=80086615&firstSurname=MURCIA" \
  -H "Accept: application/json"
```

**Ejemplos de respuesta que guarda Postman:**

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

**Ubicación en la colección:** v2 › co › SIGEP › SIGEP

**Qué hace (resumen):**

La API de Certificados del SENA permite a los desarrolladores acceder a los datos de certificación de personas que han completado cursos con el Servicio Nacional de Aprendizaje (SENA), una institución colombiana que ofrece formación y educación técnica. Al proporcionar parámetros como el tipo de documento y el número de la persona, la API devuelve una respuesta en formato JSON que incluye información sobre el título, tipo, programa, fecha de certificación y enlace de descarga de cada certificado obtenido por la persona.

Esta API se puede utilizar para automatizar procesos de verificación de certificados o para crear aplicaciones personalizadas de gestión de certificados.

**Tipo de consulta:** `GET`

**Ejemplo de dirección completa** (con valores de ejemplo):

```
https://api.verifik.co/v2/co/sigep/number?documentType=CC&documentNumber=7702040
```

**Parámetros en la dirección (después del `?`):**

| Nombre | Valor de ejemplo | Notas |
| --- | --- | --- |
| documentType | CC | (Required) Tipo de documento. Parámetros válidos: CC, , CE, PA, RC, PEP.  |
| documentNumber | 7702040 | (Required) Número de documento de la persona a consultar, sin espacios ni puntos. |

**Cabeceras habituales:**

| Nombre | Valor de ejemplo |
| --- | --- |
| Accept | application/json |

**Ejemplo con la herramienta `curl` (para quien lo pida tu equipo técnico):**

```bash
curl -X GET "https://api.verifik.co/v2/co/sigep/number?documentType=CC&documentNumber=7702040" \
  -H "Accept: application/json"
```

**Ejemplos de respuesta que guarda Postman:**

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

**Ubicación en la colección:** v2 › co › SIGEP › SIGEP by name

**Qué hace (resumen):**

La API de Certificados del SENA permite a los desarrolladores acceder a los datos de certificación de personas que han completado cursos con el Servicio Nacional de Aprendizaje (SENA), una institución colombiana que ofrece formación y educación técnica. Al proporcionar parámetros como el tipo de documento y el número de la persona, la API devuelve una respuesta en formato JSON que incluye información sobre el título, tipo, programa, fecha de certificación y enlace de descarga de cada certificado obtenido por la persona.

Esta API se puede utilizar para automatizar procesos de verificación de certificados o para crear aplicaciones personalizadas de gestión de certificados.

**Tipo de consulta:** `GET`

**Ejemplo de dirección completa** (con valores de ejemplo):

```
https://api.verifik.co/v2/co/sigep/name?fullName=URIEL ALFREDO PRIETO ATUESTA
```

**Parámetros en la dirección (después del `?`):**

| Nombre | Valor de ejemplo | Notas |
| --- | --- | --- |
| fullName | URIEL ALFREDO PRIETO ATUESTA | (Required) Número de documento de la persona a consultar, sin espacios ni puntos. |

**Cabeceras habituales:**

| Nombre | Valor de ejemplo |
| --- | --- |
| Accept | application/json |

**Ejemplo con la herramienta `curl` (para quien lo pida tu equipo técnico):**

```bash
curl -X GET "https://api.verifik.co/v2/co/sigep/name?fullName=URIEL ALFREDO PRIETO ATUESTA" \
  -H "Accept: application/json"
```

**Ejemplos de respuesta que guarda Postman:**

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

## 73. Certificados del SENA

**Ubicación en la colección:** v2 › co › sena › certificados › Certificados del SENA

**Qué hace (resumen):**

La API de Certificados del SENA permite a los desarrolladores acceder a los datos de certificación de personas que han completado cursos con el Servicio Nacional de Aprendizaje (SENA), una institución colombiana que ofrece formación y educación técnica. Al proporcionar parámetros como el tipo de documento y el número de la persona, la API devuelve una respuesta en formato JSON que incluye información sobre el título, tipo, programa, fecha de certificación y enlace de descarga de cada certificado obtenido por la persona.

Esta API se puede utilizar para automatizar procesos de verificación de certificados o para crear aplicaciones personalizadas de gestión de certificados.

**Tipo de consulta:** `GET`

**Ejemplo de dirección completa** (con valores de ejemplo):

```
https://api.verifik.co/v2/co/sena/certificados?documentType=CC&documentNumber=1121329661
```

**Parámetros en la dirección (después del `?`):**

| Nombre | Valor de ejemplo | Notas |
| --- | --- | --- |
| documentType | CC | (Required) Tipo de documento. Parámetros válidos: CC, , CE, PA, RC, PEP.  |
| documentNumber | 1121329661 | (Required) Número de documento de la persona a consultar, sin espacios ni puntos. |

**Cabeceras habituales:**

| Nombre | Valor de ejemplo |
| --- | --- |
| Accept | application/json |

**Ejemplo con la herramienta `curl` (para quien lo pida tu equipo técnico):**

```bash
curl -X GET "https://api.verifik.co/v2/co/sena/certificados?documentType=CC&documentNumber=1121329661" \
  -H "Accept: application/json"
```

**Ejemplos de respuesta que guarda Postman:**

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

## 74. API de Deudores Morosos

**Ubicación en la colección:** v2 › co › deudoresmorosos › API de Deudores Morosos

**Qué hace (resumen):**

La API de Deudores Morosos permite a los usuarios consultar el estado de sus deudas con el gobierno colombiano. Los usuarios pueden ingresar su NIT (Número de Identificación Tributaria) o número de identificación ciudadana para obtener información sobre cualquier deuda pendiente, incluyendo el tipo de deuda, objeto de la deuda, año, periodo y fecha.

**Tipo de consulta:** `GET`

**Ejemplo de dirección completa** (con valores de ejemplo):

```
https://api.verifik.co/v2/co/deudoresmorosos?documentType=NIT&documentNumber=800096561
```

**Parámetros en la dirección (después del `?`):**

| Nombre | Valor de ejemplo | Notas |
| --- | --- | --- |
| documentType | NIT | (Required) Tipo de documento a consultar, valores permitidos: CC, , NIT, CE. |
| documentNumber | 800096561 | (Required) Número de documento de la persona o empresa a consultar, sin espacios ni puntos y en caso de ser empresa sin código de verificación. |

**Cabeceras habituales:**

| Nombre | Valor de ejemplo |
| --- | --- |
| Accept | application/json |

**Ejemplo con la herramienta `curl` (para quien lo pida tu equipo técnico):**

```bash
curl -X GET "https://api.verifik.co/v2/co/deudoresmorosos?documentType=NIT&documentNumber=800096561" \
  -H "Accept: application/json"
```

**Ejemplos de respuesta que guarda Postman:**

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

## 75. Personas Expuestas Políticamente en Colombia

**Ubicación en la colección:** v2 › co › politically-exposed-persons › Personas Expuestas Políticamente en Colombia

**Qué hace (resumen):**

La API de Verificación de Personas Expuestas Políticamente (PEP) en Colombia permite verificar si una persona está designada como una persona expuesta políticamente en Colombia.

Las PEP son individuos que ocupan o han ocupado cargos o funciones públicas destacadas y pueden representar un mayor riesgo de corrupción o lavado de dinero.

Esta API proporciona información como el nombre completo de la persona, número de documento, nombre de la entidad, cargo designado y fechas de desvinculación y vinculación. Ten en cuenta que este servicio solo está disponible para personas colombianas.

**Tipo de consulta:** `GET`

**Ejemplo de dirección completa** (con valores de ejemplo):

```
https://api.verifik.co/v2/co/politically-exposed-persons?documentType=CC&documentNumber=208079
```

**Parámetros en la dirección (después del `?`):**

| Nombre | Valor de ejemplo | Notas |
| --- | --- | --- |
| documentType | CC |  |
| documentNumber | 208079 | (Required) Número de documento de la persona a consultar, sin espacios ni puntos. |

**Cabeceras habituales:**

| Nombre | Valor de ejemplo |
| --- | --- |
| Accept | application/json |

**Ejemplo con la herramienta `curl` (para quien lo pida tu equipo técnico):**

```bash
curl -X GET "https://api.verifik.co/v2/co/politically-exposed-persons?documentType=CC&documentNumber=208079" \
  -H "Accept: application/json"
```

**Ejemplos de respuesta que guarda Postman:**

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

## 76. API Verifik Pico y Placa para Bogotá

**Ubicación en la colección:** v2 › co › bogota › API Verifik Pico y Placa para Bogotá

**Qué hace (resumen):**

La API Verifik Pico y Placa para Bogotá proporciona información en tiempo real sobre el horario de Pico y Placa para vehículos registrados en Bogotá, Colombia. Pico y Placa es una política de restricción de tráfico que limita la circulación de vehículos según el último dígito de la placa. Esta API permite a los desarrolladores consultar el horario de Pico y Placa para una determinada placa de vehículo y obtener información sobre excepciones o condiciones especiales que puedan aplicarse.

Ten en cuenta que este servicio solo funciona para vehículos registrados en Bogotá y está destinado únicamente con fines informativos.

**Tipo de consulta:** `GET`

**Ejemplo de dirección completa** (con valores de ejemplo):

```
https://api.verifik.co/v2/co/vehiculo/pico-y-placa?plate=BJO582
```

**Parámetros en la dirección (después del `?`):**

| Nombre | Valor de ejemplo | Notas |
| --- | --- | --- |
| plate | BJO582 | (Required) Número de placa a consultar, sin espacios ni puntos. |
| city | BOGOTA |  |
| serviceType | PARTICULARES |  |

**Cabeceras habituales:**

| Nombre | Valor de ejemplo |
| --- | --- |
| Accept | application/json |

**Ejemplo con la herramienta `curl` (para quien lo pida tu equipo técnico):**

```bash
curl -X GET "https://api.verifik.co/v2/co/vehiculo/pico-y-placa?plate=BJO582" \
  -H "Accept: application/json"
```

**Ejemplos de respuesta que guarda Postman:**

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

## 77. API Verifik Conductores Taxi plate

**Ubicación en la colección:** v2 › co › bogota › API Verifik Conductores Taxi plate

**Qué hace (resumen):**

La API Verifik Pico y Placa para Bogotá proporciona información en tiempo real sobre el horario de Pico y Placa para vehículos registrados en Bogotá, Colombia. Pico y Placa es una política de restricción de tráfico que limita la circulación de vehículos según el último dígito de la placa. Esta API permite a los desarrolladores consultar el horario de Pico y Placa para una determinada placa de vehículo y obtener información sobre excepciones o condiciones especiales que puedan aplicarse.

Ten en cuenta que este servicio solo funciona para vehículos registrados en Bogotá y está destinado únicamente con fines informativos.

**Tipo de consulta:** `GET`

**Ejemplo de dirección completa** (con valores de ejemplo):

```
https://api.verifik.co/v2/co/bogota/taxi-drivers/plate/LSZ913
```

**Cabeceras habituales:**

| Nombre | Valor de ejemplo |
| --- | --- |
| Accept | application/json |

**Ejemplo con la herramienta `curl` (para quien lo pida tu equipo técnico):**

```bash
curl -X GET "https://api.verifik.co/v2/co/bogota/taxi-drivers/plate/LSZ913" \
  -H "Accept: application/json"
```

**Ejemplos de respuesta que guarda Postman:**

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

## 78. API Verifik Conductores arjeta

**Ubicación en la colección:** v2 › co › bogota › API Verifik Conductores arjeta

**Qué hace (resumen):**

La API Verifik Pico y Placa para Bogotá proporciona información en tiempo real sobre el horario de Pico y Placa para vehículos registrados en Bogotá, Colombia. Pico y Placa es una política de restricción de tráfico que limita la circulación de vehículos según el último dígito de la placa. Esta API permite a los desarrolladores consultar el horario de Pico y Placa para una determinada placa de vehículo y obtener información sobre excepciones o condiciones especiales que puedan aplicarse.

Ten en cuenta que este servicio solo funciona para vehículos registrados en Bogotá y está destinado únicamente con fines informativos.

**Tipo de consulta:** `GET`

**Ejemplo de dirección completa** (con valores de ejemplo):

```
https://api.verifik.co/v2/co/bogota/taxi-drivers/card/300283
```

**Cabeceras habituales:**

| Nombre | Valor de ejemplo |
| --- | --- |
| Accept | application/json |

**Ejemplo con la herramienta `curl` (para quien lo pida tu equipo técnico):**

```bash
curl -X GET "https://api.verifik.co/v2/co/bogota/taxi-drivers/card/300283" \
  -H "Accept: application/json"
```

**Ejemplos de respuesta que guarda Postman:**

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

## 79. impuestos vehiculo bogota

**Ubicación en la colección:** v2 › co › bogota › impuestos vehiculo bogota

**Tipo de consulta:** `GET`

**Ejemplo de dirección completa** (con valores de ejemplo):

```
https://api.verifik.co/v2/co/bogota/vehicle/tax?documentType=CC&documentNumber=1019005801&plate=JMU866
```

**Parámetros en la dirección (después del `?`):**

| Nombre | Valor de ejemplo | Notas |
| --- | --- | --- |
| documentType | CC |  |
| documentNumber | 1019005801 | CON DEUDA |
| plate | JMU866 | CON DEUDA |
| documentNumber | 79611422 | SIN DEUDA |
| plate | UGK190 | SIN DEUDA |
| documentNumber | 860059294 | fiduciaria |
| plate | HVL031 | fiduciaria |

**Ejemplo con la herramienta `curl` (para quien lo pida tu equipo técnico):**

```bash
curl -X GET "https://api.verifik.co/v2/co/bogota/vehicle/tax?documentType=CC&documentNumber=1019005801&plate=JMU866"
```

**Ejemplos de respuesta que guarda Postman:**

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

## 80. CONSULTA ACCIDENTALIDAD EN BOGOTÁ

**Ubicación en la colección:** v2 › co › bogota › CONSULTA ACCIDENTALIDAD EN BOGOTÁ

**Tipo de consulta:** `GET`

**Ejemplo de dirección completa** (con valores de ejemplo):

```
https://api.verifik.co/v2/co/bogota/vehicle/accidentality?plate=BRH797
```

**Parámetros en la dirección (después del `?`):**

| Nombre | Valor de ejemplo | Notas |
| --- | --- | --- |
| plate | BRH797 |  |

**Ejemplo con la herramienta `curl` (para quien lo pida tu equipo técnico):**

```bash
curl -X GET "https://api.verifik.co/v2/co/bogota/vehicle/accidentality?plate=BRH797"
```

**Ejemplos de respuesta que guarda Postman:**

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

## 81. BOGOTÁ multas

**Ubicación en la colección:** v2 › co › bogota › BOGOTÁ multas

**Tipo de consulta:** `GET`

**Ejemplo de dirección completa** (con valores de ejemplo):

```
https://api.verifik.co/v2/co/bogota/vehicle/fines?plate=BWX999
```

**Parámetros en la dirección (después del `?`):**

| Nombre | Valor de ejemplo | Notas |
| --- | --- | --- |
| plate | BWX999 |  |

**Ejemplo con la herramienta `curl` (para quien lo pida tu equipo técnico):**

```bash
curl -X GET "https://api.verifik.co/v2/co/bogota/vehicle/fines?plate=BWX999"
```

**Ejemplos de respuesta que guarda Postman:**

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

## 82. Medellin multas

**Ubicación en la colección:** v2 › co › medellin › Medellin multas

**Tipo de consulta:** `GET`

**Ejemplo de dirección completa** (con valores de ejemplo):

```
https://api.verifik.co/v2/co/medellin/vehicle/fines?plate=MOR050
```

**Parámetros en la dirección (después del `?`):**

| Nombre | Valor de ejemplo | Notas |
| --- | --- | --- |
| plate | MOR050 |  |

**Ejemplo con la herramienta `curl` (para quien lo pida tu equipo técnico):**

```bash
curl -X GET "https://api.verifik.co/v2/co/medellin/vehicle/fines?plate=MOR050"
```

**Ejemplos de respuesta que guarda Postman:**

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

## 83. RETHUS  Medicos Colombiano

**Ubicación en la colección:** v2 › co › rethus › RETHUS  Medicos Colombiano

**Qué hace (resumen):**

Esta API te permite verificar la autenticidad de una cédula colombiana (ID) y obtener información de la base de datos del Registro Único Nacional del Talento Humano en Salud (RETHUS). Con el tipo y número de documento proporcionados, se obtiene el nombre completo, estado RETHUS y datos académicos y de SSO si están disponibles. Los datos del RETHUS incluyen información sobre los títulos académicos del profesional de la salud y la afiliación a la Seguridad Social, incluyendo beneficios y modalidades.

**Tipo de consulta:** `GET`

**Ejemplo de dirección completa** (con valores de ejemplo):

```
https://api.verifik.co/v2/co/cedula/rethus?documentType=CC&documentNumber=1032386359
```

**Parámetros en la dirección (después del `?`):**

| Nombre | Valor de ejemplo | Notas |
| --- | --- | --- |
| documentType | CC | (Required) Tipo de documento. Parámetro válido: CC. |
| documentNumber | 1032386359 | 1032386359 |

**Cabeceras habituales:**

| Nombre | Valor de ejemplo |
| --- | --- |
| Accept | application/json |

**Ejemplo con la herramienta `curl` (para quien lo pida tu equipo técnico):**

```bash
curl -X GET "https://api.verifik.co/v2/co/cedula/rethus?documentType=CC&documentNumber=1032386359" \
  -H "Accept: application/json"
```

**Ejemplos de respuesta que guarda Postman:**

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
