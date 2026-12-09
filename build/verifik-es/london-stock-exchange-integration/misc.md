# Otros — API pública Verifik

> Endpoints de Otros, sin indexar. Solo URL directa.

> Canonical docs: https://docs.verifik.co/verifik-es/london-stock-exchange-integration/misc/
[English version](/london-stock-exchange-integration/misc/) · **Español** (esta página)

# Otros

## 117. Información de Vehículo en Estados Unidos

**Ubicación en la colección:** v2 › usa › vehicle › Información de Vehículo en Estados Unidos

**Qué hace (resumen):**

La API de Información de Vehículo proporciona una forma de obtener información detallada sobre un vehículo en Estados Unidos, dado su número de matrícula y estado. La API devuelve una respuesta en formato JSON que incluye varios puntos de datos sobre el vehículo, como marca, modelo, año del modelo, configuración del motor, clase del cuerpo, estilo de transmisión y más.

Esta API puede ser útil para una variedad de aplicaciones, como informes de historial de vehículos, investigación automotriz y suscripción de seguros.

**Tipo de consulta:** `GET`

**Ejemplo de dirección completa** (con valores de ejemplo):

```
https://api.verifik.co/v2/usa/vehicle?state=AR&plate=EXPLORE
```

**Parámetros en la dirección (después del `?`):**

| Nombre | Valor de ejemplo | Notas |
| --- | --- | --- |
| state | AR |  |
| plate | EXPLORE |  |

**Cabeceras habituales:**

| Nombre | Valor de ejemplo |
| --- | --- |
| Accept | application/json |

**Ejemplo con la herramienta `curl` (para quien lo pida tu equipo técnico):**

```bash
curl -X GET "https://api.verifik.co/v2/usa/vehicle?state=AR&plate=EXPLORE" \
  -H "Accept: application/json"
```

**Ejemplos de respuesta que guarda Postman:**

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

## 118. vin Estados Unidos

**Ubicación en la colección:** v2 › usa › vehicle › vin Estados Unidos

**Qué hace (resumen):**

La API de Información de Vehículo proporciona una forma de obtener información detallada sobre un vehículo en Estados Unidos, dado su número de matrícula y estado. La API devuelve una respuesta en formato JSON que incluye varios puntos de datos sobre el vehículo, como marca, modelo, año del modelo, configuración del motor, clase del cuerpo, estilo de transmisión y más.

Esta API puede ser útil para una variedad de aplicaciones, como informes de historial de vehículos, investigación automotriz y suscripción de seguros.

**Tipo de consulta:** `GET`

**Ejemplo de dirección completa** (con valores de ejemplo):

```
https://api.verifik.co/v2/usa/vehicle-by-vin?vin=1G3AK47A7CM535209
```

**Parámetros en la dirección (después del `?`):**

| Nombre | Valor de ejemplo | Notas |
| --- | --- | --- |
| vin | 1G3AK47A7CM535209 |  |

**Cabeceras habituales:**

| Nombre | Valor de ejemplo |
| --- | --- |
| Accept | application/json |

**Ejemplo con la herramienta `curl` (para quien lo pida tu equipo técnico):**

```bash
curl -X GET "https://api.verifik.co/v2/usa/vehicle-by-vin?vin=1G3AK47A7CM535209" \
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

## 119. Validación de Licencia de Conducir de Florida

**Ubicación en la colección:** v2 › usa › florida › driver-license › Validación de Licencia de Conducir de Florida

**Qué hace (resumen):**

La API de Validación de Licencia de Conducir de Florida permite a los desarrolladores validar de forma programática el estado, restricciones, endosos y designaciones de las licencias de conducir de Florida. La API acepta como entrada un número válido de licencia de conducir de Florida y devuelve una respuesta en formato JSON que contiene el estado de la licencia, fecha de vencimiento, restricciones, endosos y designaciones.

**Tipo de consulta:** `GET`

**Ejemplo de dirección completa** (con valores de ejemplo):

```
https://api.verifik.co/v2/usa/florida/driver-license?documentNumber=S514-172-80-844-0
```

**Parámetros en la dirección (después del `?`):**

| Nombre | Valor de ejemplo | Notas |
| --- | --- | --- |
| documentNumber | S514-172-80-844-0 | (Required) Licencia de conduccion a consultar, se deben ingresar todos los datos excatamente igual como se encuentra en este documento, adicional tener en cuenta que solo aplica para licencias de Florida, una licencia de New York fallara para este servicio. |

**Cabeceras habituales:**

| Nombre | Valor de ejemplo |
| --- | --- |
| Accept | application/json |

**Ejemplo con la herramienta `curl` (para quien lo pida tu equipo técnico):**

```bash
curl -X GET "https://api.verifik.co/v2/usa/florida/driver-license?documentNumber=S514-172-80-844-0" \
  -H "Accept: application/json"
