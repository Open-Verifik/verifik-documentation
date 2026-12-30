# Colombie — Registre civil de mariage (SCCRC)

> Recherchez les actes de mariage civils colombiens par document, nom ou serial via GET /v2/co/registraduria/matrimonio (Registraduría SCCRC).
> Canonical docs: https://docs.verifik.co/verifik-fr/identity/colombia-registraduria-matrimonio/

### Endpoint

**GET** `https://api.verifik.co/v2/co/registraduria/matrimonio`

Utilisez cet endpoint pour les consultations du registre de mariage. La même intégration est disponible en POST avec un corps JSON. GET utilise des paramètres de requête comme indiqué ci-dessous.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | `string` | Conditional | — | NUIP/CC ; nécessite sexo Example: `10000001`. |
| `sexo` | `string` | Conditional | — | Requis pour la recherche par document ou par nom (MASCULINO / FEMENINO) |
| `serial` | `string` | Conditional | — | Serial du registre de mariage Example: `0042012345`. |
| `primerNombre` | `string` | Conditional | — | Premier prénom (mode nom) Example: `JUAN`. |
| `primerApellido` | `string` | Conditional | — | Premier nom de famille (mode nom) Example: `PEREZ`. |
| `fecha` | `string` | Conditional | — | Date de mariage DD/MM/YYYY (mode nom) Example: `20/06/2015`. |
| `segundoNombre` | `string` | No | — | Deuxième prénom Example: `CARLOS`. |
| `segundoApellido` | `string` | No | — | Deuxième nom de famille Example: `GOMEZ`. |

### Example Query

```json
{
  "documentNumber": "10000001",
  "sexo": "MASCULINO",
  "serial": "0042012345",
  "primerNombre": "JUAN",
  "primerApellido": "PEREZ",
  "fecha": "20/06/2015",
  "segundoNombre": "CARLOS",
  "segundoApellido": "GOMEZ"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "documentType": "CC",
    "documentNumber": "10000001",
    "firstName": "JUAN CARLOS",
    "lastName": "PEREZ GOMEZ",
    "fullName": "JUAN CARLOS PEREZ GOMEZ",
    "arrayName": [
      "JUAN",
      "CARLOS",
      "PEREZ",
      "GOMEZ"
    ],
    "sexo": "MASCULINO",
    "serial": "0042012345",
    "oficina": "NOTARIA UNICA - BOGOTA D.C.",
    "fecha": "20/06/2015",
    "recordType": "REGISTRO CIVIL DE MATRIMONIO"
  },
  "signature": {
    "dateTime": "July 20, 2026 12:00 PM",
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

#### 409

```json
{
  "code": "MissingParameter",
  "message": "Provide serial, or documentNumber+sexo, or name fields with sexo and fecha"
}
```

Interrogez le **registre civil de mariage** (*registro civil de matrimonio*) de la **Registraduría Nacional del Estado Civil** (**SCCRC**).

Fournissez **un** mode de recherche :

1. **`documentNumber` + `sexo`** — recherche par document (un seul enregistrement)
2. **`primerNombre` + `primerApellido` + `sexo` + `fecha`** — recherche par nom (peut renvoyer **`matches`**)
3. **`serial`** — recherche par serial (un seul enregistrement)

## Ce que renvoie cette API

- Un seul enregistrement **ou** un tableau **`matches`** (mode nom)
- **`documentNumber`**, **`documentType`**, noms, **`sexo`**, **`serial`**
- **`oficina`** / **`expeditionPlace`**, **`fecha`** lorsqu’ils sont disponibles
- **`recordType`** — `REGISTRO CIVIL DE MATRIMONIO`
- Un wrapper de réponse Verifik **signé**

## Fonctionnalités

- Trois modes de recherche : **document**, **nom** ou **serial**
- Le mode nom peut renvoyer **`matches`** ; document/serial renvoient un seul objet
- **GET** et **POST** partagent le même handler

## Cas d’usage

- Confirmer un résultat du **registre de mariage** pour le KYC / la conformité
- Résoudre des serials de mariage liés à un document connu
- Filtrage par nom lorsque seules des données biographiques sont disponibles

### Remarques

- Fournissez **exactement un** mode de recherche (ne mélangez pas serial avec les champs document/nom).
- **Sandbox :** numéros de document **`10000001`–`10000010`** ; le mode nom suit les mêmes profils sandbox que [par nom](/identity-validation/colombia/colombian-citizen-by-name).
- Des problèmes temporaires de disponibilité de la source peuvent apparaître en **409** (`Endpoint_out_of_service`).
- Voir aussi : [Citoyen par document](/identity-validation/colombia/colombian-citizen), [Citoyen par nom](/identity-validation/colombia/colombian-citizen-by-name), [Registre civil par serial](/identity/colombia-registraduria-serial), [Certificat Registraduría](/identity/colombia-registraduria-certificate).

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/co/registraduria/matrimonio
```

- Paramètres de requête : `documentNumber`, `sexo`, `serial`, `primerNombre`, `primerApellido`, `fecha`, `segundoNombre`, `segundoApellido`
