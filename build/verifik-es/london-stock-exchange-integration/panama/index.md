# Panamá — API pública Verifik

> Endpoints de Panamá, sin indexar. Solo URL directa.

> Canonical docs: https://docs.verifik.co/verifik-es/london-stock-exchange-integration/panama/
[English version](/london-stock-exchange-integration/panama/) · **Español** (esta página)

# Panamá

## 102. Identificación de Ciudadanos Panameños con Datos Adicionales

**Ubicación en la colección:** v2 › pa › cedula › Identificación de Ciudadanos Panameños con Datos Adicionales

**Qué hace (resumen):**

La API de Verifik.co para la información de identificación de ciudadanos panameños proporciona datos precisos y confiables para individuos en Panamá. Esta API ofrece detalles personales como nombre completo, género, correo electrónico, número de teléfono y fecha de nacimiento asociados con un número de documento CCPA proporcionado.

**Tipo de consulta:** `GET`

**Ejemplo de dirección completa** (con valores de ejemplo):

```
https://api.verifik.co/v2/pa/cedula?documentType=CCPA&documentNumber=9-718-196
```

**Parámetros en la dirección (después del `?`):**

| Nombre | Valor de ejemplo | Notas |
| --- | --- | --- |
| documentType | CCPA | (Required) Tipo de documento. Parámetro permitido: CCPA. |
| documentNumber | 9-718-196 | (Required) Número de documento de la persona a consultar, sin espacios ni puntos. |
| dateOfBirth | 25/06/1983 | Opcional. La API lo acepta y lo ignora. Formato DD/MM/YYYY (día/mes/año). |

**Cabeceras habituales:**

| Nombre | Valor de ejemplo |
| --- | --- |
| Accept | application/json |

**Ejemplo con la herramienta `curl` (para quien lo pida tu equipo técnico):**

```bash
curl -X GET "https://api.verifik.co/v2/pa/cedula?documentType=CCPA&documentNumber=9-718-196" \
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

        "documentNumber": "9-718-196",

        "documentType": "CCPA",

        "firstName": "NOMBRE SEGUNDO",

        "fullName": "NOMBRE SEGUNDO APELLIDO",

        "lastName": "APELLIDO",

        "dateOfBirth": "25/06/1983"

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

## 103. Información de Vehículos en Panamá

**Ubicación en la colección:** v2 › pa › vehículo › placa › Información de Vehículos en Panamá

**Qué hace (resumen):**

Este API permite a los usuarios obtener información sobre un vehículo registrado en Panamá mediante su número de placa. La respuesta incluye detalles como la marca y modelo del vehículo, año de fabricación, números de serie del motor y carrocería, estado de registro y más. La API también proporciona información sobre el estado de la póliza del vehículo, el número de certificado de seguro y las fechas de inicio y fin de vigencia de la póliza de seguro.

**Tipo de consulta:** `GET`

**Ejemplo de dirección completa** (con valores de ejemplo):

```
https://api.verifik.co/v2/pa/vehiculo/placa?plate=AM5240
```

**Parámetros en la dirección (después del `?`):**

| Nombre | Valor de ejemplo | Notas |
| --- | --- | --- |
| plate | AM5240 | (Required) Placa a consultar sin espacios ni puntos. |

**Cabeceras habituales:**

| Nombre | Valor de ejemplo |
| --- | --- |
| Accept | application/json |

**Ejemplo con la herramienta `curl` (para quien lo pida tu equipo técnico):**

```bash
curl -X GET "https://api.verifik.co/v2/pa/vehiculo/placa?plate=AM5240" \
  -H "Accept: application/json"
```

**Ejemplos de respuesta que guarda Postman:**

- **HTTP 200 (OK)**

```json
{

    "data": {

        "plate": "AM5240",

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

## 104. Información de empresas  Panamá

**Ubicación en la colección:** v2 › pa › empresas › Información de empresas  Panamá

**Qué hace (resumen):**

Este API permite a los usuarios obtener información sobre un vehículo registrado en Panamá mediante su número de placa. La respuesta incluye detalles como la marca y modelo del vehículo, año de fabricación, números de serie del motor y carrocería, estado de registro y más. La API también proporciona información sobre el estado de la póliza del vehículo, el número de certificado de seguro y las fechas de inicio y fin de vigencia de la póliza de seguro.

**Tipo de consulta:** `GET`

**Ejemplo de dirección completa** (con valores de ejemplo):

```
https://api.verifik.co/v2/pa/company?documentType=RU&documentNumber=155703400-2-2021&dv=39
```

**Parámetros en la dirección (después del `?`):**

| Nombre | Valor de ejemplo | Notas |
| --- | --- | --- |
| documentType | RU |  |
| documentNumber | 155703400-2-2021 | (Required) Placa a consultar sin espacios ni puntos. |
| dv | 39 |  |

**Cabeceras habituales:**

| Nombre | Valor de ejemplo |
| --- | --- |
| Accept | application/json |

**Ejemplo con la herramienta `curl` (para quien lo pida tu equipo técnico):**

```bash
curl -X GET "https://api.verifik.co/v2/pa/company?documentType=RU&documentNumber=155703400-2-2021&dv=39" \
  -H "Accept: application/json"
```

**Ejemplos de respuesta que guarda Postman:**

- **HTTP 200 (OK)**

```json
{

    "data": {

        "documentType": "RU",

        "documentNumber": "155703400-2-2021",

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