```

**Ejemplos de respuesta que guarda Postman:**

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

## 120. Verificación de SSN (Número de Seguro Social)

**Ubicación en la colección:** v2 › usa › ssn › Verificación de SSN (Número de Seguro Social)

**Qué hace (resumen):**

La API de Verificación de SSN (Número de Seguro Social) es una herramienta poderosa para verificar los Números de Seguro Social emitidos en los Estados Unidos. Esta API se puede utilizar para validar rápidamente el estado emisor y el primer año de emisión de un SSN. Devuelve una respuesta en formato JSON que incluye el primer año en que se emitió el SSN, el estado emisor, el propio SSN y si es válido o no.

**Tipo de consulta:** `GET`

**Ejemplo de dirección completa** (con valores de ejemplo):

```
https://api.verifik.co/v2/usa/ssn?documentNumber=769-82-2324
```

**Parámetros en la dirección (después del `?`):**

| Nombre | Valor de ejemplo | Notas |
| --- | --- | --- |
| documentNumber | 769-82-2324 | (Required) SSN a consultar, se debe escribir tal cual y como se encuentra en este documento. |

**Cabeceras habituales:**

| Nombre | Valor de ejemplo |
| --- | --- |
| Accept | application/json |

**Ejemplo con la herramienta `curl` (para quien lo pida tu equipo técnico):**

```bash
curl -X GET "https://api.verifik.co/v2/usa/ssn?documentNumber=769-82-2324" \
  -H "Accept: application/json"
```

**Ejemplos de respuesta que guarda Postman:**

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

## 121. Company

**Ubicación en la colección:** v2 › usa › company › Company

**Qué hace (resumen):**

La API de Verificación de SSN (Número de Seguro Social) es una herramienta poderosa para verificar los Números de Seguro Social emitidos en los Estados Unidos. Esta API se puede utilizar para validar rápidamente el estado emisor y el primer año de emisión de un SSN. Devuelve una respuesta en formato JSON que incluye el primer año en que se emitió el SSN, el estado emisor, el propio SSN y si es válido o no.

**Tipo de consulta:** `GET`

**Ejemplo de dirección completa** (con valores de ejemplo):

```
https://api.verifik.co/v2/usa/company?business=apple inc
```

**Parámetros en la dirección (después del `?`):**

| Nombre | Valor de ejemplo | Notas |
| --- | --- | --- |
| business | apple inc |  |

**Cabeceras habituales:**

| Nombre | Valor de ejemplo |
| --- | --- |
| Accept | application/json |

**Ejemplo con la herramienta `curl` (para quien lo pida tu equipo técnico):**

```bash
curl -X GET "https://api.verifik.co/v2/usa/company?business=apple inc" \
  -H "Accept: application/json"
```

**Ejemplos de respuesta que guarda Postman:**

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

**Ubicación en la colección:** v2 › fbi › FBI

**Qué hace (resumen):**

Este API permite a los usuarios verificar si el nombre completo, el tipo de documento y el número de documento de una persona específica se encuentran en la lista de vigilancia de la DEA (Administración para el Control de Drogas). La respuesta de la API incluirá una alerta booleana que indica si la persona se encuentra en la lista de vigilancia, así como una URL para acceder al registro oficial de la DEA sobre la persona (si corresponde).

**Tipo de consulta:** `GET`

**Ejemplo de dirección completa** (con valores de ejemplo):

```
https://api.verifik.co/v2/fbi?documentType=CC&documentNumber=80251972
```

**Parámetros en la dirección (después del `?`):**

| Nombre | Valor de ejemplo | Notas |
| --- | --- | --- |
| documentType | CC | (Required) Tipo de documento. Valores permitidos: CC,CE,PA,RC,,PEP,CCVE,NIT,CURP,DNI, CCEC. |
| fullName |  |  |
| fullName |  |  |
| documentNumber | 17636873k |  |
| fullName |  |  |
| documentNumber | 80251972 |  |

**Cabeceras habituales:**

| Nombre | Valor de ejemplo |
| --- | --- |
| Accept | application/json |

**Ejemplo con la herramienta `curl` (para quien lo pida tu equipo técnico):**

```bash
curl -X GET "https://api.verifik.co/v2/fbi?documentType=CC&documentNumber=80251972" \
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

