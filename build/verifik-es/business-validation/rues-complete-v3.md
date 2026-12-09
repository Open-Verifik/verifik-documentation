# Colombia — RUES expediente completo (v3)

> Expediente completo en RUES por NIT y categoría mediante GET /v3/co/rues-complete.
> Canonical docs: https://docs.verifik.co/verifik-es/business-validation/rues-complete-v3/

Recupera información empresarial **completa** del registro RUES de Colombia (mismos parámetros que `GET /v3/co/rues`, con mucho más detalle en la respuesta).

## ¿Cuál endpoint usar?

| | **`GET /v3/co/rues`** (básico) | **`GET /v3/co/rues-complete`** (este API) |
| --- | --- | --- |
| **Uso** | Verificación KYB rápida; **resumen** por categoría | **Expediente completo** para onboarding o debida diligencia |
| **Datos típicos** | Campos principales de la categoría (ej. RM: razón social, NIT, cámara, estado de matrícula) | Registro mercantil, **actividades económicas**, **establecimientos**, **representantes legales**, etc. |
| **Parámetros** | `documentType` (**`NIT`**), `documentNumber`, `category` obligatoria | **Los mismos** |
| **Precio en catálogo** | Precio de lista **$0,30** por consulta (SmartCheck **$0,30**). Los planes pueden bajar el precio por llamada. | Precio de lista **$0,40** por consulta (SmartCheck **$0,40**) porque agrega más datos oficiales. Los planes pueden bajar el precio por llamada. |

Usa el endpoint **básico** para confirmar existencia e identificadores. Usa **completo** cuando necesites representantes, actividades, establecimientos o un registro firmado para cumplimiento.

Ver también: [Colombia — Consulta RUES (v3)](/verifik-es/business-validation/colombia-rues-v3).

### Endpoint

```
GET https://api.verifik.co/v3/co/rues-complete
```

También disponible como `GET https://verifik.app/v3/co/rues-complete` (misma ruta en el host de la aplicación).

### Headers

| Name | Value |
| --- | --- |
| Accept | `application/json` |
| Authorization | `Bearer <token>` |

### Parámetros

| Name | Type | Required | Description |
| --- | --- | --- | --- |
| `documentType` | string | Sí | Debe ser **`NIT`**. |
| `documentNumber` | string | Sí | NIT; el servidor elimina caracteres no alfanuméricos. |
| `category` | string | Sí | Obligatoria. Una de **`RM`**, **`PROP`**, **`RUNEOL`**, **`RNT`**, **`ESAL`**, **`RESAL`**, **`JUEGOS`**, **`EXTRANJERAS`**. |

### Notas

- Esta ruta solo admite los parámetros anteriores. **`municipality`**, **`chamber`** y **`page`** **no** forman parte de **`GET /v3/co/rues-complete`**.
- Para un **resumen** más ligero, usa **`GET /v3/co/rues`** ([Colombia — Consulta RUES (v3)](/verifik-es/business-validation/colombia-rues-v3)).
- **Precio:** la consulta completa tiene un costo mayor que la básica porque Verifik consolida más detalle de RUES (representantes, actividades, establecimientos, etc.) en una sola respuesta firmada.

### Solicitud

#### Node.js

```javascript
import axios from "axios";

const { data } = await axios.get(
  "https://api.verifik.co/v3/co/rues-complete",
  {
    params: { category: "RM", documentNumber: "1121329661", documentType: "NIT" },
    headers: { Accept: "application/json", Authorization: `Bearer ${process.env.VERIFIK_TOKEN}` },
  }
);
console.log(data);
```

#### Python

```python
import os, requests

url = "https://api.verifik.co/v3/co/rues-complete"
headers = {
    "Accept": "application/json",
    "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"
}
params = {"category": "RM", "documentNumber": "1121329661", "documentType": "NIT"}
r = requests.get(url, headers=headers, params=params)
print(r.json())
```

### Respuesta

#### 200

```json
{
  "data": {
    "commercialRegistry": {
      "NIT": "1121329661",
      "acronym": null,
      "businessName": "ANUAR DE JESUS HERNANDEZ GARCIA",
      "chamberCommerce": "VALLEDUPAR",
      "commercialAddress": null,
      "companyLocation": "VALLEDUPAR",
      "companyType": "PERSONA NATURAL",
      "email": null,
      "enrollmentDate": "2017-07-10",
      "idRm": "390000145954",
      "lastRenewedYear": "2018",
      "lastUpdatedDate": "2023-04-20",
      "legalRepresentatives": {
        "faculty": "",
        "legalRepresentatives": []
      },
      "organizationType": "PERSONA NATURAL",
      "reasonForCancellation": "SOCIEDAD COMERCIAL",
      "registrationNumber": "0000145954",
      "registrationStatus": "CANCELADA",
      "renewalDate": "2018-03-28"
    },
    "economicActivities": [
      {
        "code": "9521",
        "description": "Mantenimiento y reparación de aparatos electrónicos de consumo",
        "name": "ciiu_act_econ_pri"
      },
      {
        "code": "9511",
        "description": "Mantenimiento y reparación de computadores y de equipo periférico",
        "name": "ciiu_act_econ_sec"
      },
      {
        "code": "9512",
        "description": "Mantenimiento y reparación de equipos de comunicación",
        "name": "ciiu3"
      },
      {
        "code": "4741",
        "description": "Comercio al por menor de computadores, equipos periféricos, programas de informática y equipos de telecomunicaciones en establecimientos especializados",
        "name": "ciiu4"
      }
    ],
    "establishmentOwner": [
      {
        "abbreviation": "",
        "businessName": "INGEEN SOLUCIONES",
        "chamberCode": "39",
        "chamberDescription": "VALLEDUPAR",
        "codeClassIdentification": "06",
        "companyTypeCode": "02",
        "companyTypeDescription": "SOCIEDAD COMERCIAL",
        "digitVerification": " ",
        "lastYearRenewed": "2018",
        "legalOrganizationCode": "02",
        "legalOrganizationDescription": "ESTABLECIMIENTOS DE COMERCIO",
        "numberIdentification": "00000000000000",
        "registration": "0000148365",
        "registrationCategory": "ESTABLECIMIENTO DE COMERCIO",
        "registrationCategoryCode": "04",
        "registrationDate": "2017-10-13",
        "registrationStatusCode": "03",
        "registrationStatusDescription": "CANCELADA",
        "renewalDate": "2018-03-28"
      }
    ]
  },
  "signature": {
    "dateTime": "October 6, 2025 3:11 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "2VTPR"
}
```

