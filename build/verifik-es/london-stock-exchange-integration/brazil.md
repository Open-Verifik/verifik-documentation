# Brasil: API pública Verifik

> Endpoints de Brasil, sin indexar. Solo URL directa.

> Canonical docs: https://docs.verifik.co/verifik-es/london-stock-exchange-integration/brazil/
[English version](/london-stock-exchange-integration/brazil/) · **Español** (esta página)

# Brasil

## 7. Cedula Brasileño

**Ubicación en la colección:** v2 › br › cedula › Cedula Brasileño

**Qué hace (resumen):**

La API de validación de CPF brasileño permite a los usuarios verificar la validez de los números de CPF (Cadastro de Pessoas Físicas) brasileños. La API devuelve una respuesta JSON que incluye el tipo de documento, número de documento, nombre completo, primer nombre, apellido y un array con el primer y último nombre del individuo.

**Tipo de consulta:** `GET`

**Ejemplo de dirección completa** (con valores de ejemplo):

```
https://api.verifik.co/v2/br/cedula?documentType=CPF&documentNumber=019.166.586-01&dateOfBirth=17/02/2002
```

**Parámetros en la dirección (después del `?`):**

| Nombre | Valor de ejemplo | Notas |
| --- | --- | --- |
| documentType | CPF | (Required) Tipo de documento. Valor permitido: CPF. |
| documentNumber | 019.166.586-01 | (Required) Número de documento de la persona a consultar. |
| dateOfBirth | 17/02/2002 | (Required) Fecha de nacimiento de la persona a consultar. Formato DD/MM/YYYY (día/mes/año). |

**Cabeceras habituales:**

| Nombre | Valor de ejemplo |
| --- | --- |
| Accept | application/json |

**Ejemplo con la herramienta `curl` (para quien lo pida tu equipo técnico):**

```bash
curl -X GET "https://api.verifik.co/v2/br/cedula?documentType=CPF&documentNumber=019.166.586-01&dateOfBirth=17/02/2002" \
  -H "Accept: application/json"
```

**Ejemplos de respuesta que guarda Postman:**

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

## 8. Vehículo Brasileño

**Ubicación en la colección:** v2 › br › vehicle › Vehículo Brasileño

**Qué hace (resumen):**

La API de Verificación de Vehículo Brasileño permite verificar la autenticidad de la información de un vehículo brasileño al proporcionar el número de placa del vehículo. La API devuelve información detallada sobre el vehículo, incluyendo la marca, modelo, año de fabricación, motor, transmisión, tipo de combustible y más.

Esta API es útil para concesionarios de automóviles, compañías de seguros y cualquier empresa o individuo que desee verificar la información de un vehículo brasileño.

**Tipo de consulta:** `GET`

**Ejemplo de dirección completa** (con valores de ejemplo):

```
https://api.verifik.co/v2/br/vehicle?plate=PZY7H82
```

**Parámetros en la dirección (después del `?`):**

| Nombre | Valor de ejemplo | Notas |
| --- | --- | --- |
| plate | PZY7H82 | (Requerido) Placa del vehículo, sin espacios. |

**Cabeceras habituales:**

| Nombre | Valor de ejemplo |
| --- | --- |
| Accept | application/json |

**Ejemplo con la herramienta `curl` (para quien lo pida tu equipo técnico):**

```bash
curl -X GET "https://api.verifik.co/v2/br/vehicle?plate=PZY7H82" \
  -H "Accept: application/json"
```

**Ejemplos de respuesta que guarda Postman:**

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

## 9. Empresas Brasileñas

**Ubicación en la colección:** v2 › br › company › Empresas Brasileñas

**Qué hace (resumen):**

La API de Información de Empresas Brasileñas proporciona información sobre empresas brasileñas, incluyendo su naturaleza jurídica, actividades principales y secundarias, capital social, accionistas, estado y más. La API devuelve respuestas en formato JSON que incluyen el nombre de la empresa, identificación tributaria, dirección, número de teléfono, correo electrónico y otros detalles. La información proviene de la base de datos oficial del gobierno brasileño y está certificada por Verifik.co.