**Ubicación en la colección:** v2 › dea › DEA

**Qué hace (resumen):**

Este API permite a los usuarios verificar si el nombre completo, el tipo de documento y el número de documento de una persona específica se encuentran en la lista de vigilancia de la DEA (Administración para el Control de Drogas). La respuesta de la API incluirá una alerta booleana que indica si la persona se encuentra en la lista de vigilancia, así como una URL para acceder al registro oficial de la DEA sobre la persona (si corresponde).

**Tipo de consulta:** `GET`

**Ejemplo de dirección completa** (con valores de ejemplo):

```
https://api.verifik.co/v2/dea?documentType=CURP&documentNumber=GUSJ860517HJCZLS06
```

**Parámetros en la dirección (después del `?`):**

| Nombre | Valor de ejemplo | Notas |
| --- | --- | --- |
| documentType | CURP | (Required) Tipo de documento. Valores permitidos: CC,CE,PA,RC,,PEP,CCVE,NIT,CURP,DNI, CCEC. |
| documentNumber | GUSJ860517HJCZLS06 |  |
| fullName | JESUS ALFREDO GUZMAN SALAZAR |  |
| documentType | CE |  |
| documentNumber | 44871740 |  |
| fullName | ANUAR DE JESUS HERNANDEZ GARCIA |  |
| dateOfBirth | 18/02/1983 | Formato DD/MM/YYYY (día/mes/año). |

**Cabeceras habituales:**

| Nombre | Valor de ejemplo |
| --- | --- |
| Accept | application/json |

**Ejemplo con la herramienta `curl` (para quien lo pida tu equipo técnico):**

```bash
curl -X GET "https://api.verifik.co/v2/dea?documentType=CURP&documentNumber=GUSJ860517HJCZLS06" \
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

**Ubicación en la colección:** v2 › ofac › OFAC

**Qué hace (resumen):**

La API de OFAC proporciona una forma sencilla de verificar si una persona o entidad aparece en la lista de Individuos Especialmente Designados (SDN) y Personas Bloqueadas de la Oficina de Control de Activos Extranjeros (OFAC) del Departamento del Tesoro de los Estados Unidos.

**Tipo de consulta:** `GET`

**Ejemplo de dirección completa** (con valores de ejemplo):

```
https://api.verifik.co/v2/ofac?documentType=NIT&documentNumber=1121329661
```

**Parámetros en la dirección (después del `?`):**

| Nombre | Valor de ejemplo | Notas |
| --- | --- | --- |
| documentType | NIT | (Required) Tipo de documento a consultar. Parámetros válidos: CC, NIT. |
| documentNumber | VILJ580411HSLLRN09 |  |
| documentNumber | 1121329661 |  |
| fullName | JUAN CARLOS VILLEGAS LOERA  |  |
| fullName | FIGUERA VALDEZ JOSE RAMON | 11448109 |
| documentNumber | 1057352 |  |
| fullName | FIGUERA VALDEZ  jose ramon |  |
| fullName | ANUAR DE JESUS HERNANDEZ GARCIA |  |

**Cabeceras habituales:**

| Nombre | Valor de ejemplo |
| --- | --- |
| Accept | application/json |

**Ejemplo con la herramienta `curl` (para quien lo pida tu equipo técnico):**

```bash
curl -X GET "https://api.verifik.co/v2/ofac?documentType=NIT&documentNumber=1121329661" \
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

## 130. INTERPOL

**Ubicación en la colección:** v2 › interpol › INTERPOL

**Qué hace (resumen):**

La API de Búsqueda en Interpol te permite buscar información sobre una persona en la base de datos de Interpol. La base de datos contiene registros de individuos buscados por agencias de aplicación de la ley por diversos motivos, como delitos penales, actividades terroristas, etc. La API devuelve una respuesta en formato JSON que incluye el tipo de documento, el número de documento, el nombre, el apellido, el nombre completo y un array de los componentes del nombre de la persona.

**Tipo de consulta:** `GET`

**Ejemplo de dirección completa** (con valores de ejemplo):

```
https://api.verifik.co/v2/interpol?documentType=PPT&documentNumber=5519356&expeditionDate=01/12/2023
```

**Parámetros en la dirección (después del `?`):**