Categoría: `PROP`

```json
{
  "data": {
    "RUPActivities": [
      {
        "codeUnspsc": "41101500",
        "descripcion": "Equipo - suministros para la mezcla, la dispersión - la homogeneización en laboratorio"
      },
      {
        "codeUnspsc": "41103000",
        "descripcion": "Equipo de enfriamiento para laboratorio"
      },
      {
        "codeUnspsc": "41103700",
        "descripcion": "Cubetas de laboratorio"
      },
      "...",
    ],
    "commercialRegistry": {
      "NIT": "824005670",
      "businessName": "DISTRIBUIDORA FARMACENTRO S.A.S.",
      "chamberCommerce": "VALLEDUPAR",
      "fullNit": "824005670-7",
      "idRup": "39000000001547",
      "identificationNumber": "00000824005670",
      "proponentRegistration": "000000001547",
      "proponentsStatusDescription": "NORMAL",
      "registrationDate": "2021-05-20",
      "renewalDate": "2025-06-20"
    },
    "finesAndSanctions": {
      "contracts": [],
      "fines": [],
      "sanctions": []
    },
    "news": [
      {
        "act": "RENOVACIÓN",
        "businessName": "DISTRIBUIDORA FARMACENTRO S.A.S.",
        "chamber": "VALLEDUPAR",
        "publicationDate": "2025-06-20",
        "publicationTime": "05:18",
        "registrationDate": "2025-06-20",
        "registrationTime": "17:18",
        "title": "RENOVACION DEL PROPONENTE DISTRIBUIDORA FARMACENTRO S.A.S."
      }
    ]
  },
  "signature": {
    "dateTime": "October 6, 2025 3:23 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "U4DVB"
}
```

Categoría `JUEGOS`
```json
{
  "data": {
    "commercialRegistry": {
      "NIT": "802013432",
      "acronym": null,
      "businessName": "UNION DE EMPRESARIO DE APUESTAS PERMANENTES DEL ATLANTICO S.A. \"UNIA\nPUESTAS S.A. EN LIQUIDACION",
      "commercialAddress": null,
      "companyType": "SOCIEDAD ANONIMA",
      "email": null,
      "enrollmentDate": "2000-12-05",
      "idRm": "30000303543",
      "lastRenewedYear": "2016",
      "lastUpdatedDate": "2023-05-09",
      "legalRepresentatives": {
        "faculty": "Cargo/Nombre IdentificaciónDepositario Provisional Noriega Montealegre Carla Andrea CC. 55066517ADMINISTRACION: La sociedad tendra para su direccion, administracio n y representacion los siguientes organos: Asamblea General de Soci os; Junta Directiva, y Gerencia.",
        "legalRepresentatives": [
          [
            {
              "documentNumber": "55066517",
              "documentType": "CC",
              "name": "Noriega Montealegre Carla Andrea",
              "role": "Representante Legal"
            }
          ]
        ]
      },
      "organizationType": "SOCIEDAD ó PERSONA JURIDICA PRINCIPAL ó ESAL",
      "reasonForCancellation": "SOCIEDAD COMERCIAL",
      "registrationNumber": "0000303543",
      "renewalDate": "2016-06-16"
    },
    "economicActivities": [
      {
        "code": "6810",
        "description": "Actividades inmobiliarias realizadas con bienes propios o arrendados",
        "name": "ciiu_act_econ_pri"
      },
      {
        "code": "9200",
        "description": "Actividades de juegos de azar y apuestas",
        "name": "ciiu_act_econ_sec"
      }
    ],
    "establishmentOwner": [
      {
        "abbreviation": "                                                                                                    ",
        "businessName": "CENTRO PAGO DE PREMIOS",
        "chamberCode": "03",
        "chamberDescription": "BARRANQUILLA",
        "codeClassIdentification": "06",
        "companyTypeCode": "02",
        "companyTypeDescription": "SOCIEDAD COMERCIAL",
        "digitVerification": "0",
        "lastYearRenewed": "2016",
        "legalOrganizationCode": "02",
        "legalOrganizationDescription": "ESTABLECIMIENTOS DE COMERCIO",
        "numberIdentification": "00000000000000",
        "registration": "0000313204",
        "registrationCategory": "ESTABLECIMIENTO DE COMERCIO",
        "registrationCategoryCode": "04",
        "registrationDate": "2001-06-15",
        "registrationStatusCode": "01",
        "registrationStatusDescription": "ACTIVA",
        "renewalDate": "2016-06-16"
      }
    ]
  },
  "signature": {
    "dateTime": "October 6, 2025 3:23 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "F3QY1"
}

```

#### 409

```json
{
  "code": "MissingParameter",
  "message": "missing documentType\n"
}
```

```json
{
  "code": "MissingParameter",
  "message": "missing documentNumber\n"
}
```

#### 404

```json
{
  "code": "NotFound",
  "message": "Record not found."
}
```
