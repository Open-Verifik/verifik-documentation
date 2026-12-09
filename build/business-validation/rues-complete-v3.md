# Colombia - RUES Complete Business Validation (v3)

> Retrieve complete Colombian business information from RUES with Verifik's KYB API. Connect with official sources and verify comprehensive business data.
> Canonical docs: https://docs.verifik.co/business-validation/rues-complete-v3/

Verifik's RUES Complete Business Validation API helps you retrieve comprehensive business information from Colombia's RUES (Registro Único Empresarial y Social) registry. It's designed to streamline your KYB (Know Your Business) processes, prevent fraud, and ensure you meet all regulatory requirements effortlessly.

We built this integration for businesses that need a fast, secure, and automated way to access complete business information for Colombian companies, partners, or vendors.

## What does this API validate?

Our API connects directly with official RUES records to validate:

-   **Company Name & NIT Number**: Supports *Número de Identificación Tributaria* (NIT).
-   **Complete Business Information**: Returns commercial registry data, economic activities, establishment owners, legal representatives, and more.
-   **Multiple categories**: Same required registry lines as **`/v3/co/rues`** — **RM** (Registro Mercantil), **PROP**, **RUNEOL**, **RNT**, **ESAL**, **RESAL**, **JUEGOS**, **EXTRANJERAS** (see parameters below).
-   **Company Match**: Confirms that the company information matches the NIT number and provides comprehensive business details.

By verifying these details, you can be confident that the company you're dealing with is legitimate and properly registered, significantly lowering the risk of fraud and ensuring compliance.

Retrieves **complete** Colombian business information from the RUES registry (same query parameters as `GET /v3/co/rues`, with a much richer response).

## Which endpoint should I use?

| | **`GET /v3/co/rues`** (basic) | **`GET /v3/co/rues-complete`** (this API) |
| --- | --- | --- |
| **Purpose** | Fast KYB check; category-specific **summary** | Full **dossier** for onboarding or enhanced due diligence |
| **Typical fields** | Core registry fields for the chosen category (e.g. RM: name, NIT, chamber, matrícula status) | Commercial registry, **economic activities**, **establishments**, **legal representatives**, and related blocks |
| **Parameters** | `documentType` (**`NIT`**), `documentNumber`, required `category` | **Same** |
| **Catalog pricing** | List price **$0.30** per call (SmartCheck price **$0.30**). Subscribed plans can be lower. | List price **$0.40** per call (SmartCheck price **$0.40**) because more upstream data is aggregated. Subscribed plans can be lower. |

Use the **basic** endpoint when you only need to confirm registration and key identifiers. Use **complete** when you need representatives, activities, establishments, or a signed full record for compliance workflows.

See also: [Colombia — RUES business lookup (v3)](/business-validation/colombia-rues-v3).

## API Reference

### Endpoint

```
GET https://api.verifik.co/v3/co/rues-complete
```

Also available at `GET https://verifik.app/v3/co/rues-complete` (same path on the app host).

### Headers

| Name | Value |
| --- | --- |
| Accept | `application/json` |
| Authorization | `Bearer <token>` |

### Parameters

| Name | Type | Required | Description |
| --- | --- | --- | --- |
| `documentType` | string | Yes | Must be **`NIT`**. |
| `documentNumber` | string | Yes | Tax ID; non-alphanumeric characters are stripped server-side. |
| `category` | string | Yes | Required registry line: **`RM`**, **`PROP`**, **`RUNEOL`**, **`RNT`**, **`ESAL`**, **`RESAL`**, **`JUEGOS`**, **`EXTRANJERAS`**. |

### Notes

- This route accepts **only** the parameters above. **`municipality`**, **`chamber`**, and **`page`** are **not** supported on **`GET /v3/co/rues-complete`**.
- For a **lighter** summary (same query shape), use **`GET /v3/co/rues`** ([Colombia RUES business lookup (v3)](/business-validation/colombia-rues-v3)).
- **Pricing:** the complete pull costs more than the basic lookup because Verifik aggregates additional RUES detail (representatives, activities, establishments, etc.) in one signed response.

### Request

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

### Response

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

