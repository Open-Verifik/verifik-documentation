# Perú — API pública Verifik

> Endpoints de Perú, sin indexar. Solo URL directa.

> Canonical docs: https://docs.verifik.co/verifik-es/london-stock-exchange-integration/peru/
[English version](/london-stock-exchange-integration/peru/) · **Español** (esta página)

# Perú

## 108. Información de Vehículos en Perú

**Ubicación en la colección:** v2 › pe › vehículo › placa › Información de Vehículos en Perú

**Qué hace (resumen):**

La API de Información de Vehículos en Perú proporciona información detallada sobre los vehículos registrados en Perú basándose en su número de placa. La API devuelve información como la marca, modelo, año, números de serie del motor y chasis, capacidad de asientos y tipo de uso del vehículo.

**Tipo de consulta:** `GET`

**Ejemplo de dirección completa** (con valores de ejemplo):

```
https://api.verifik.co/v2/pe/vehiculo/placa?plate=AFJ286
```

**Parámetros en la dirección (después del `?`):**

| Nombre | Valor de ejemplo | Notas |
| --- | --- | --- |
| plate | AFJ286 | (Required) Número de placa a consultar, sin espacios ni puntos. |

**Cabeceras habituales:**

| Nombre | Valor de ejemplo |
| --- | --- |
| Accept | application/json |

**Ejemplo con la herramienta `curl` (para quien lo pida tu equipo técnico):**

```bash
curl -X GET "https://api.verifik.co/v2/pe/vehiculo/placa?plate=AFJ286" \
  -H "Accept: application/json"
```

**Ejemplos de respuesta que guarda Postman:**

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

## 109. Información de Seguros de Vehículos en Perú

**Ubicación en la colección:** v2 › pe › vehículo › soat › Información de Seguros de Vehículos en Perú

**Qué hace (resumen):**

Esta API proporciona información sobre el estado de seguro de un vehículo en Perú. La respuesta incluye el nombre de la compañía de seguros, las fechas de inicio y fin de la póliza, el número de placa del vehículo, el número de póliza, el tipo de uso, la clase del vehículo y el estado de la póliza.

**Tipo de consulta:** `GET`

**Ejemplo de dirección completa** (con valores de ejemplo):

```
https://api.verifik.co/v2/pe/vehiculo/soat?plate=AFJ289
```

**Parámetros en la dirección (después del `?`):**

| Nombre | Valor de ejemplo | Notas |
| --- | --- | --- |
| plate | AFJ289 | (Required) Número de placa a consultar, sin espacios ni puntos. |

**Cabeceras habituales:**

| Nombre | Valor de ejemplo |
| --- | --- |
| Accept | application/json |

**Ejemplo con la herramienta `curl` (para quien lo pida tu equipo técnico):**

```bash
curl -X GET "https://api.verifik.co/v2/pe/vehiculo/soat?plate=AFJ289" \
  -H "Accept: application/json"
```

**Ejemplos de respuesta que guarda Postman:**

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

## 110. Información de Ciudadanos Peruanos con Datos Adicionales

**Ubicación en la colección:** v2 › pe › cedula › extra › Información de Ciudadanos Peruanos con Datos Adicionales

**Qué hace (resumen):**

Este API permite a los usuarios obtener información detallada sobre las cédulas de identidad peruanas (DNI). El API devuelve una respuesta en formato JSON que incluye el tipo de documento, número de documento, nombre completo, primer nombre, apellido, dígito de verificación, fecha de nacimiento, fecha de expedición, fecha de vencimiento, fecha de fallecimiento (si corresponde), edad, género, estado civil, departamento, provincia, distrito y distrito de residencia (cadena vacía en este endpoint), estado de donante, ubigeo, código postal, área de defunción (si corresponde), provincia de defunción (si corresponde) y distrito de defunción (si corresponde).

Los campos de dirección siguen la jerarquía oficial. `department` es el departamento o la región, `province` es la provincia y `district` es el distrito. En `GET /v2/pe/cedula/extra`, `homeDistrict` es `""`. `area` no se devuelve.

**Tipo de consulta:** `GET`

**Ejemplo de dirección completa** (con valores de ejemplo):

```
https://api.verifik.co/v2/pe/cedula/extra?documentType=DNI&documentNumber=70904000
```

**Parámetros en la dirección (después del `?`):**

| Nombre | Valor de ejemplo | Notas |
| --- | --- | --- |
| documentType | DNI |  |
| documentNumber | 70904000 | (Required) Número de documento de la persona a consultar, sin espacios ni puntos. |
| source | 5 |  |

**Cabeceras habituales:**

| Nombre | Valor de ejemplo |
| --- | --- |
| Accept | application/json |

**Ejemplo con la herramienta `curl` (para quien lo pida tu equipo técnico):**

