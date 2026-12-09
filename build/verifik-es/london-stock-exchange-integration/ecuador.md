# Ecuador — API pública Verifik

> Endpoints de Ecuador, sin indexar. Solo URL directa.

> Canonical docs: https://docs.verifik.co/verifik-es/london-stock-exchange-integration/ecuador/
[English version](/london-stock-exchange-integration/ecuador/) · **Español** (esta página)

# Ecuador

## 90. Cedula Ecuador

**Ubicación en la colección:** v2 › ec › cedula › Cedula Ecuador

**Qué hace (resumen):**

La API de Información de Identificación de Ciudadanos Ecuatorianos permite a los usuarios obtener información básica sobre una persona en función de su número de identificación ecuatoriano. Al proporcionar el tipo y número de documento como parámetros, la API devuelve el nombre completo de la persona, separando el nombre y apellido.

**Tipo de consulta:** `GET`

**Ejemplo de dirección completa** (con valores de ejemplo):

```
https://api.verifik.co/v2/ec/cedula?documentType=CCEC&documentNumber=0102260098
```

**Parámetros en la dirección (después del `?`):**

| Nombre | Valor de ejemplo | Notas |
| --- | --- | --- |
| documentType | CCEC | (Required) Tipo de documento. Parámetro permitido: CCEC. |
| documentNumber | 0102260098 | (Required) Número de documento de la persona a consultar, sin espacios ni puntos. |

**Cabeceras habituales:**

| Nombre | Valor de ejemplo |
| --- | --- |
| Accept | application/json |

**Ejemplo con la herramienta `curl` (para quien lo pida tu equipo técnico):**

```bash
curl -X GET "https://api.verifik.co/v2/ec/cedula?documentType=CCEC&documentNumber=0102260098" \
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

        "documentNumber": "0102260098",

        "documentType": "CCEC",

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

## 91. Multas de Placas de Vehículos en Ecuador

**Ubicación en la colección:** v2 › ec › vehículo › placa › multas › Multas de Placas de Vehículos en Ecuador

**Qué hace (resumen):**

La API de Multas de Placas de Vehículos en Ecuador te permite obtener información sobre las multas asociadas con la placa de un vehículo en Ecuador. Esta API proporciona detalles como la información de registro del vehículo, incluyendo el número de placa, clase y modelo. También muestra el estado actual, tipo de servicio y fecha de vencimiento del registro. Además, la API muestra cualquier multa pendiente asociada con la placa de la licencia.

Esta información es útil para personas y empresas que deseen estar al día con las multas asociadas a sus vehículos y mantener el cumplimiento de las leyes de tránsito ecuatorianas.

**Tipo de consulta:** `GET`

**Ejemplo de dirección completa** (con valores de ejemplo):

```
https://api.verifik.co/v2/ec/vehiculo/placa?plate=PBB3239
```

**Parámetros en la dirección (después del `?`):**

| Nombre | Valor de ejemplo | Notas |
| --- | --- | --- |
| plate | PBB3239 | (Required) Número de placa a consultar, sin espacios ni puntos. |

**Cabeceras habituales:**

| Nombre | Valor de ejemplo |
| --- | --- |
| Accept | application/json |

**Ejemplo con la herramienta `curl` (para quien lo pida tu equipo técnico):**

```bash
curl -X GET "https://api.verifik.co/v2/ec/vehiculo/placa?plate=PBB3239" \
  -H "Accept: application/json"
```

**Ejemplos de respuesta que guarda Postman:**

- **HTTP 200 (OK)**

```json
{

    "data": {

        "plate": "PBB3239",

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

## 92. API de Búsqueda de Información de Vehículos

**Ubicación en la colección:** v2 › ec › vehículo › placa › API de Búsqueda de Información de Vehículos

**Qué hace (resumen):**

Con la API de Búsqueda de Información de Vehículos para Placas de Ecuador, puedes obtener fácilmente información valiosa sobre un vehículo simplemente ingresando su número de placa. Obtén detalles como la marca y modelo del vehículo, su año de fabricación y la fecha de su última matriculación. También podrás conocer cuándo vence la matriculación del vehículo, su estado de servicio y si tiene alguna restricción en su venta. Además, la API puede proporcionar información adicional sobre el cilindraje, color y marca del vehículo.

Esta API es ideal para cualquier persona que esté buscando comprar o vender un automóvil usado en Ecuador, o para empresas que necesiten verificar información de vehículos para sus operaciones.

**Tipo de consulta:** `GET`

**Ejemplo de dirección completa** (con valores de ejemplo):

```
https://api.verifik.co/v2/ec/vehiculo/placa/multas?plate=ABB4568
```

**Parámetros en la dirección (después del `?`):**

| Nombre | Valor de ejemplo | Notas |
| --- | --- | --- |
| plate | ABB4568 |  |

**Cabeceras habituales:**

| Nombre | Valor de ejemplo |
| --- | --- |
| Accept | application/json |

**Ejemplo con la herramienta `curl` (para quien lo pida tu equipo técnico):**

```bash
curl -X GET "https://api.verifik.co/v2/ec/vehiculo/placa/multas?plate=ABB4568" \
  -H "Accept: application/json"
```

**Ejemplos de respuesta que guarda Postman:**

- **HTTP 200 (OK)**

```json
{

    "data": {

        "plate": "ABB4568",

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

## 93. EMPRESA

**Ubicación en la colección:** v2 › ec › company › EMPRESA

**Qué hace (resumen):**

Método para consultar informacion de una empresa de Ecuador.

**Tipo de consulta:** `GET`

**Ejemplo de dirección completa** (con valores de ejemplo):

```
https://api.verifik.co/v2/ec/company?documentType=RUCEC&documentNumber=1790008959001
```

**Parámetros en la dirección (después del `?`):**

| Nombre | Valor de ejemplo | Notas |
| --- | --- | --- |
| documentType | RUCEC | (Required) Tipo de documento. parámetro valido: RUCEC. |
| documentNumber | 1790008959001 | (Required) Numero de documento a consultar, sin espacios ni puntos y además debe ser de 13 dígitos. |

**Cabeceras habituales:**

| Nombre | Valor de ejemplo |
| --- | --- |
| Accept | application/json |

**Ejemplo con la herramienta `curl` (para quien lo pida tu equipo técnico):**

```bash
curl -X GET "https://api.verifik.co/v2/ec/company?documentType=RUCEC&documentNumber=1790008959001" \
  -H "Accept: application/json"
```

**Ejemplos de respuesta que guarda Postman:**

- **HTTP 200 (OK)**

```json
{

    "data": {

        "documentType": "RUCEC",

        "documentNumber": "1790008959001",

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
