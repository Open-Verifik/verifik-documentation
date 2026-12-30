# Colombie — Affiliations à la santé et à la sécurité sociale

> Consultez les affiliations colombiennes EPS, ARL, pension (AP), caisses de compensation et cesantías via GET /v2/co/afiliaciones.
> Canonical docs: https://docs.verifik.co/verifik-fr/legal/verify-colombian-affiliations/

### Endpoint

**GET** `https://api.verifik.co/v2/co/afiliaciones`

GET avec paramètres de requête uniquement ; transmettez documentType, documentNumber et date (DD/MM/YYYY).

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | L'une des valeurs CC, CE, PA, PE. |
| `documentNumber` | `string` | Yes | — | Numéro du document sans espaces ni ponctuation (longueur minimale imposée par l'API). Example: `123456789`. |
| `date` | `string` | Yes | — | Date de délivrance du document au format DD/MM/YYYY. Example: `05/05/2020`. |

### Example Query

```json
{
  "documentType": "CC",
  "documentNumber": "123456789",
  "date": "05/05/2020"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "informaciónPersonal": {
      "fechaCorte": "2022-08-19",
      "documentoIdentidad": "CC 123456789",
      "primerNombre": "MATEO",
      "segundoNombre": "",
      "primerApellido": "VERIFIK",
      "segundoApellido": "",
      "sexo": "M"
    },
    "eps": {
      "fechaCorte": "2022-08-19",
      "eps": "FAMISANAR E.P.S. LTDA - CAFAM - COLSUBSIDIO -CM",
      "regimen": "Subsidiado",
      "fechaAfiliacion": "01/09/2020",
      "estadoAfiliacion": "Activo",
      "tipoAfiliado": "CABEZA DE FAMILIA",
      "departamentoMunicipio": "BOGOTA D.C."
    },
    "ap": {
      "fechaCorte": "2022-08-19",
      "pensiones": [
        {
          "regimenPensional": "PENSIONES: AHORRO INDIVIDUAL",
          "administradoraPensional": "SOCIEDAD ADMINISTRADORA DE FONDOS DE PENSIONES Y CESANTIAS PORVENIR SA",
          "fechaAfiliacionPensional": "1996-03-01",
          "estadoPensional": "Inactivo"
        }
      ]
    },
    "arl": {
      "fechaCorte": "2022-08-19",
      "riesgos": [
        {
          "administradora": "POSITIVA COMPAÑIA DE SEGUROS",
          "fecha": "2016-09-01",
          "estado": "Activa",
          "actividad": "…",
          "municipioLaboral": "Bogotá, D.C.- BOGOTÁ"
        }
      ]
    },
    "cajaCompensacion": {
      "fechaCorte": "2022-08-19",
      "cajas": []
    },
    "cesantias": {
      "fechaCorte": "2022-08-19",
      "cesantias": []
    }
  },
  "signature": {
    "dateTime": "August 30, 2022 2:49 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 404

```json
{
  "code": "NotFound",
  "message": "Record not found."
}
```

#### 404 - Incorrect date

```json
{
  "code": "NotFound",
  "message": "The expedition date is incorrect."
}
```

#### 409 - Missing Parameters

```json
{
  "code": "MissingParameter",
  "message": "documentType must be one of [CC, CE, PA, PE]"
}
```

#### 409 - Connection

```json
{
  "code": "Conflict",
  "message": "Unable to connect to the source. Please try again later."
}
```

Verifik renvoie les **données d'affiliation et données personnelles** d'une personne en Colombie à partir de sources officielles de **santé et de sécurité sociale** (dont les flux **RUAF / SISPRO**), à l'aide du **type de document**, du **numéro du document** et de la **date de délivrance du document**. Les blocs habituels comprennent l'**EPS** (santé), l'**ARL** (risques professionnels), la **pension (AP)**, la **caja de compensación** et les **cesantías**, ainsi que des champs **personnels** lorsque la source les renvoie.

Cet endpoint accepte **uniquement GET** (paramètres de requête). Utilisez-le pour les contrôles d'**emploi**, de **prestations** et de **conformité** lorsque l'utilisation de ces données est autorisée.

## Ce que renvoie cette API

- Résumé **personnel** (noms, ligne d'identité, sexe, date d'arrêté), lorsqu'il est disponible
- **EPS** : régime, date d'affiliation, statut, municipalité, etc.
- **ARL** : entrées de risque avec administrateur, activité et municipalité
- **Pension (AP)** : régimes de pension et administrateurs
- Blocs **caja de compensación** et **cesantías** (peuvent être des tableaux vides)
- Une réponse Verifik **signée**

## Fonctionnalités

- **Types de documents pris en charge** lors de la validation : **CC**, **CE**, **PA**, **PE**
- La **date de délivrance** doit respecter le format **`DD/MM/YYYY`**

## Cas d'usage

- Intégration des **employés** et des **prestataires**
- Contrôles d'éligibilité aux **prestations** et à la **paie**

### Remarques

- **`date`** est la **date de délivrance du document**, et non la date de naissance.
- Cette route est exposée en **GET** avec des **paramètres de requête** uniquement (pas de **POST** dans le backend actuel).
- **`PE`** désigne le **permiso especial de permanencia** (tel qu'utilisé dans l'intégration), et non « PEP » au sens de personnes politiquement exposées.
- Un **404** (enregistrement introuvable ou date de délivrance incorrecte) est facturé. Les échecs de connexion (captcha, délai dépassé ou panne en amont) renvoient **409** avec `Unable to connect to the source. Please try again later.` et ne sont pas facturés.
- Les champs de réponse peuvent inclure des **données personnelles de catégories particulières** ; ne les utilisez que lorsque la loi et les politiques applicables l'autorisent.

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/co/afiliaciones
```

- Paramètres de requête : `documentType`, `documentNumber`, `date`
