# Guatemala — API pública Verifik

> Endpoints de Guatemala, sin indexar. Solo URL directa.

> Canonical docs: https://docs.verifik.co/verifik-es/london-stock-exchange-integration/guatemala/
[English version](/london-stock-exchange-integration/guatemala/) · **Español** (esta página)

# Guatemala

## 95. Cedula Guatemala

**Ubicación en la colección:** v2 › gt › cedula › Cedula Guatemala

**Qué hace (resumen):**

La API de verificación de identidad guatemalteca valida el CUI de un ciudadano contra registros oficiales del SAT. Debes enviar **`documentType`**, **`documentNumber`** y **`dateOfBirth`** (`DD/MM/YYYY`). La API devuelve el nombre completo del titular, nombre y apellidos por separado, y metadatos del documento.

**Tipo de consulta:** `GET`

**Ejemplo de dirección completa** (con valores de ejemplo):

```
https://api.verifik.co/v2/gt/cedula?documentType=CUI&documentNumber=2222624190903&dateOfBirth=12/03/1984
```

**Parámetros en la dirección (después del `?`):**

| Nombre | Valor de ejemplo | Notas |
| --- | --- | --- |
| documentType | CUI | Valor permitido: `CUI`. |
| documentNumber | 2222624190903 | Número de documento a consultar, sin espacios ni puntos. |
| dateOfBirth | 12/03/1984 | **(Obligatorio)** Fecha de nacimiento. Formato DD/MM/YYYY (día/mes/año). |

**Cabeceras habituales:**

| Nombre | Valor de ejemplo |
| --- | --- |
| Accept | application/json |
| Authorization | Bearer \<token\> |

**Ejemplo con la herramienta `curl` (para quien lo pida tu equipo técnico):**

```bash
curl -X GET "https://api.verifik.co/v2/gt/cedula?documentType=CUI&documentNumber=2222624190903&dateOfBirth=12/03/1984" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer TU_TOKEN"
```

**Ejemplos de respuesta que guarda Postman:**

- **HTTP 200 (OK)**

```json
{
    "data": {
        "arrayName": [
            "ERICK",
            "ROBERTO",
            "RAMIREZ",
            "MORALES"
        ],
        "documentNumber": "2222624190903",
        "documentType": "CUI",
        "firstName": "ERICK ROBERTO",
        "fullName": "ERICK ROBERTO RAMIREZ MORALES",
        "lastName": "RAMIREZ MORALES"
    },
    "signature": {
        "dateTime": "January 16, 2024 3:44 PM",
        "message": "Certified by Verifik.co"
    },
    "id": "GT001"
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
    "message": "missing dateOfBirth\n"
}
```

---

## 96. Cedula Guatemala extra

**Ubicación en la colección:** v2 › gt › cedula › Cedula Guatemala extra

**Qué hace (resumen):**

Misma consulta de identidad que el endpoint estándar de Guatemala, con campos adicionales como **fecha de nacimiento** y **género** desde registros individuales del SAT. Requiere **`documentType`**, **`documentNumber`** y **`dateOfBirth`** (`DD/MM/YYYY`).

**Tipo de consulta:** `GET`

**Ejemplo de dirección completa** (con valores de ejemplo):

```
https://api.verifik.co/v2/gt/cedula/extra?documentType=CUI&documentNumber=2222624190903&dateOfBirth=12/03/1984
```

**Parámetros en la dirección (después del `?`):**

| Nombre | Valor de ejemplo | Notas |
| --- | --- | --- |
| documentType | CUI | Valor permitido: `CUI`. |
| documentNumber | 2222624190903 | Número de documento a consultar, sin espacios ni puntos. |
| dateOfBirth | 12/03/1984 | **(Obligatorio)** Fecha de nacimiento. Formato DD/MM/YYYY (día/mes/año). |

**Cabeceras habituales:**

| Nombre | Valor de ejemplo |
| --- | --- |
| Accept | application/json |
| Authorization | Bearer \<token\> |

**Ejemplo con la herramienta `curl` (para quien lo pida tu equipo técnico):**

```bash
curl -X GET "https://api.verifik.co/v2/gt/cedula/extra?documentType=CUI&documentNumber=2222624190903&dateOfBirth=12/03/1984" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer TU_TOKEN"
```

**Ejemplos de respuesta que guarda Postman:**

- **HTTP 200 (OK)**

```json
{
    "data": {
        "arrayName": [
            "ERICK",
            "ROBERTO",
            "RAMIREZ",
            "MORALES"
        ],
        "birthDate": "1984-03-12",
        "documentNumber": "2222624190903",
        "documentType": "CUI",
        "firstName": "ERICK ROBERTO",
        "fullName": "ERICK ROBERTO RAMIREZ MORALES",
        "gender": "MASCULINO",
        "lastName": "RAMIREZ MORALES"
    },
    "signature": {
        "dateTime": "January 15, 2026 1:56 PM",
        "message": "Certified by Verifik.co"
    },
    "id": "OQPT8"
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
    "message": "missing dateOfBirth\n"
}
```

---