| Nombre | Valor de ejemplo | Notas |
| --- | --- | --- |
| documentType | PPT | (Required) Tipo de documento. Parámetros válidos: CC,CE,PA,RC,,PEP,CCVE,NIT,CURP,DNI, CCEC. |
| documentNumber | 25622914 | 1023942104 |
| documentNumber | 5519356 |  |
| fullName | IVAN LUCIANO MARQUEZ MARIN ARANGO |  |
| documentNumber | 76294536 |  |
| documentNumber | 19304877 |  |
| expeditionDate | 01/12/2023 | Formato DD/MM/YYYY (día/mes/año). |

**Cabeceras habituales:**

| Nombre | Valor de ejemplo |
| --- | --- |
| Accept | application/json |

**Ejemplo con la herramienta `curl` (para quien lo pida tu equipo técnico):**

```bash
curl -X GET "https://api.verifik.co/v2/interpol?documentType=PPT&documentNumber=5519356&expeditionDate=01/12/2023" \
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

**Ubicación en la colección:** v2 › europol › EUROPOL

**Qué hace (resumen):**

La API de Verificación de Europol permite a los usuarios verificar si un número y nombre de documento específicos se encuentran en la base de datos de Europol.

Esto puede ser útil para empresas y organizaciones para verificar la identidad de sus clientes o empleados.

**Tipo de consulta:** `GET`

**Ejemplo de dirección completa** (con valores de ejemplo):

```
https://api.verifik.co/v2/europol?documentType=CCVE&documentNumber=25622914
```

**Parámetros en la dirección (después del `?`):**

| Nombre | Valor de ejemplo | Notas |
| --- | --- | --- |
| documentType | CCVE | (Required) Tipo de documento. Valores permitidos: CC,CE,PA,RC,,PEP,CCVE,NIT,CURP,DNI, CCEC. |
| documentNumber | 25622914 | (Required) Número de documento de la persona a consultar, sin espacios ni puntos. |
| fullName | MUNTEANU, ADRIAN |  |
| dateOfBirth | 18/02/1983 | Formato DD/MM/YYYY (día/mes/año). |

**Cabeceras habituales:**

| Nombre | Valor de ejemplo |
| --- | --- |
| Accept | application/json |

**Ejemplo con la herramienta `curl` (para quien lo pida tu equipo técnico):**

```bash
curl -X GET "https://api.verifik.co/v2/europol?documentType=CCVE&documentNumber=25622914" \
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

**Ubicación en la colección:** v2 › ip-lookup › IP Lookup

**Qué hace (resumen):**

The IP Lookup API leverages advanced geolocation services to provide accurate latitude and longitude coordinates for the given IP address. Additionally, it retrieves the country, region, and city details, enabling you to understand the physical location of the IP's origin.

ISP details, such as the ISP name and host domain, are valuable for identifying the internet service provider that controls the IP address.

**Tipo de consulta:** `GET`

**Ejemplo de dirección completa** (con valores de ejemplo):

```
https://api.verifik.co/v2/ip-lookup?ip=54.196.228.28
```

**Parámetros en la dirección (después del `?`):**

| Nombre | Valor de ejemplo | Notas |
| --- | --- | --- |
| ip | 54.196.228.28 |  |

**Cabeceras habituales:**

| Nombre | Valor de ejemplo |
| --- | --- |
| Accept | application/json |

**Ejemplo con la herramienta `curl` (para quien lo pida tu equipo técnico):**

```bash
curl -X GET "https://api.verifik.co/v2/ip-lookup?ip=54.196.228.28" \
  -H "Accept: application/json"
```

**Ejemplos de respuesta que guarda Postman:**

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

**Ubicación en la colección:** v2 › /v2/tin/validate › /v2/tin/validate

**Qué hace (resumen):**

La API de verificación de Documento Nacional de Identidad (DNI) Argentino permite a los desarrolladores verificar la autenticidad de un documento de identidad argentino (Documento Nacional de Identidad, o DNI) al proporcionar el número de DNI. La API devuelve información como el nombre completo de la persona, el nombre y apellido por separado, y el número de DNI.

Esta información se puede utilizar para diversos fines, como verificar la identidad de un cliente o validar la información proporcionada por un usuario.

**Tipo de consulta:** `GET`

**Ejemplo de dirección completa** (con valores de ejemplo):

```
https://api.verifik.co/v2/tin/validate?msCode=ES&tinNumber=819128Y
```