Esta API es útil para empresas que deseen verificar información sobre posibles socios o clientes en Brasil, o para investigadores que deseen estudiar el panorama empresarial brasileño.

**Tipo de consulta:** `GET`

**Ejemplo de dirección completa** (con valores de ejemplo):

```
https://api.verifik.co/v2/br/company?documentType=CNPJ&documentNumber=45990181000189
```

**Parámetros en la dirección (después del `?`):**

| Nombre | Valor de ejemplo | Notas |
| --- | --- | --- |
| documentType | CNPJ | (Required) Tipo de documento. Valor permitido: CNPJ. |
| documentNumber | 45990181000189 |  |

**Cabeceras habituales:**

| Nombre | Valor de ejemplo |
| --- | --- |
| Accept | application/json |

**Ejemplo con la herramienta `curl` (para quien lo pida tu equipo técnico):**

```bash
curl -X GET "https://api.verifik.co/v2/br/company?documentType=CNPJ&documentNumber=45990181000189" \
  -H "Accept: application/json"
```

**Ejemplos de respuesta que guarda Postman:**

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

**Ubicación en la colección:** v2 › br › data sheet › data sheet

**Qué hace (resumen):**

Devuelve una **ficha técnica / hoja de datos** del vehículo a partir de **marca**, **modelo**, **año**, **versión** y **vehicleType** (`cars` o `motorcycles`). Es el endpoint global `v2/vehicle/data-sheet` (no es exclusivo de Brasil); úsalo cuando conoces datos de catálogo y no la placa.

**Tipo de consulta:** `GET`

**Ejemplo de dirección completa** (con valores de ejemplo):

```
https://api.verifik.co/v2/vehicle/data-sheet?brand=CHEVROLET&model=cruze&year=2011&version=LT&vehicleType=cars
```

**Parámetros en la dirección (después del `?`):**

| Nombre | Valor de ejemplo | Notas |
| --- | --- | --- |
| brand | CHEVROLET | (Requerido) Marca. |
| model | cruze | (Requerido) Modelo. |
| year | 2011 | (Requerido) Año. |
| version | LT | Versión / acabado. |
| vehicleType | cars | `cars` o `motorcycles`. |

**Cabeceras habituales:**

| Nombre | Valor de ejemplo |
| --- | --- |
| Accept | application/json |

**Ejemplo con la herramienta `curl` (para quien lo pida tu equipo técnico):**

```bash
curl -X GET "https://api.verifik.co/v2/vehicle/data-sheet?brand=CHEVROLET&model=cruze&year=2011&version=LT&vehicleType=cars" \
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

## 11. data sheet by plate

**Ubicación en la colección:** v2 › br › data sheet › data sheet by plate

**Qué hace (resumen):**

**Brasil**, **ficha técnica ampliada por placa**: devuelve un payload más completo que la consulta básica `v2/br/vehicle` cuando el producto está habilitado en tu cuenta.

**Tipo de consulta:** `GET`

**Ejemplo de dirección completa** (con valores de ejemplo):

```
https://api.verifik.co/v2/br/vehicle/data-sheet-by-plate?plate=JIZ5244
```

**Parámetros en la dirección (después del `?`):**

| Nombre | Valor de ejemplo | Notas |
| --- | --- | --- |
| plate | JIZ5244 | (Requerido) Placa. |

**Cabeceras habituales:**

| Nombre | Valor de ejemplo |
| --- | --- |
| Accept | application/json |

**Ejemplo con la herramienta `curl` (para quien lo pida tu equipo técnico):**

```bash
curl -X GET "https://api.verifik.co/v2/br/vehicle/data-sheet-by-plate?plate=JIZ5244" \
  -H "Accept: application/json"
