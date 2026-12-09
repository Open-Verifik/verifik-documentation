# México — API pública Verifik

> Endpoints de México, sin indexar. Solo URL directa.

> Canonical docs: https://docs.verifik.co/verifik-es/london-stock-exchange-integration/mexico/
[English version](/london-stock-exchange-integration/mexico/) · **Español** (esta página)

# México

## 98. Identificación de Ciudadano Mexicano con CURP

**Ubicación en la colección:** v2 › mx › curp › Identificación de Ciudadano Mexicano con CURP

**Qué hace (resumen):**

La API de CURP te permite verificar fácilmente la identidad de ciudadanos mexicanos a través de su número de CURP. Con esta API, puedes obtener información personal importante como el nombre completo, fecha de nacimiento, nacionalidad y documento probatorio asociado a un número de CURP específico.

Los datos devueltos también incluyen detalles sobre el lugar de registro y otra información relevante, lo que la convierte en una herramienta esencial para la verificación de identidad y la prevención de fraudes.

**Tipo de consulta:** `GET`

**Ejemplo de dirección completa** (con valores de ejemplo):

```
https://api.verifik.co/v2/mx/curp?documentNumber=NUHA930929HSLXRL02&documentType=CURP
```

**Parámetros en la dirección (después del `?`):**

| Nombre | Valor de ejemplo | Notas |
| --- | --- | --- |
| documentNumber | NUHA930929HSLXRL02 | (Required) Documento de la persona a consultar, sin espacios ni puntos. |
| documentType | CURP | (Required) Tipo de documento. Parámetro valido: CURP. |

**Cabeceras habituales:**

| Nombre | Valor de ejemplo |
| --- | --- |
| Accept | application/json |

**Ejemplo con la herramienta `curl` (para quien lo pida tu equipo técnico):**

```bash
curl -X GET "https://api.verifik.co/v2/mx/curp?documentNumber=NUHA930929HSLXRL02&documentType=CURP" \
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

        "documentNumber": "NUHA930929HSLXRL02",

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

## 99. Verificación empresarial mexicana (FME)

**Ubicación en la colección:** v2 › mx › company › Mexico - Mexican Business Verification

**Qué hace (resumen):**

`GET /v2/mx/company` consulta una persona moral mexicana por **FME** (*Folio Mercantil Electrónico*). `documentType` debe ser **`FME`**. No es la API de CURP y no acepta `RFC` como `documentType`.

**Tipo de consulta:** `GET`

**Ejemplo de dirección completa** (con valores de ejemplo):

```
https://api.verifik.co/v2/mx/company?documentType=FME&documentNumber=N-2021007300
```

**Parámetros en la dirección (después del `?`):**

| Nombre | Valor de ejemplo | Notas |
| --- | --- | --- |
| documentType | FME | (Obligatorio) Tipo de documento. El único valor permitido es `FME`. |
| documentNumber | N-2021007300 | (Obligatorio) Identificador FME, por ejemplo `N-2021007300`. |

**Cabeceras habituales:**

| Nombre | Valor de ejemplo |
| --- | --- |
| Accept | application/json |

**Ejemplo con la herramienta `curl` (para quien lo pida tu equipo técnico):**

```bash
curl -X GET "https://api.verifik.co/v2/mx/company?documentType=FME&documentNumber=N-2021007300" \
  -H "Accept: application/json"
```

**Ejemplos de respuesta que guarda Postman:**

- **HTTP 200 (OK)**

```json
{

    "data": {

        "documentType": "FME",

        "documentNumber": "N-2021007300",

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

## 100. VEHÍCULO

**Ubicación en la colección:** v2 › mx › vehículo › placa › VEHÍCULO

**Qué hace (resumen):**

Método para obtener información complementaria y diversa de un vehículo, como tipo de carrocería, número de serial del chasis, el único parámetro que necesitas es la placa del vehículo a consultar.

**Tipo de consulta:** `GET`

**Ejemplo de dirección completa** (con valores de ejemplo):

```
https://api.verifik.co/v2/mx/vehiculo/placa?plate=MSE9670
```

**Parámetros en la dirección (después del `?`):**

| Nombre | Valor de ejemplo | Notas |
| --- | --- | --- |
| plate | MSE9670 |  |

**Cabeceras habituales:**

| Nombre | Valor de ejemplo |
| --- | --- |
| Accept | application/json |

**Ejemplo con la herramienta `curl` (para quien lo pida tu equipo técnico):**

```bash
curl -X GET "https://api.verifik.co/v2/mx/vehiculo/placa?plate=MSE9670" \
  -H "Accept: application/json"
```

**Ejemplos de respuesta que guarda Postman:**

- **HTTP 200 (OK)**

```json
{

    "data": {

        "plate": "MSE9670",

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

## 101. VEHÍCULO Copy

**Ubicación en la colección:** v2 › mx › vehículo › placa › VEHÍCULO Copy

**Qué hace (resumen):**

Método para obtener información complementaria y diversa de un vehículo, como tipo de carrocería, número de serial del chasis, el único parámetro que necesitas es la placa del vehículo a consultar.

**Tipo de consulta:** `GET`

**Ejemplo de dirección completa** (con valores de ejemplo):

```
https://api.verifik.co/v2/mx/vehiculo/placa?plate=338ER
```

**Parámetros en la dirección (después del `?`):**

| Nombre | Valor de ejemplo | Notas |
| --- | --- | --- |
| plate | 338ER | (Required) Placa del vehículo a consultar. |

**Cabeceras habituales:**

| Nombre | Valor de ejemplo |
| --- | --- |
| Accept | application/json |

**Ejemplo con la herramienta `curl` (para quien lo pida tu equipo técnico):**

```bash
curl -X GET "https://api.verifik.co/v2/mx/vehiculo/placa?plate=338ER" \
  -H "Accept: application/json"
```

**Ejemplos de respuesta que guarda Postman:**

- **HTTP 200 (OK)**

```json
{

    "data": {

        "plate": "338ER",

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
