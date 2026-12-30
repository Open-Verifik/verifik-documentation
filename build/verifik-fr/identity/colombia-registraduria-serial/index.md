# Colombie — Consultation du registre civil par serial (SCCRC)

> Localisez un acte de naissance civil colombien par numéro de serial via GET /v2/co/registraduria/serial (Registraduría SCCRC).
> Canonical docs: https://docs.verifik.co/verifik-fr/identity/colombia-registraduria-serial/

### Endpoint

**GET** `https://api.verifik.co/v2/co/registraduria/serial`

Utilisez cet endpoint lorsque vous avez le serial du registre civil et avez besoin des champs d’identité associés. La même intégration est disponible en POST avec un corps JSON. GET utilise des paramètres de requête comme indiqué ci-dessous.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `serial` | `string` | Yes | — | Serial du registre civil (jusqu’à 10 chiffres ; zéros initiaux autorisés) Example: `0031058170`. |

### Example Query

```json
{
  "serial": "0031058170"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "documentType": "CC",
    "documentNumber": "10000001",
    "firstName": "ALIXON DAYANA",
    "lastName": "TORRES MORA",
    "fullName": "ALIXON DAYANA TORRES MORA",
    "arrayName": [
      "ALIXON",
      "DAYANA",
      "TORRES",
      "MORA"
    ],
    "sexo": "FEMENINO",
    "serial": "0031058170",
    "oficina": "NOTARIA UNICA - BOGOTA D.C.",
    "expeditionPlace": "NOTARIA UNICA - BOGOTA D.C.",
    "fecha": "15/03/1990",
    "dateOfBirth": "15/03/1990",
    "recordType": "REGISTRO CIVIL DE NACIMIENTO"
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
  "message": "missing serial"
}
```

Localisez un acte de **naissance** du registre civil (*registro civil de nacimiento*) de la **Registraduría Nacional del Estado Civil** (**SCCRC**) à l’aide du **serial** imprimé sur le document du registre.

Cela complète [citoyen par document](/identity-validation/colombia/colombian-citizen) et [recherche par nom](/identity-validation/colombia/colombian-citizen-by-name) lorsque vous disposez déjà du serial du registre civil.

## Ce que renvoie cette API

- **`documentNumber`**, **`documentType`** — NUIP/CC lorsqu’ils sont présents
- **`firstName`**, **`lastName`**, **`fullName`**, **`arrayName`**
- **`sexo`**, **`serial`**
- **`oficina`** / **`expeditionPlace`**, **`fecha`** / **`dateOfBirth`** lorsqu’ils sont disponibles
- **`recordType`** — `REGISTRO CIVIL DE NACIMIENTO`
- Un wrapper de réponse Verifik **signé**

## Fonctionnalités

- Recherche par **serial** imprimé sur le *registro civil de nacimiento*
- Réponse à un seul enregistrement (pas un tableau `matches`)
- **GET** et **POST** partagent le même handler

## Cas d’usage

- Numériser ou valider des données d’un **registro civil** physique
- Résoudre un NUIP/CC à partir d’un serial de registre civil connu
- Pistes d’audit qui stockent des serials plutôt que des numéros de document

### Remarques

- **`serial`** ne contient que des chiffres (le remplissage par zéros initiaux est accepté).
- **Serial d’exemple sandbox :** `0031058170` (correspond aux numéros de document sandbox dans la plage **`10000001`–`10000010`**).
- Des problèmes temporaires de disponibilité de la source peuvent apparaître en **409** (`Endpoint_out_of_service`).
- Voir aussi : [Certificat Registraduría](/identity/colombia-registraduria-certificate), [Citoyen par nom](/identity-validation/colombia/colombian-citizen-by-name), [Registre de mariage](/identity/colombia-registraduria-matrimonio).

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/co/registraduria/serial
```

- Paramètres de requête : `serial`
