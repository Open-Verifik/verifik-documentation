# Colombie — Consultation citoyen via Registraduría (SCCRC)

> Recherchez un acte de naissance civil colombien par numéro de document via GET /v2/co/cedula/registraduria (Registraduría SCCRC uniquement).
> Canonical docs: https://docs.verifik.co/verifik-fr/identity/colombia-cedula-registraduria/

### Endpoint

**GET** `https://api.verifik.co/v2/co/cedula/registraduria`

Disponible aussi en POST. GET utilise les paramètres de requête ci-dessous.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | Doit être CC |
| `documentNumber` | `string` | Yes | — | Numéro de cédula colombienne Example: `123456789`. |

### Example Query

```json
{
  "documentType": "CC",
  "documentNumber": "123456789"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "documentType": "CC",
    "documentNumber": "123456789",
    "firstName": "MARIA ELENA",
    "lastName": "LOPEZ GARCIA",
    "fullName": "MARIA ELENA LOPEZ GARCIA",
    "arrayName": [
      "MARIA",
      "ELENA",
      "LOPEZ",
      "GARCIA"
    ],
    "sexo": "FEMENINO",
    "serial": "0043721066",
    "oficina": "NOTARIA 1 VILLANUEVA - LA GUAJIRA",
    "expeditionPlace": "NOTARIA 1 VILLANUEVA - LA GUAJIRA",
    "fecha": "29 DE DICIEMBRE DE 2009",
    "dateOfBirth": "29 DE DICIEMBRE DE 2009",
    "recordType": "REGISTRO CIVIL DE NACIMIENTO"
  },
  "signature": {
    "dateTime": "July 22, 2026 12:00 PM",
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
  "message": "missing documentNumber"
}
```

Recherchez un acte de **naissance** du registre civil (*registro civil de nacimiento*) de la **Registraduría Nacional del Estado Civil** (**SCCRC**) à l’aide d’un numéro de **cédula (CC)**.

Contrairement à [citoyen par document](/identity-validation/colombia/colombian-citizen) (`/v2/co/cedula`), cet endpoint interroge **uniquement la Registraduría** — il n’utilise **pas** Procuraduría ni DIAN.

## Ce que renvoie cette API

- **`documentNumber`**, **`documentType`**
- **`firstName`**, **`lastName`**, **`fullName`**, **`arrayName`**
- **`sexo`**, **`serial`**
- **`oficina`** / **`expeditionPlace`**, **`fecha`** / **`dateOfBirth`** si disponibles
- **`recordType`** — `REGISTRO CIVIL DE NACIMIENTO`
- Réponse Verifik **signée**

## Fonctionnalités

- Recherche SCCRC en **mode document** (CC uniquement)
- Sans Procuraduría ni DIAN
- Réponse à un seul enregistrement
- **GET** et **POST** partagent le même handler

### Remarques

- **`documentType`** doit être **`CC`**.
- La recherche SCCRC par document peut renvoyer **404** même si [par nom](/identity-validation/colombia/colombian-citizen-by-name) trouve la personne.
- Les indisponibilités temporaires peuvent apparaître en **409** (`Endpoint_out_of_service`).
- Voir aussi : [Citoyen par document](/identity-validation/colombia/colombian-citizen), [Par nom](/identity-validation/colombia/colombian-citizen-by-name), [Par serial](/identity/colombia-registraduria-serial).

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/co/cedula/registraduria
```

- Paramètres de requête : `documentType`, `documentNumber`