```bash
curl -X GET "https://api.verifik.co/v2/pe/cedula/extra?documentType=DNI&documentNumber=70904000" \
  -H "Accept: application/json"
```

**Ejemplos de respuesta que guarda Postman:**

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

## 111. Información de Cedula Extranjeria

**Ubicación en la colección:** v2 › pe › cedula › Cedula Extranjeria › Información de Cedula Extranjeria

**Qué hace (resumen):**

Este API permite a los usuarios obtener información detallada sobre las cédulas de identidad peruanas (DNI). El API devuelve una respuesta en formato JSON que incluye el tipo de documento, número de documento, nombre completo, primer nombre, apellido, dígito de verificación, fecha de nacimiento, fecha de expedición, fecha de vencimiento, fecha de fallecimiento (si corresponde), edad, género, estado civil, provincia, área, distrito de residencia, estado de donante, ubigeo, código postal, área de defunción (si corresponde), provincia de defunción (si corresponde) y distrito de defunción (si corresponde).

**Tipo de consulta:** `GET`

**Ejemplo de dirección completa** (con valores de ejemplo):

```
https://api.verifik.co/v2/pe/foreigner-id/ce?documentNumber=005005393&dateOfBirth=16/08/1993
```

**Parámetros en la dirección (después del `?`):**

| Nombre | Valor de ejemplo | Notas |
| --- | --- | --- |
| documentNumber | 005005393 | (Required) Número de documento de la persona a consultar, sin espacios ni puntos. |
| dateOfBirth | 16/08/1993 | Formato DD/MM/YYYY (día/mes/año). |

**Cabeceras habituales:**

| Nombre | Valor de ejemplo |
| --- | --- |
| Accept | application/json |

**Ejemplo con la herramienta `curl` (para quien lo pida tu equipo técnico):**

```bash
curl -X GET "https://api.verifik.co/v2/pe/foreigner-id/ce?documentNumber=005005393&dateOfBirth=16/08/1993" \
  -H "Accept: application/json"
```

**Ejemplos de respuesta que guarda Postman:**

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

## 112. Verificación de Identificación de Ciudadanos Peruanos

**Ubicación en la colección:** v2 › pe › cedula › Verificación de Identificación de Ciudadanos Peruanos

**Qué hace (resumen):**

El API de Verificación de Identificación de Ciudadanos Peruanos permite verificar la identidad de una persona en Perú mediante su número de DNI (Documento Nacional de Identidad). El API devuelve el nombre completo y otra información relacionada de la persona, junto con una firma para certificar la autenticidad de la respuesta.

**Tipo de consulta:** `GET`

**Ejemplo de dirección completa** (con valores de ejemplo):

```
https://api.verifik.co/v2/pe/cedula?documentType=DNI&documentNumber=01028795
```

**Parámetros en la dirección (después del `?`):**

| Nombre | Valor de ejemplo | Notas |
| --- | --- | --- |
| documentType | DNI |  |
| documentNumber | 01028795 |  |

**Cabeceras habituales:**

| Nombre | Valor de ejemplo |
| --- | --- |
| Accept | application/json |

**Ejemplo con la herramienta `curl` (para quien lo pida tu equipo técnico):**

```bash
curl -X GET "https://api.verifik.co/v2/pe/cedula?documentType=DNI&documentNumber=01028795" \
  -H "Accept: application/json"
```

**Ejemplos de respuesta que guarda Postman:**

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

## 113. Información de Empresas en Perú por Número de RUC

**Ubicación en la colección:** v2 › pe › empresa › Información de Empresas en Perú por Número de RUC

**Qué hace (resumen):**

Este API permite a los usuarios obtener información de empresas en Perú proporcionando el número de RUC (Registro Único de Contribuyentes). El API devuelve datos como el nombre de la empresa, dirección, estado tributario y más. La información se obtiene de fuentes oficiales y está certificada por Verifik.co. El API puede ser utilizado por empresas, investigadores o cualquier persona que necesite verificar el estado o información de una empresa en Perú.

**Tipo de consulta:** `GET`

**Ejemplo de dirección completa** (con valores de ejemplo):

```
https://api.verifik.co/v2/pe/empresa?documentType=RUC&documentNumber=20605980008
```

**Parámetros en la dirección (después del `?`):**

| Nombre | Valor de ejemplo | Notas |
| --- | --- | --- |
| documentType | RUC | (Required) Tipo de documento. Valor permitido: RUC. |
| documentNumber | 20605980008 |  |

**Cabeceras habituales:**

| Nombre | Valor de ejemplo |
| --- | --- |
| Accept | application/json |

**Ejemplo con la herramienta `curl` (para quien lo pida tu equipo técnico):**

```bash
curl -X GET "https://api.verifik.co/v2/pe/empresa?documentType=RUC&documentNumber=20605980008" \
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