**Parámetros en la dirección (después del `?`):**

| Nombre | Valor de ejemplo | Notas |
| --- | --- | --- |
| msCode | ES |  |
| tinNumber | 819128Y |  |

**Cabeceras habituales:**

| Nombre | Valor de ejemplo |
| --- | --- |
| Accept | application/json |

**Ejemplo con la herramienta `curl` (para quien lo pida tu equipo técnico):**

```bash
curl -X GET "https://api.verifik.co/v2/tin/validate?msCode=ES&tinNumber=819128Y" \
  -H "Accept: application/json"
```

**Ejemplos de respuesta que guarda Postman:**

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

## 134. Peruanos  extra v3

**Ubicación en la colección:** v3 › pe › cedula › extra › Peruanos  extra v3

**Qué hace (resumen):**

Este API permite a los usuarios obtener información detallada sobre las cédulas de identidad peruanas (DNI). El API devuelve una respuesta en formato JSON que incluye el tipo de documento, número de documento, nombre completo, primer nombre, apellido, dígito de verificación, fecha de nacimiento, fecha de expedición, fecha de vencimiento, fecha de fallecimiento (si corresponde), edad, género, estado civil, departamento, provincia, distrito y distrito de residencia, estado de donante, ubigeo, código postal, área de defunción (si corresponde), provincia de defunción (si corresponde) y distrito de defunción (si corresponde).

Los campos de dirección siguen la jerarquía oficial. `department` es el departamento o la región, `province` es la provincia y `district` es el distrito. `homeDistrict` coincide con `district`. `area` no se devuelve.

**Tipo de consulta:** `GET`

**Ejemplo de dirección completa** (con valores de ejemplo):

```
https://api.verifik.co/v3/pe/cedula/extra?documentType=DNI&documentNumber=43451826
```

**Parámetros en la dirección (después del `?`):**

| Nombre | Valor de ejemplo | Notas |
| --- | --- | --- |
| documentType | DNI | (Required) Tipo de documento. Parámetro válido: DNI. |
| documentNumber | 43451826 | (Required) Número de documento de la persona a consultar, sin espacios ni puntos. |

**Cabeceras habituales:**

| Nombre | Valor de ejemplo |
| --- | --- |
| Accept | application/json |

**Ejemplo con la herramienta `curl` (para quien lo pida tu equipo técnico):**

```bash
curl -X GET "https://api.verifik.co/v3/pe/cedula/extra?documentType=DNI&documentNumber=43451826" \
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

## 135. Peruanos v3

**Ubicación en la colección:** v3 › pe › cedula › Peruanos v3

**Qué hace (resumen):**

El API de Verificación de Identificación de Ciudadanos Peruanos permite verificar la identidad de una persona en Perú mediante su número de DNI (Documento Nacional de Identidad). El API devuelve el nombre completo y otra información relacionada de la persona, junto con una firma para certificar la autenticidad de la respuesta. Los campos de dirección son `department` (departamento o región), `province` (provincia), `district` (distrito) y `homeDistrict` (el mismo valor que `district`). `area` no se devuelve.

**Tipo de consulta:** `GET`

**Ejemplo de dirección completa** (con valores de ejemplo):

```
https://api.verifik.co/v3/pe/cedula?documentType=DNI&documentNumber=43451826
```

**Parámetros en la dirección (después del `?`):**

| Nombre | Valor de ejemplo | Notas |
| --- | --- | --- |
| documentType | DNI |  |
| documentNumber | 43451826 |  |

**Cabeceras habituales:**

| Nombre | Valor de ejemplo |
| --- | --- |
| Accept | application/json |

**Ejemplo con la herramienta `curl` (para quien lo pida tu equipo técnico):**

```bash
curl -X GET "https://api.verifik.co/v3/pe/cedula?documentType=DNI&documentNumber=43451826" \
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

## 136. Información de Empresas en Perú por Número de RUC

**Ubicación en la colección:** v3 › pe › empresa  v3 › Información de Empresas en Perú por Número de RUC

**Qué hace (resumen):**

Este API permite a los usuarios obtener información de empresas en Perú proporcionando el número de RUC (Registro Único de Contribuyentes). El API devuelve datos como el nombre de la empresa, dirección, estado tributario y más. La información se obtiene de fuentes oficiales y está certificada por Verifik.co. El API puede ser utilizado por empresas, investigadores o cualquier persona que necesite verificar el estado o información de una empresa en Perú.