```

**Ejemplos de respuesta que guarda Postman:**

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

## 12. Antecedentes  Brasileño

**Ubicación en la colección:** v2 › br › antecedentes › Antecedentes  Brasileño

**Qué hace (resumen):**

**Verificación de antecedentes** en **Brasil** por **CPF** y **fecha de nacimiento**. La respuesta incluye campos de identidad y, cuando el proveedor lo entrega, un **informe en PDF en base64**. No confundir con la validación liviana de identidad (`v2/br/cedula`).

**Tipo de consulta:** `GET`

**Ejemplo de dirección completa** (con valores de ejemplo):

```
https://api.verifik.co/v2/br/background-check?documentType=CPF&documentNumber=019.166.586-01&dateOfBirth=17/02/2002
```

**Parámetros en la dirección (después del `?`):**

| Nombre | Valor de ejemplo | Notas |
| --- | --- | --- |
| documentType | CPF | (Required) Tipo de documento. Valor permitido: CPF. |
| documentNumber | 019.166.586-01 | (Required) Número de documento de la persona a consultar. |
| dateOfBirth | 17/02/2002 | (Required) Fecha de nacimiento de la persona a consultar. Formato DD/MM/YYYY (día/mes/año). |

**Cabeceras habituales:**

| Nombre | Valor de ejemplo |
| --- | --- |
| Accept | application/json |

**Ejemplo con la herramienta `curl` (para quien lo pida tu equipo técnico):**

```bash
curl -X GET "https://api.verifik.co/v2/br/background-check?documentType=CPF&documentNumber=019.166.586-01&dateOfBirth=17/02/2002" \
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

## 13. Vehículo Brasileño Publico

**Ubicación en la colección:** v2 › br › vehiculo publico › Vehículo Brasileño Publico

**Qué hace (resumen):**

La API de Verificación de Vehículo Brasileño permite verificar la autenticidad de la información de un vehículo brasileño al proporcionar el número de placa del vehículo. La API devuelve información detallada sobre el vehículo, incluyendo la marca, modelo, año de fabricación, motor, transmisión, tipo de combustible y más.

Esta API es útil para concesionarios de automóviles, compañías de seguros y cualquier empresa o individuo que desee verificar la información de un vehículo brasileño.

**Tipo de consulta:** `GET`

**Ejemplo de dirección completa** (con valores de ejemplo):

```
https://api.verifik.co/v2/br/public/vehicle?plate=CDV2172
```

**Parámetros en la dirección (después del `?`):**

| Nombre | Valor de ejemplo | Notas |
| --- | --- | --- |
| plate | CDV2172 |  |

**Cabeceras habituales:**

| Nombre | Valor de ejemplo |
| --- | --- |
| Accept | application/json |

**Ejemplo con la herramienta `curl` (para quien lo pida tu equipo técnico):**

```bash
curl -X GET "https://api.verifik.co/v2/br/public/vehicle?plate=CDV2172" \
  -H "Accept: application/json"
```

**Ejemplos de respuesta que guarda Postman:**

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

## 14. Cedula Brasileño publico

**Ubicación en la colección:** v2 › br › cedula publico › Cedula Brasileño publico

**Qué hace (resumen):**

Consulta **pública** de **CPF** brasileño (`v2/br/public/cedula`): mismos parámetros generales que el endpoint autenticado, con respuesta **ofuscada/reducida** para flujos sin token. **No** es una API de DNI peruano.

**Tipo de consulta:** `GET`

**Ejemplo de dirección completa** (con valores de ejemplo):

```
https://api.verifik.co/v2/br/public/cedula?documentType=CPF&documentNumber=019.166.58601&dateOfBirth=17/02/2002
```

**Parámetros en la dirección (después del `?`):**

| Nombre | Valor de ejemplo | Notas |
| --- | --- | --- |
| documentType | CPF |  |
| documentNumber | 019.166.58601 |  |
| dateOfBirth | 17/02/2002 | (Obligatorio) Formato DD/MM/YYYY (día/mes/año). |

**Cabeceras habituales:**

| Nombre | Valor de ejemplo |
| --- | --- |
| Accept | application/json |

**Ejemplo con la herramienta `curl` (para quien lo pida tu equipo técnico):**

```bash
curl -X GET "https://api.verifik.co/v2/br/public/cedula?documentType=CPF&documentNumber=019.166.58601&dateOfBirth=17/02/2002" \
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
