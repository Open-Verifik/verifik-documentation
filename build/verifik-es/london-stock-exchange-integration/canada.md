# Canadá — API pública Verifik

> Endpoints de Canadá, sin indexar. Solo URL directa.

> Canonical docs: https://docs.verifik.co/verifik-es/london-stock-exchange-integration/canada/
[English version](/london-stock-exchange-integration/canada/) · **Español** (esta página)

# Canadá

## 15. Licencia Conductor Ontario

**Ubicación en la colección:** v2 › ca › ontario › driver-license › Licencia Conductor Ontario

**Qué hace (resumen):**

The Ontario Driver's License API allows you to quickly obtain essential information about a driver's license issued in the province of Ontario, Canada. By providing the document number, you can access details such as the license status and the associated verification number.

Use this API to validate and verify the authenticity of Ontario driver's licenses efficiently. Whether you need to confirm the validity of a driver's license for identification or regulatory purposes, this API provides accurate and up-to-date license information.

Integrate this API seamlessly into your systems to enhance your verification processes and maintain compliance with Ontario's driver's license requirements. Empower your applications with the capability to verify Ontario driver's licenses with ease.

**Tipo de consulta:** `GET`

**Ejemplo de dirección completa** (con valores de ejemplo):

```
https://api.verifik.co/v2/ca/ontario/driver-license?documentNumber=S62912794485721
```

**Parámetros en la dirección (después del `?`):**

| Nombre | Valor de ejemplo | Notas |
| --- | --- | --- |
| documentNumber | S62912794485721 | (Required) Driver's license to consult, all data must be entered exactly as found in this document, additionally keep in mind that it only applies to Ontario licenses, another license will fail for this service. |

**Cabeceras habituales:**

| Nombre | Valor de ejemplo |
| --- | --- |
| Accept | application/json |

**Ejemplo con la herramienta `curl` (para quien lo pida tu equipo técnico):**

```bash
curl -X GET "https://api.verifik.co/v2/ca/ontario/driver-license?documentNumber=S62912794485721" \
  -H "Accept: application/json"
```

**Ejemplos de respuesta que guarda Postman:**

- **HTTP 200 (OK)**

```json
{

    "data": {

        "documentNumber": "S62912794485721"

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

## 16. Empresas Canada

**Ubicación en la colección:** v2 › ca › company › Empresas Canada

**Qué hace (resumen):**

The Ontario Driver's License API allows you to quickly obtain essential information about a driver's license issued in the province of Ontario, Canada. By providing the document number, you can access details such as the license status and the associated verification number.

Use this API to validate and verify the authenticity of Ontario driver's licenses efficiently. Whether you need to confirm the validity of a driver's license for identification or regulatory purposes, this API provides accurate and up-to-date license information.

Integrate this API seamlessly into your systems to enhance your verification processes and maintain compliance with Ontario's driver's license requirements. Empower your applications with the capability to verify Ontario driver's licenses with ease.

**Tipo de consulta:** `GET`

**Ejemplo de dirección completa** (con valores de ejemplo):

```
https://api.verifik.co/v2/ca/company?business=BAI HENG PACKAGING SUPPLIES INC&province=ON
```

**Parámetros en la dirección (después del `?`):**

| Nombre | Valor de ejemplo | Notas |
| --- | --- | --- |
| business | BAI HENG PACKAGING SUPPLIES INC |  |
| province | ON |  |

**Cabeceras habituales:**

| Nombre | Valor de ejemplo |
| --- | --- |
| Accept | application/json |

**Ejemplo con la herramienta `curl` (para quien lo pida tu equipo técnico):**

```bash
curl -X GET "https://api.verifik.co/v2/ca/company?business=BAI HENG PACKAGING SUPPLIES INC&province=ON" \
  -H "Accept: application/json"
```

**Ejemplos de respuesta que guarda Postman:**

- **HTTP 200 (OK)**

```json
{

    "data": {

        "business": "BAI HENG PACKAGING SUPPLIES INC",

        "businessNumber": "783439201",

        "businessType": "ONTARIO BUSINESS CORP.",

        "compayName": "BAI HENG PACKAGING SUPPLIES INC.",

        "province": "ON",

        "regOfficeCity": "Richmond Hill",

        "regOfficeProvince": "Ontario",

        "registryId": "2859292",

        "status": "Active",

        "statusDate": "2021-08-10"

    },

    "signature": {

        "dateTime": "April 9, 2026 2:56 PM",

        "message": "Certified by Verifik.co"

    },

    "id": "M38Z1"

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