**Tipo de consulta:** `GET`

**Ejemplo de dirección completa** (con valores de ejemplo):

```
https://api.verifik.co/v3/pe/company?documentType=RUC&documentNumber=20605980008
```

**Parámetros en la dirección (después del `?`):**

| Nombre | Valor de ejemplo | Notas |
| --- | --- | --- |
| documentType | RUC | (Required) Tipo de documento. Valor permitido: RUC. |
| documentNumber | 20605980008 |  |
| documentNumber | 10725480615 |  |

**Cabeceras habituales:**

| Nombre | Valor de ejemplo |
| --- | --- |
| Accept | application/json |

**Ejemplo con la herramienta `curl` (para quien lo pida tu equipo técnico):**

```bash
curl -X GET "https://api.verifik.co/v3/pe/company?documentType=RUC&documentNumber=20605980008" \
  -H "Accept: application/json"
```

**Ejemplos de respuesta que guarda Postman:**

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

## 137. API RUES  V3

**Ubicación en la colección:** v3 › rues › API RUES  V3

**Qué hace (resumen):**

El API RUES proporciona una forma de buscar información sobre empresas registradas en la Cámara de Comercio de Colombia. Al enviar una solicitud con el NIT (Número de Identificación Tributaria) de la empresa, el API devolverá información como el nombre de la empresa, dirección, número de teléfono, estado, ciudad, actividad principal y categoría de la licencia.

**Tipo de consulta:** `GET`

**Ejemplo de dirección completa** (con valores de ejemplo):

```
https://api.verifik.co/v3/co/rues?documentType=NIT&documentNumber=1121329661&category=RM
```

**Parámetros en la dirección (después del `?`):**

| Nombre | Valor de ejemplo | Notas |
| --- | --- | --- |
| documentType | NIT |  |
| documentNumber | 1121329661 | 890700148 |
| category | RM |  |

**Cabeceras habituales:**

| Nombre | Valor de ejemplo |
| --- | --- |
| Accept | application/json |

**Ejemplo con la herramienta `curl` (para quien lo pida tu equipo técnico):**

```bash
curl -X GET "https://api.verifik.co/v3/co/rues?documentType=NIT&documentNumber=1121329661&category=RM" \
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

## 138. API RUES Completo V3

**Ubicación en la colección:** v3 › rues › API RUES Completo V3

**Qué hace (resumen):**

El API RUES proporciona una forma de buscar información sobre empresas registradas en la Cámara de Comercio de Colombia. Al enviar una solicitud con el NIT (Número de Identificación Tributaria) de la empresa, el API devolverá información como el nombre de la empresa, dirección, número de teléfono, estado, ciudad, actividad principal y categoría de la licencia.

**Tipo de consulta:** `GET`

**Ejemplo de dirección completa** (con valores de ejemplo):

```
https://api.verifik.co/v3/co/rues-complete?documentType=NIT&documentNumber=52993862&category=RNT
```

**Parámetros en la dirección (después del `?`):**

| Nombre | Valor de ejemplo | Notas |
| --- | --- | --- |
| documentType | NIT |  |
| documentNumber | 52993862 |  |
| category | RNT |  |

**Cabeceras habituales:**

| Nombre | Valor de ejemplo |
| --- | --- |
| Accept | application/json |

**Ejemplo con la herramienta `curl` (para quien lo pida tu equipo técnico):**

```bash
curl -X GET "https://api.verifik.co/v3/co/rues-complete?documentType=NIT&documentNumber=52993862&category=RNT" \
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

## 139. API de Elegibilidad para Trabajos de Altura

**Ubicación en la colección:** v3 › ministerio-de-trabajo › certificados › API de Elegibilidad para Trabajos de Altura

**Qué hace (resumen):**

La API de Elegibilidad para Trabajos de Altura te permite verificar si un ciudadano es elegible para trabajar en empleos que requieren estar en áreas de alta altitud. Esta API devuelve una lista de cursos que el ciudadano ha realizado relacionados con el trabajo en áreas de alta altitud, así como las instituciones que proporcionaron dichos cursos.

**Tipo de consulta:** `GET`

**Ejemplo de dirección completa** (con valores de ejemplo):

```
https://api.verifik.co/v3/co/ministerio-de-trabajo/certificados?documentType=CC&documentNumber=1057582023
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
curl -X GET "https://api.verifik.co/v3/co/ministerio-de-trabajo/certificados?documentType=CC&documentNumber=1057582023" \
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