Category: `PROP`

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
      }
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
      },
      {
        "act": "RENOVACIÓN",
        "businessName": "DISTRIBUIDORA FARMACENTRO S.A.S.",
        "chamber": "VALLEDUPAR",
        "publicationDate": "2024-05-06",
        "publicationTime": "14:06",
        "registrationDate": "2024-05-06",
        "registrationTime": "14:06",
        "title": "RENOVACION DEL PROPONENTE"
      },
      {
        "act": "RENOVACIÓN",
        "businessName": "DISTRIBUIDORA FARMACENTRO S.A.S.",
        "chamber": "VALLEDUPAR",
        "publicationDate": "2023-06-21",
        "publicationTime": "09:32",
        "registrationDate": "2023-06-21",
        "registrationTime": "09:32",
        "title": "RENOVACION DEL PROPONENTE"
      },
      {
        "act": "RENOVACIÓN",
        "businessName": "DISTRIBUIDORA FARMACENTRO S.A.S.",
        "chamber": "VALLEDUPAR",
        "publicationDate": "2022-05-19",
        "publicationTime": "08:20",
        "registrationDate": "2022-05-19",
        "registrationTime": "08:20",
        "title": "RENOVACION DEL PROPONENTE"
      },
      {
        "act": "INSCRIPCIÓN",
        "businessName": "DISTRIBUIDORA FARMACENTRO S.A.S.",
        "chamber": "VALLEDUPAR",
        "publicationDate": "2021-05-20",
        "publicationTime": "16:19",
        "registrationDate": "2021-05-20",
        "registrationTime": "16:19",
        "title": "INSCRIPCION DEL PROPONENTE"
      },
      {
        "act": "CESACIÓN DE EEFECTOS",
        "businessName": "DISTRIBUIDORA FARMACENTRO S.A.S.",
        "chamber": "VALLEDUPAR",
        "publicationDate": "2020-07-08",
        "publicationTime": "15:16",
        "registrationDate": "2020-07-08",
        "registrationTime": "15:16",
        "title": "CESACION DE EFECTOS DE LA INSCRIPCION"
      },
      {
        "act": "INSCRIPCIÓN",
        "businessName": "DISTRIBUIDORA FARMACENTRO S.A.S.",
        "chamber": "VALLEDUPAR",
        "publicationDate": "2019-06-27",
        "publicationTime": "08:22",
        "registrationDate": "2019-06-27",
        "registrationTime": "08:22",
        "title": "INSCRIPCION DEL PROPONENTE"
      },
      {
        "act": "CESACIÓN DE EEFECTOS",
        "businessName": "DISTRIBUIDORA FARMAPOS S.A.S.",
        "chamber": "VALLEDUPAR",
        "publicationDate": "2018-04-07",
        "publicationTime": "12:16",
        "registrationDate": "2018-04-07",
        "registrationTime": "12:17",
        "title": "CESACION DE EFECTOS DE LA INSCRIPCION"
      },
      {
        "act": "INSCRIPCIÓN",
        "businessName": "DISTRIBUIDORA FARMAPOS S.A.S.",
        "chamber": "VALLEDUPAR",
        "publicationDate": "2017-09-26",
        "publicationTime": "08:58",
        "registrationDate": "2017-09-26",
        "registrationTime": "08:59",
        "title": "INSCRIPCION DEL PROPONENTE"
      },
      {
        "act": "CESACIÓN DE EEFECTOS",
        "businessName": "DISTRIBUIDORA FARMAPOS S.A.S.",
        "chamber": "VALLEDUPAR",
        "publicationDate": "2017-04-08",
        "publicationTime": "13:20",
        "registrationDate": "2017-04-08",
        "registrationTime": "13:22",
        "title": "CESACION DE EFECTOS DE LA INSCRIPCION"
      },
      {
        "act": "INSCRIPCIÓN",
        "businessName": "DISTRIBUIDORA FARMAPOS S.A.S.",
        "chamber": "VALLEDUPAR",
        "publicationDate": "2016-10-06",
        "publicationTime": "16:56",
        "registrationDate": "2016-10-06",
        "registrationTime": "16:55",
        "title": "INSCRIPCION DEL PROPONENTE"
      },
      {
        "act": "INSCRIPCIÓN",
        "businessName": "DISTRIBUIDORA FARMAPOS S.A.S.",
        "chamber": "VALLEDUPAR",
        "publicationDate": "2015-03-11",
        "publicationTime": "18:16",
        "registrationDate": "2015-03-11",
        "registrationTime": "18:16",
        "title": "INSCRIPCION DEL PROPONENTE"
      },
      {
        "act": "INSCRIPCIÓN",
        "businessName": "DISTRIBUIDORA FARMAPOS S.A.S.",
        "chamber": "VALLEDUPAR",
        "publicationDate": "2012-02-27",
        "publicationTime": "09:06",
        "registrationDate": "2012-02-27",
        "registrationTime": "09:26",
        "title": "Que se clasificó como Proveedor, y se calificó de la siguiente manera: Capacidad máxima de contratación  de             5.092,04 SMMLV como Proveedor."
      },
      {
        "act": "INSCRIPCIÓN",
        "businessName": "DISTRIBUIDORA FARMAPOS LTDA",
        "chamber": "VALLEDUPAR",
        "publicationDate": "2010-09-23",
        "publicationTime": "17:23",
        "registrationDate": "2010-09-23",
        "registrationTime": "17:47",
        "title": "Que se clasificó como Proveedor, y se calificó de la siguiente manera: Capacidad máxima de contratación  de             4.576,28 SMMLV como Proveedor."
      },
      {
        "act": "INSCRIPCIÓN",
        "businessName": "DISTRIBUIDORA FARMAPOS LTDA",
        "chamber": "VALLEDUPAR",
        "publicationDate": "2009-07-08",
        "publicationTime": "16:49",
        "registrationDate": "2009-07-08",
        "registrationTime": "17:05",
        "title": "Que se clasificó como Proveedor, y se calificó de la siguiente manera: Capacidad máxima de contratación  de             4.671,92 SMMLV como Proveedor."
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

Category `JUEGOS`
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
        "faculty": "Cargo/Nombre IdentificaciónDepositario Provisional Noriega Montealegre Carla Andrea CC. 55066517ADMINISTRACION: La sociedad tendra para su direccion, administracio n y representacion los siguientes organos: Asamblea General de Soci os; Junta Directiva, y Gerencia. Son funciones de la Asamblea Gener al, entre otras: Autorizar la constitucion de sociedades filiales o subsidiarias para el desarrollo de actividades o negocios comprend idos dentro del objeto social, autorizando los aportes en dinero, b ienes o servicios; asi como proponer la liquidacion de tales socied ades y disponer la enajenacion de las cuotas sociales, derechos o a cciones en ellas. La Junta Directiva como organo de administracion de la sociedad, tendra atribuciones para ordenar que se ejecuten o celebren los actos o contratos comprendidos dentro del objeto socia l y podra adoptar las determinaciones necesarias para el cumplimien to del objeto social, teniendo en especial las siguientes funciones , entre otras: Disponer sobre la apertura o cierre de Sucursales o agencias, dentro o fuera del domicilio social; autorizar previament e las operaciones, compras y contratos cuando la cuantia de estos s ea o exceda los cien (100) salarios minimos legales mensuales vigen tes, y en todo caso cuando tengan por objeto adquirir, hipotecar o gravar en cualquier forma el dominio de los bienes raices y en gene ral la autorizacion de contratos cuya cuantia sea o exceda el limit e anterior mente anotado; autorizar, por via general, liberalidades , beneficios o prestaciones de caracter extralegal en favor del per sonal de la sociedad; autorizar al Gerente y a los miembros de la J unta, para enajenar o adquirir acciones de la compania; autorizar a l Gerente para que solicite que se admita a la compania la celebrac ion del concordato preventivo con sus acreedores. La Junta Directiv a podra delegar en el Gerente de la sociedad, cuando lo juzgue opor tuno, para casos especiales y pro-tempore, alguna o algunas de las funciones enumeradas en el articulo precedente,siempre que por su n aturaleza sean delegables y no se encuentre prohibida su delegacion . La administracion inmediata de la sociedad, su representacion leg al y la gestion de los negocios sociales estara a cargo de un Geren te. En caso de ausencia temporal del Gerente, este sera reemplazado por el Presidente de la Junta Directiva y a falta de este por los miembros principales de la Junta segun el orden de su designacion, y a falta de estos, por sus respectivos suplentes, en igual orden. El Gerente es un mandatario con representacion, investido de funcio nes ejecutivas y administrativas y como tal tiene a su cargo la rep resentacion legal de la sociedad,la gestion comerciual y financiera de los negocios sociales, la responsabilidad de la accion administ rativa, la coordinacion y la supervision general de la empresa. Com o representante legal de la sociedad, el Gerente tiene facultades p ara ejecutar y celebrar, sin otras limitaciones que las stablecidas en los estatutos y la ley, todos los actos o contratos comprendido s dentro del objeto social o que tengan caracter simplemente prepar atorio, accesorio o complementario, y los que se relacionen directa mente con la existencia y el funcionamiento de la misma. El Gerente queda investido de poderes especiales para transigir, arbitrar y c omprometer los negocios sociales, promover o coadyuvar acciones jud iciales, administrativas o contencioso-administrativas en que la co mpania tenga interes e interponer los recursos que sean procedentes conforme a la ley; desistir de acciones judiciales o recursos que interponga, novar obligaciones y creditos; dar o recibir bienes en pago, constituir apoderados judiciales, delegarles facultades, revo car mandatos y sustituciones. El Gerente no podra otorgar o suscrib ir titulos valores de contenido crediticio en nombre de la sociedad cuando falte la correspondiente contraprestacion cambiaria a favor de ella,a menos que sea expresamente autorizado por la Junta Direc tiva, y a condicion de que la sociedad derive provecho de la operac ion.",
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
      },
      {
        "code": "",
        "description": "",
        "name": "ciiu3"
      },
      {
        "code": "",
        "description": "",
        "name": "ciiu4"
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
      },
      {
        "abbreviation": "                                                                                                    ",
        "businessName": "UNIAPUESTAS S.A.",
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
        "registration": "0000303544",
        "registrationCategory": "ESTABLECIMIENTO DE COMERCIO",
        "registrationCategoryCode": "04",
        "registrationDate": "2000-12-05",
        "registrationStatusCode": "01",
        "registrationStatusDescription": "ACTIVA",
        "renewalDate": "2016-06-16"
      },
      {
        "abbreviation": "                                                                                                    ",
        "businessName": "UNIAPUESTAS S.A. BARANOA",
        "chamberCode": "03",
        "chamberDescription": "BARRANQUILLA",
        "codeClassIdentification": "06",
        "companyTypeCode": "02",
        "companyTypeDescription": "SOCIEDAD COMERCIAL",
        "digitVerification": "0",
        "lastYearRenewed": "2013",
        "legalOrganizationCode": "02",
        "legalOrganizationDescription": "ESTABLECIMIENTOS DE COMERCIO",
        "numberIdentification": "00000000000000",
        "registration": "0000472175",
        "registrationCategory": "ESTABLECIMIENTO DE COMERCIO",
        "registrationCategoryCode": "04",
        "registrationDate": "2009-01-20",
        "registrationStatusCode": "03",
        "registrationStatusDescription": "CANCELADA",
        "renewalDate": "2013-03-27"
      },
      {
        "abbreviation": "                                                                                                    ",
        "businessName": "UNIAPUESTAS S.A. CAMPO DE LA CRUZ",
        "chamberCode": "03",
        "chamberDescription": "BARRANQUILLA",
        "codeClassIdentification": "06",
        "companyTypeCode": "02",
        "companyTypeDescription": "SOCIEDAD COMERCIAL",
        "digitVerification": "0",
        "lastYearRenewed": "2013",
        "legalOrganizationCode": "02",
        "legalOrganizationDescription": "ESTABLECIMIENTOS DE COMERCIO",
        "numberIdentification": "00000000000000",
        "registration": "0000472167",
        "registrationCategory": "ESTABLECIMIENTO DE COMERCIO",
        "registrationCategoryCode": "04",
        "registrationDate": "2009-01-20",
        "registrationStatusCode": "03",
        "registrationStatusDescription": "CANCELADA",
        "renewalDate": "2013-03-27"
      },
      {
        "abbreviation": "                                                                                                    ",
        "businessName": "UNIAPUESTAS S.A. CANDELARIA",
        "chamberCode": "03",
        "chamberDescription": "BARRANQUILLA",
        "codeClassIdentification": "06",
        "companyTypeCode": "02",
        "companyTypeDescription": "SOCIEDAD COMERCIAL",
        "digitVerification": "0",
        "lastYearRenewed": "2013",
        "legalOrganizationCode": "02",
        "legalOrganizationDescription": "ESTABLECIMIENTOS DE COMERCIO",
        "numberIdentification": "00000000000000",
        "registration": "0000472173",
        "registrationCategory": "ESTABLECIMIENTO DE COMERCIO",
        "registrationCategoryCode": "04",
        "registrationDate": "2009-01-20",
        "registrationStatusCode": "03",
        "registrationStatusDescription": "CANCELADA",
        "renewalDate": "2013-03-27"
      },
      {
        "abbreviation": "                                                                                                    ",
        "businessName": "UNIAPUESTAS S.A. GALAPA",
        "chamberCode": "03",
        "chamberDescription": "BARRANQUILLA",
        "codeClassIdentification": "06",
        "companyTypeCode": "02",
        "companyTypeDescription": "SOCIEDAD COMERCIAL",
        "digitVerification": "0",
        "lastYearRenewed": "2013",
        "legalOrganizationCode": "02",
        "legalOrganizationDescription": "ESTABLECIMIENTOS DE COMERCIO",
        "numberIdentification": "00000000000000",
        "registration": "0000472171",
        "registrationCategory": "ESTABLECIMIENTO DE COMERCIO",
        "registrationCategoryCode": "04",
        "registrationDate": "2009-01-20",
        "registrationStatusCode": "03",
        "registrationStatusDescription": "CANCELADA",
        "renewalDate": "2013-03-27"
      },
      {
        "abbreviation": "                                                                                                    ",
        "businessName": "UNIAPUESTAS S.A. JUAN DE ACOSTA",
        "chamberCode": "03",
        "chamberDescription": "BARRANQUILLA",
        "codeClassIdentification": "06",
        "companyTypeCode": "02",
        "companyTypeDescription": "SOCIEDAD COMERCIAL",
        "digitVerification": "0",
        "lastYearRenewed": "2013",
        "legalOrganizationCode": "02",
        "legalOrganizationDescription": "ESTABLECIMIENTOS DE COMERCIO",
        "numberIdentification": "00000000000000",
        "registration": "0000472184",
        "registrationCategory": "ESTABLECIMIENTO DE COMERCIO",
        "registrationCategoryCode": "04",
        "registrationDate": "2009-01-20",
        "registrationStatusCode": "03",
        "registrationStatusDescription": "CANCELADA",
        "renewalDate": "2013-03-27"
      },
      {
        "abbreviation": "                                                                                                    ",
        "businessName": "UNIAPUESTAS S.A. MALAMBO",
        "chamberCode": "03",
        "chamberDescription": "BARRANQUILLA",
        "codeClassIdentification": "06",
        "companyTypeCode": "02",
        "companyTypeDescription": "SOCIEDAD COMERCIAL",
        "digitVerification": "0",
        "lastYearRenewed": "2013",
        "legalOrganizationCode": "02",
        "legalOrganizationDescription": "ESTABLECIMIENTOS DE COMERCIO",
        "numberIdentification": "00000000000000",
        "registration": "0000472174",
        "registrationCategory": "ESTABLECIMIENTO DE COMERCIO",
        "registrationCategoryCode": "04",
        "registrationDate": "2009-01-20",
        "registrationStatusCode": "03",
        "registrationStatusDescription": "CANCELADA",
        "renewalDate": "2013-03-27"
      },
      {
        "abbreviation": "                                                                                                    ",
        "businessName": "UNIAPUESTAS S.A. MANATI",
        "chamberCode": "03",
        "chamberDescription": "BARRANQUILLA",
        "codeClassIdentification": "06",
        "companyTypeCode": "02",
        "companyTypeDescription": "SOCIEDAD COMERCIAL",
        "digitVerification": "0",
        "lastYearRenewed": "2013",
        "legalOrganizationCode": "02",
        "legalOrganizationDescription": "ESTABLECIMIENTOS DE COMERCIO",
        "numberIdentification": "00000000000000",
        "registration": "0000472226",
        "registrationCategory": "ESTABLECIMIENTO DE COMERCIO",
        "registrationCategoryCode": "04",
        "registrationDate": "2009-01-20",
        "registrationStatusCode": "03",
        "registrationStatusDescription": "CANCELADA",
        "renewalDate": "2013-03-27"
      },
      {
        "abbreviation": "                                                                                                    ",
        "businessName": "UNIAPUESTAS S.A. PALMAR DE VARELA",
        "chamberCode": "03",
        "chamberDescription": "BARRANQUILLA",
        "codeClassIdentification": "06",
        "companyTypeCode": "02",
        "companyTypeDescription": "SOCIEDAD COMERCIAL",
        "digitVerification": "0",
        "lastYearRenewed": "2013",
        "legalOrganizationCode": "02",
        "legalOrganizationDescription": "ESTABLECIMIENTOS DE COMERCIO",
        "numberIdentification": "00000000000000",
        "registration": "0000472166",
        "registrationCategory": "ESTABLECIMIENTO DE COMERCIO",
        "registrationCategoryCode": "04",
        "registrationDate": "2009-01-20",
        "registrationStatusCode": "03",
        "registrationStatusDescription": "CANCELADA",
        "renewalDate": "2013-03-27"
      },
      {
        "abbreviation": "                                                                                                    ",
        "businessName": "UNIAPUESTAS S.A. POLONUEVO",
        "chamberCode": "03",
        "chamberDescription": "BARRANQUILLA",
        "codeClassIdentification": "06",
        "companyTypeCode": "02",
        "companyTypeDescription": "SOCIEDAD COMERCIAL",
        "digitVerification": "0",
        "lastYearRenewed": "2013",
        "legalOrganizationCode": "02",
        "legalOrganizationDescription": "ESTABLECIMIENTOS DE COMERCIO",
        "numberIdentification": "00000000000000",
        "registration": "0000472182",
        "registrationCategory": "ESTABLECIMIENTO DE COMERCIO",
        "registrationCategoryCode": "04",
        "registrationDate": "2009-01-20",
        "registrationStatusCode": "03",
        "registrationStatusDescription": "CANCELADA",
        "renewalDate": "2013-03-27"
      },
      {
        "abbreviation": "                                                                                                    ",
        "businessName": "UNIAPUESTAS S.A. PONEDERA",
        "chamberCode": "03",
        "chamberDescription": "BARRANQUILLA",
        "codeClassIdentification": "06",
        "companyTypeCode": "02",
        "companyTypeDescription": "SOCIEDAD COMERCIAL",
        "digitVerification": "0",
        "lastYearRenewed": "2013",
        "legalOrganizationCode": "02",
        "legalOrganizationDescription": "ESTABLECIMIENTOS DE COMERCIO",
        "numberIdentification": "00000000000000",
        "registration": "0000472168",
        "registrationCategory": "ESTABLECIMIENTO DE COMERCIO",
        "registrationCategoryCode": "04",
        "registrationDate": "2009-01-20",
        "registrationStatusCode": "03",
        "registrationStatusDescription": "CANCELADA",
        "renewalDate": "2013-03-27"
      },
      {
        "abbreviation": "                                                                                                    ",
        "businessName": "UNIAPUESTAS S.A. PUERTO COLOMBIA",
        "chamberCode": "03",
        "chamberDescription": "BARRANQUILLA",
        "codeClassIdentification": "06",
        "companyTypeCode": "02",
        "companyTypeDescription": "SOCIEDAD COMERCIAL",
        "digitVerification": "0",
        "lastYearRenewed": "2013",
        "legalOrganizationCode": "02",
        "legalOrganizationDescription": "ESTABLECIMIENTOS DE COMERCIO",
        "numberIdentification": "00000000000000",
        "registration": "0000472177",
        "registrationCategory": "ESTABLECIMIENTO DE COMERCIO",
        "registrationCategoryCode": "04",
        "registrationDate": "2009-01-20",
        "registrationStatusCode": "03",
        "registrationStatusDescription": "CANCELADA",
        "renewalDate": "2013-03-27"
      },
      {
        "abbreviation": "                                                                                                    ",
        "businessName": "UNIAPUESTAS S.A. REPELON",
        "chamberCode": "03",
        "chamberDescription": "BARRANQUILLA",
        "codeClassIdentification": "06",
        "companyTypeCode": "02",
        "companyTypeDescription": "SOCIEDAD COMERCIAL",
        "digitVerification": "0",
        "lastYearRenewed": "2013",
        "legalOrganizationCode": "02",
        "legalOrganizationDescription": "ESTABLECIMIENTOS DE COMERCIO",
        "numberIdentification": "00000000000000",
        "registration": "0000472170",
        "registrationCategory": "ESTABLECIMIENTO DE COMERCIO",
        "registrationCategoryCode": "04",
        "registrationDate": "2009-01-20",
        "registrationStatusCode": "03",
        "registrationStatusDescription": "CANCELADA",
        "renewalDate": "2013-03-27"
      },
      {
        "abbreviation": "                                                                                                    ",
        "businessName": "UNIAPUESTAS S.A. SABANAGRANDE",
        "chamberCode": "03",
        "chamberDescription": "BARRANQUILLA",
        "codeClassIdentification": "06",
        "companyTypeCode": "02",
        "companyTypeDescription": "SOCIEDAD COMERCIAL",
        "digitVerification": "0",
        "lastYearRenewed": "2013",
        "legalOrganizationCode": "02",
        "legalOrganizationDescription": "ESTABLECIMIENTOS DE COMERCIO",
        "numberIdentification": "00000000000000",
        "registration": "0000472179",
        "registrationCategory": "ESTABLECIMIENTO DE COMERCIO",
        "registrationCategoryCode": "04",
        "registrationDate": "2009-01-20",
        "registrationStatusCode": "03",
        "registrationStatusDescription": "CANCELADA",
        "renewalDate": "2013-03-27"
      },
      {
        "abbreviation": "                                                                                                    ",
        "businessName": "UNIAPUESTAS S.A. SABANALARGA",
        "chamberCode": "03",
        "chamberDescription": "BARRANQUILLA",
        "codeClassIdentification": "06",
        "companyTypeCode": "02",
        "companyTypeDescription": "SOCIEDAD COMERCIAL",
        "digitVerification": "0",
        "lastYearRenewed": "2013",
        "legalOrganizationCode": "02",
        "legalOrganizationDescription": "ESTABLECIMIENTOS DE COMERCIO",
        "numberIdentification": "00000000000000",
        "registration": "0000472169",
        "registrationCategory": "ESTABLECIMIENTO DE COMERCIO",
        "registrationCategoryCode": "04",
        "registrationDate": "2009-01-20",
        "registrationStatusCode": "03",
        "registrationStatusDescription": "CANCELADA",
        "renewalDate": "2013-03-27"
      },
      {
        "abbreviation": "                                                                                                    ",
        "businessName": "UNIAPUESTAS S.A. SANTA LUCIA",
        "chamberCode": "03",
        "chamberDescription": "BARRANQUILLA",
        "codeClassIdentification": "06",
        "companyTypeCode": "02",
        "companyTypeDescription": "SOCIEDAD COMERCIAL",
        "digitVerification": "0",
        "lastYearRenewed": "2013",
        "legalOrganizationCode": "02",
        "legalOrganizationDescription": "ESTABLECIMIENTOS DE COMERCIO",
        "numberIdentification": "00000000000000",
        "registration": "0000472172",
        "registrationCategory": "ESTABLECIMIENTO DE COMERCIO",
        "registrationCategoryCode": "04",
        "registrationDate": "2009-01-20",
        "registrationStatusCode": "03",
        "registrationStatusDescription": "CANCELADA",
        "renewalDate": "2013-03-27"
      },
      {
        "abbreviation": "                                                                                                    ",
        "businessName": "UNIAPUESTAS S.A. SANTO TOMAS",
        "chamberCode": "03",
        "chamberDescription": "BARRANQUILLA",
        "codeClassIdentification": "06",
        "companyTypeCode": "02",
        "companyTypeDescription": "SOCIEDAD COMERCIAL",
        "digitVerification": "0",
        "lastYearRenewed": "2013",
        "legalOrganizationCode": "02",
        "legalOrganizationDescription": "ESTABLECIMIENTOS DE COMERCIO",
        "numberIdentification": "00000000000000",
        "registration": "0000472180",
        "registrationCategory": "ESTABLECIMIENTO DE COMERCIO",
        "registrationCategoryCode": "04",
        "registrationDate": "2009-01-20",
        "registrationStatusCode": "03",
        "registrationStatusDescription": "CANCELADA",
        "renewalDate": "2013-03-27"
      },
      {
        "abbreviation": "                                                                                                    ",
        "businessName": "UNIAPUESTAS S.A. SOLEDAD 2000",
        "chamberCode": "03",
        "chamberDescription": "BARRANQUILLA",
        "codeClassIdentification": "06",
        "companyTypeCode": "02",
        "companyTypeDescription": "SOCIEDAD COMERCIAL",
        "digitVerification": "0",
        "lastYearRenewed": "2013",
        "legalOrganizationCode": "02",
        "legalOrganizationDescription": "ESTABLECIMIENTOS DE COMERCIO",
        "numberIdentification": "00000000000000",
        "registration": "0000472183",
        "registrationCategory": "ESTABLECIMIENTO DE COMERCIO",
        "registrationCategoryCode": "04",
        "registrationDate": "2009-01-20",
        "registrationStatusCode": "03",
        "registrationStatusDescription": "CANCELADA",
        "renewalDate": "2013-03-27"
      },
      {
        "abbreviation": "                                                                                                    ",
        "businessName": "UNIAPUESTAS S.A. SOLEDAD PLAZA",
        "chamberCode": "03",
        "chamberDescription": "BARRANQUILLA",
        "codeClassIdentification": "06",
        "companyTypeCode": "02",
        "companyTypeDescription": "SOCIEDAD COMERCIAL",
        "digitVerification": "0",
        "lastYearRenewed": "2013",
        "legalOrganizationCode": "02",
        "legalOrganizationDescription": "ESTABLECIMIENTOS DE COMERCIO",
        "numberIdentification": "00000000000000",
        "registration": "0000472181",
        "registrationCategory": "ESTABLECIMIENTO DE COMERCIO",
        "registrationCategoryCode": "04",
        "registrationDate": "2009-01-20",
        "registrationStatusCode": "03",
        "registrationStatusDescription": "CANCELADA",
        "renewalDate": "2013-03-27"
      },
      {
        "abbreviation": "                                                                                                    ",
        "businessName": "UNIAPUESTAS S.A. SUAN",
        "chamberCode": "03",
        "chamberDescription": "BARRANQUILLA",
        "codeClassIdentification": "06",
        "companyTypeCode": "02",
        "companyTypeDescription": "SOCIEDAD COMERCIAL",
        "digitVerification": "0",
        "lastYearRenewed": "2013",
        "legalOrganizationCode": "02",
        "legalOrganizationDescription": "ESTABLECIMIENTOS DE COMERCIO",
        "numberIdentification": "00000000000000",
        "registration": "0000472176",
        "registrationCategory": "ESTABLECIMIENTO DE COMERCIO",
        "registrationCategoryCode": "04",
        "registrationDate": "2009-01-20",
        "registrationStatusCode": "03",
        "registrationStatusDescription": "CANCELADA",
        "renewalDate": "2013-03-27"
      },
      {
        "abbreviation": "                                                                                                    ",
        "businessName": "UNIAPUESTAS S.A. TUBARA",
        "chamberCode": "03",
        "chamberDescription": "BARRANQUILLA",
        "codeClassIdentification": "06",
        "companyTypeCode": "02",
        "companyTypeDescription": "SOCIEDAD COMERCIAL",
        "digitVerification": "0",
        "lastYearRenewed": "2013",
        "legalOrganizationCode": "02",
        "legalOrganizationDescription": "ESTABLECIMIENTOS DE COMERCIO",
        "numberIdentification": "00000000000000",
        "registration": "0000472185",
        "registrationCategory": "ESTABLECIMIENTO DE COMERCIO",
        "registrationCategoryCode": "04",
        "registrationDate": "2009-01-20",
        "registrationStatusCode": "03",
        "registrationStatusDescription": "CANCELADA",
        "renewalDate": "2013-03-27"
      },
      {
        "abbreviation": "                                                                                                    ",
        "businessName": "UNIAPUESTAS S.A. USIACURI",
        "chamberCode": "03",
        "chamberDescription": "BARRANQUILLA",
        "codeClassIdentification": "06",
        "companyTypeCode": "02",
        "companyTypeDescription": "SOCIEDAD COMERCIAL",
        "digitVerification": "0",
        "lastYearRenewed": "2013",
        "legalOrganizationCode": "02",
        "legalOrganizationDescription": "ESTABLECIMIENTOS DE COMERCIO",
        "numberIdentification": "00000000000000",
        "registration": "0000472178",
        "registrationCategory": "ESTABLECIMIENTO DE COMERCIO",
        "registrationCategoryCode": "04",
        "registrationDate": "2009-01-20",
        "registrationStatusCode": "03",
        "registrationStatusDescription": "CANCELADA",
        "renewalDate": "2013-03-27"
      },
      {
        "abbreviation": "                                                                                                    ",
        "businessName": "UNIAPUESTAS S.A.LURUACO",
        "chamberCode": "03",
        "chamberDescription": "BARRANQUILLA",
        "codeClassIdentification": "06",
        "companyTypeCode": "02",
        "companyTypeDescription": "SOCIEDAD COMERCIAL",
        "digitVerification": "0",
        "lastYearRenewed": "2013",
        "legalOrganizationCode": "02",
        "legalOrganizationDescription": "ESTABLECIMIENTOS DE COMERCIO",
        "numberIdentification": "00000000000000",
        "registration": "0000472165",
        "registrationCategory": "ESTABLECIMIENTO DE COMERCIO",
        "registrationCategoryCode": "04",
        "registrationDate": "2009-01-20",
        "registrationStatusCode": "03",
        "registrationStatusDescription": "CANCELADA",
        "renewalDate": "2013-03-27"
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

Category: `RNT`

```json
{
    "data": {
        "commercialRegistry": {
            "ESTABLECIMIENTO": "ESTABLECIMIENTO",
            "NIT": "890700148",
            "businessName": "CAJA DE COMPENSACION FAMILIAR COMFENALCO TOLIMA",
            "chamberCommerce": "CAMARA DE COMERCIO DE IBAGUE",
            "commercialAddress": null,
            "department": null,
            "email": null,
            "employees": null,
            "idRnt": "3790",
            "landlinePhone": null,
            "lastRenewedYear": "",
            "legalRepresentativeIdNumber": null,
            "legalRepresentativeName": null,
            "mobilePhone": null,
            "municipality": null,
            "notificationAddress": null,
            "notificationDepartment": null,
            "notificationMunicipality": null,
            "notificationPhone": null,
            "providerEmail": null,
            "providerLegalName": null,
            "providerPhone": null,
            "registrationDate": "Invalid date",
            "rntTypeId": null,
            "status": "CANCELADO POR NO RENOVAR",
            "verificationDigit": null
        }
    },
    "signature": {
        "dateTime": "October 17, 2025 4:43 PM",
        "message": "Certified by Verifik.co"
    },
    "id": "XELHO"
}
```

Category: `RM`

```json
{
    "data": {
        "commercialRegistry": {
            "NIT": "901140289",
            "acronym": null,
            "businessName": "PICO GRUP S.A.S",
            "chamberCommerce": "PIEDEMONTE ARAUCANO",
            "commercialAddress": null,
            "companyLocation": "PIEDEMONTE ARAUCANO",
            "companyType": "SOCIEDADES POR ACCIONES SIMPLIFICADAS SAS",
            "email": null,
            "enrollmentDate": "2017-12-14",
            "idRm": "560000026379",
            "lastRenewedYear": "2022",
            "lastUpdatedDate": "2025-06-03",
            "legalRepresentatives": {
                "faculty": "REPRESENTACION LEGAL (PRINCIPALES) ****1116870475 - PICO SANTAMARIA DAVINSON ANDRESFACULTADES ****GERENTE. ACTUARA COMO REPRESENTANTE LEGAL DE LA SOCIEDAD EL GERENTE GENERAL EN EJERCICIO DEL CARGO. EL GERENTE TENDRÁ LA ADMINISTRACIÓN Y GESTIÓN DE LOS NEGOCIOS SOCIALES CON SUJECIÓN A LA LEY, LOS ESTATUTOS SOCIALES, LOS REGLAMENTOS Y RESOLUCIONES DE LA ASAMBLEA GENERAL DE ACCIONISTAS. FUNCIONES Y ATRIBUCIONES DEL GERENTE GENERAL: EL GERENTE TENDRÁ LAS FUNCIONES DE SU CARGO Y LAS SIGUIENTES: 1. REPRESENTAR LEGALMENTE A LA SOCIEDAD, JUDICIAL O EXTRAJUDICIALMENTE, ANTE LOS ASOCIADOS, ANTE TERCEROS, Y ANTE CUALQUIER CLASE DE AUTORIDADES JUDICIALES Y ADMINISTRATIVAS, PERSONAS NATURALES O JURÍDICAS ETC. 2. EJECUTAR LOS ACUERDOS Y RESOLUCIONES DE LA ASAMBLEA GENERAL DE ACCIONISTAS. 3. REALIZAR LOS ACTOS Y CELEBRAR LOS CONTRATOS QUE TIENDAN A CUMPLIR LOS FINES DE LA SOCIEDAD. EN EJERCICIO DE ESTA FACULTAD PODRÁ: ENAJENAR, ADQUIRIR, MUDAR, GRAVAR, LIMITAR EN CUALQUIER FORMA Y A CUALQUIER TÍTULO LOS BIENES MUEBLES E INMUEBLES DE LA SOCIEDAD; TRANSIGIR, COMPROMETER, ARBITRAR, DESISTIR, NOVAR, RECIBIR E INTERPONER ACCIONES Y RECURSOS DE CUALQUIER GÉNERO DE TODOS LOS NEGOCIOS O ASUNTOS DE CUALQUIER ÍNDOLE QUE TENGA PENDIENTE LA SOCIEDAD; CONTRAER OBLIGACIONES CON GARANTÍA PERSONAL, PRENDARÍA O HIPOTECARIA; DAR O RECIBIR DINERO MUTUO, HACER DEPÓSITOS BANCARIOS; FIRMAR TODA CLASE DE TÍTULOS VALORES Y NEGOCIAR ESTA CLASE INSTRUMENTOS, FIRMARLOS, ACEPTARLOS, ENDOSARLOS, NEGOCIARLOS, PAGARLOS, PROTESTARLOS, DESCARGARLOS, TENERLOS O CANCELARLOS; INTERPONER TODA CLASE DE RECURSOS, COMPARECER EN JUICIOS E QUE SE DISCUTE EL DOMINIO DE LOS BIENES SOCIALES DE CUALQUIER CLASE; FORMAR NUEVAS SOCIEDADES O ENTRAR A FORMAR PARTE DE OTROS BIENES SOCIALES DE CUALQUIER CLASE; FORMAR NUEVAS SOCIEDADES O ENTRAR A FORMAR PARTE DE OTRAS YA EXISTENTES. 4. CONSTITUIR LOS APODERADOS JUDICIALES Y EXTRAJUDICIALES QUE JUZGUE NECESARIO PARA LA ADECUADA REPRESENTACIÓN DE LA SOCIEDAD DELEGÁNDOLES LAS FACULTADES QUE ESTIME CONVENIENTES, DE AQUELLAS QUE EL MISMO GOZA. 5. PRESENTAR LOS INFORMES Y DOCUMENTOS DE QUE TRATA EL ARTÍCULO 446 DE CÓDIGO DE COMERCIO A LA ASAMBLEA GENERAL. 6. DESIGNAR, PROMOVER Y REMOVER LOS EMPLEADOS DE LA SOCIEDAD SIEMPRE Y CUANDO ELLO NO DEPENDA DE OTRO ÓRGANO SOCIAL Y SEÑALAR EL GÉNERO DE SUS LABORES, REMUNERACIONES, ETC., Y HACER LOS RETIROS DE PERSONAL. 7. CONVOCAR A LA ASAMBLEA GENERAL DE ACCIONISTAS A SUS REUNIONES DE CUALQUIER ÍNDOLE. 8. DELEGAR DETERMINADAS FUNCIONES PROPIAS DE SU CARGO DENTRO DE LOS LÍMITES SEÑALADOS EN ESTOS ESTATUTOS. 9. CUIDAR LA RECAUDACIÓN E INVERSIÓN DE LOS FONDOS DE LA EMPRESA. 10. VELAR PORQUE TODOS LOS EMPLEADOS DE LA SOCIEDAD, CUMPLAN ESTRICTAMENTE SUS DEBERES Y PONER EN CONOCIMIENTO DE LA ASAMBLEA GENERAL DE ACCIONISTAS O FALTAS GRAVES QUE OCURRAN SOBRE ESTE EN PARTICULAR. 11. TODAS LAS DEMÁS FUNCIONES NO ATRIBUIDAS A LA ASAMBLEA GENERAL ACCIONISTAS Y TODAS LAS DEMÁS QUE LE DELEGUE LA LEY. 12. CONSTITUIR UNIONES TEMPORALES Y/O CONSORCIOS PREVIA AUTORIZACIÓN DE LA ASAMBLEA GENERAL DE ACCIONISTAS.",
                "legalRepresentatives": [
                    [
                        {
                            "documentNumber": "1116870475",
                            "documentType": "CC",
                            "name": "Davinson Andres Pico Santamaria",
                            "role": "Representante Legal"
                        }
                    ]
                ]
            },
            "organizationType": "SOCIEDAD ó PERSONA JURIDICA PRINCIPAL ó ESAL",
            "reasonForCancellation": "SOCIEDAD COMERCIAL",
            "registrationNumber": "0000026379",
            "registrationStatus": "ACTIVA",
            "renewalDate": "2022-05-31"
        },
        "economicActivities": [
            {
                "code": "4530",
                "description": "Comercio de partes, piezas (autopartes) y accesorios (lujos) para vehículos automotores",
                "name": "ciiu_act_econ_pri"
            },
            {
                "code": "4732",
                "description": "Comercio al por menor de lubricantes (aceites, grasas), aditivos y productos de limpieza para vehículos automotores",
                "name": "ciiu_act_econ_sec"
            },
            {
                "code": "4520",
                "description": "Mantenimiento y reparación de vehículos automotores",
                "name": "ciiu3"
            },
            {
                "code": "",
                "description": "",
                "name": "ciiu4"
            }
        ],
        "establishmentOwner": [
            {
                "abbreviation": "",
                "businessName": "CREDILLANTAS P G 2",
                "chamberCode": "48",
                "chamberDescription": "ARAUCA",
                "codeClassIdentification": "06",
                "companyTypeCode": "02",
                "companyTypeDescription": "SOCIEDAD COMERCIAL",
                "digitVerification": " ",
                "lastYearRenewed": "2018",
                "legalOrganizationCode": "02",
                "legalOrganizationDescription": "ESTABLECIMIENTOS DE COMERCIO",
                "numberIdentification": "00000000000000",
                "registration": "0000031696",
                "registrationCategory": "ESTABLECIMIENTO DE COMERCIO",
                "registrationCategoryCode": "04",
                "registrationDate": "2018-03-15",
                "registrationStatusCode": "03",
                "registrationStatusDescription": "CANCELADA",
                "renewalDate": "2018-03-15"
            },
            {
                "abbreviation": "",
                "businessName": "CREDILLANTAS P.G.1",
                "chamberCode": "56",
                "chamberDescription": "PIEDEMONTE ARAUCANO",
                "codeClassIdentification": "  ",
                "companyTypeCode": "02",
                "companyTypeDescription": "SOCIEDAD COMERCIAL",
                "digitVerification": " ",
                "lastYearRenewed": "2022",
                "legalOrganizationCode": "02",
                "legalOrganizationDescription": "ESTABLECIMIENTOS DE COMERCIO",
                "numberIdentification": "00000000000000",
                "registration": "0000026685",
                "registrationCategory": "ESTABLECIMIENTO DE COMERCIO",
                "registrationCategoryCode": "04",
                "registrationDate": "2018-02-12",
                "registrationStatusCode": "01",
                "registrationStatusDescription": "ACTIVA",
                "renewalDate": "2022-05-31"
            }
        ]
    },
    "signature": {
        "dateTime": "October 17, 2025 4:47 PM",
        "message": "Certified by Verifik.co"
    },
    "id": "FD8T9"
}
```

Category: `ESAL`

```json
{
    "data": {
        "commercialRegistry": {
            "NIT": "805019139",
            "acronym": null,
            "businessName": "FUNDACION MANOS DE LIBERTAD",
            "commercialAddress": null,
            "companyType": "FUNDACIONES",
            "email": null,
            "enrollmentDate": "2001-02-09",
            "lastRenewedYear": "2025",
            "lastUpdatedDate": "2025-02-28",
            "legalRepresentatives": {
                "faculty": "Por documento privado No. --------------- del 06 de febrero de 2001, inscritoen esta Cámara de Comercio el 12 de febrero de 2001 con el No. 211 del LibroI, se designó a: CARGO NOMBREIDENTIFICACIÓN REPRESENTANTE ELENA PEREZ DELGADO C.C.36110054 LEGAL- PRESIDENTE",
                "legalRepresentatives": [
                    [
                        {
                            "documentNumber": "36110054",
                            "documentType": "CC",
                            "name": "Elena Perez Delgado",
                            "role": "Representante Legal"
                        }
                    ]
                ]
            },
            "organizationType": "SOCIEDAD ó PERSONA JURIDICA PRINCIPAL ó ESAL",
            "reasonForCancellation": "ENTIDAD SIN ANIMO DE LUCRO",
            "registrationNumber": "9000004106",
            "renewalDate": "2025-02-18"
        },
        "economicActivities": [
            {
                "code": "9499",
                "description": "Actividades de otras asociaciones n.c.p.",
                "name": "ciiu_act_econ_pri"
            },
            {
                "code": "",
                "description": "",
                "name": "ciiu_act_econ_sec"
            },
            {
                "code": "",
                "description": "",
                "name": "ciiu3"
            },
            {
                "code": "",
                "description": "",
                "name": "ciiu4"
            }
        ],
        "establishmentOwner": []
    },
    "signature": {
        "dateTime": "October 17, 2025 4:48 PM",
        "message": "Certified by Verifik.co"
    },
    "id": "DMD09"
}
```

Category: `EXTRANJERAS`

```json
{
    "data": {
        "commercialRegistry": {
            "NIT": "900537723",
            "acronym": null,
            "businessName": "SAVE THE CHILDREN INTERNATIONAL SCI",
            "commercialAddress": null,
            "companyType": "LAS DEMÁS ORGANIZACIONES CIVILES,CORPORACIONES,FUNDACIONES ",
            "email": null,
            "enrollmentDate": "2012-06-06",
            "idRm": "40090042398",
            "lastRenewedYear": "2023",
            "lastUpdatedDate": "2023-09-18",
            "legalRepresentatives": {
                "faculty": "Por Escritura Pública No. 3156 del 18 de mayo de 2016, de Notaría 62de Bogotá D.C., inscrita en esta Cámara de Comercio el 26 de mayo de2016 con el No. 00001174 del Libro V de las entidades extranjeras sinánimo de lucro, se designó a:.CARGO NOMBRE IDENTIFICACIÓN.Apoderado Maria Paula Martinez C.C. No. 52249963 Judicial Ong Villa Extranjera",
                "legalRepresentatives": [
                    [
                        {
                            "documentNumber": "52249963",
                            "documentType": "CC",
                            "name": "Maria Paula Martinez",
                            "role": "Apoderado"
                        },
                        {
                            "documentType": "No tiene identificación proporcionada.",
                            "name": "Ong Villa Extranjera",
                            "role": "Judicial"
                        }
                    ]
                ]
            },
            "organizationType": "SOCIEDAD ó PERSONA JURIDICA PRINCIPAL ó ESAL",
            "reasonForCancellation": "ENTIDAD SIN ANIMO DE LUCRO EXTRANJERAS",
            "registrationNumber": "0090042398",
            "renewalDate": "2023-06-09"
        },
        "economicActivities": [
            {
                "code": "8899",
                "description": "Otras actividades de asistencia social sin alojamiento n.c.p.",
                "name": "ciiu_act_econ_pri"
            },
            {
                "code": "",
                "description": "",
                "name": "ciiu_act_econ_sec"
            },
            {
                "code": "",
                "description": "",
                "name": "ciiu3"
            },
            {
                "code": "",
                "description": "",
                "name": "ciiu4"
            }
        ],
        "establishmentOwner": []
    },
    "signature": {
        "dateTime": "October 17, 2025 4:51 PM",
        "message": "Certified by Verifik.co"
    },
    "id": "GR1KS"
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

---

## Common Use Cases

-   **B2B Onboarding**: Verify companies instantly during partner or vendor registration.
-   **Financial Services**: Authenticate businesses before opening accounts or processing transactions.
-   **Compliance & Due Diligence**: Validate comprehensive company information as part of your KYC/KYB workflows.
-   **E-commerce & Marketplaces**: Confirm business legitimacy before allowing companies to sell on your platform.
-   **Government Contracting**: Verify proponent registration and eligibility for public contracts.

## Official Sources & Reliability

We connect directly with official RUES (Colombia's Unified Business and Social Registry) sources to ensure you receive verified, up-to-the-minute information.
Every query is handled with strict adherence to security and regulatory standards.

## Key Benefits

-   **Automated Compliance**: Streamline your KYB checks to prevent fraud without adding friction for your business partners.
-   **Instant Results**: Process verifications in seconds, perfect for real-time business onboarding.
-   **Trusted Data**: Rely on data sourced directly from official RUES records.
-   **Comprehensive Information**: Access complete business data including commercial registry, economic activities, legal representatives, and more.
-   **Easy Integration**: Connect easily via our REST API or use our compatible SDKs.

## Compliance & Security

We prioritize the safety of your data. Verifik uses advanced encryption (HTTPS/TLS 1.3) and strict privacy management standards to ensure confidentiality.
Our service is monitored 24/7 for availability and offers role-based access controls to keep your team's access secure.

## About Verifik

Verifik is a leading platform for identity verification, compliance, and fraud prevention across Latin America.
Our APIs automate KYC, KYB, AML, and biometric validation processes, connecting businesses with official data sources in Colombia, Mexico, Peru, Chile, Uruguay, Argentina, Brazil, and beyond.
