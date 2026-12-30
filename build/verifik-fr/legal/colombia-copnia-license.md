# Colombie — Licence COPNIA par matrícula

> Consultez une licence professionnelle COPNIA par numéro d'inscription via GET /v2/co/copnia/matricula.
> Canonical docs: https://docs.verifik.co/verifik-fr/legal/colombia-copnia-license/

### Endpoint

**GET** `https://api.verifik.co/v2/co/copnia/matricula`

Envoyez licenseNumber en query. Le handler renvoie la personne et les six champs de licence sur le même objet. Une valeur typique ressemble à 091132-0839078 CNDC (6–40 caractères).

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `licenseNumber` | `string` | Yes | — | Numéro d’inscription COPNIA (matrícula), 6–40 caractères. Les espaces sont autorisés. Example: `091132-0839078 CNDC`. |

### Example Query

```json
{
  "licenseNumber": "091132-0839078 CNDC"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "arrayName": [
      "HENRY",
      "ANDRES",
      "CASTANEDA",
      "ACOSTA"
    ],
    "documentNumber": "80176161",
    "documentType": "CC",
    "firstName": "HENRY ANDRES",
    "fullName": "HENRY ANDRES CASTANEDA ACOSTA",
    "lastName": "CASTANEDA ACOSTA",
    "licenseNumber": "091132-0839078 CNDC",
    "licenseStatus": "VIGENTE",
    "licenseType": "MATRICULA PROFESIONAL",
    "profession": "INGENIERIA DE SOFTWARE",
    "resolutionDate": "2026-07-27",
    "resolutionNumber": "RN2026NALA032094"
  },
  "signature": {
    "dateTime": "September 15, 2026 9:00 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "ABCDE"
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
  "message": "licenseNumber length must be at least 6 characters long"
}
```

Verifik interroge **COPNIA** (*Consejo Profesional Nacional de Ingeniería*) avec un seul **`licenseNumber`** (matrícula). Utilisez-le lorsque vous avez déjà le numéro d’inscription et besoin du titulaire et du statut.

## Ce que renvoie l’API

- Champs d’**identité** : `documentType`, `documentNumber`, `firstName`, `lastName`, `fullName`, `arrayName`
- Champs de licence aplatis : **`licenseNumber`**, **`licenseStatus`**, **`licenseType`**, **`profession`**, **`resolutionDate`**, **`resolutionNumber`**
- Réponse Verifik **signée** (pas de tableau `licenses[]`)

## Fonctionnalités

- Recherche par **matrícula** sans numéro de document
- **GET** uniquement, paramètres de requête
- Le **sandbox** renvoie un payload COPNIA fixe pour la licence d’exemple
- Réponses **signées**, facturées comme feature hybride `apiRequest`

## Cas d’usage

- Confirmer une matrícula **imprimée ou transmise**
- Revérifier le **statut** (`VIGENTE` ou autre) pendant l’onboarding
- Recouper une licence trouvée via [COPNIA par document](/verifik-fr/legal/colombia-copnia)

### Remarques

- Exemple sandbox : **`091132-0839078 CNDC`**. La personne associée est **`CC` / `80176161`**.
- Une valeur qui se normalise en chaîne vide renvoie **`409`** (`invalid_license_number`).
- Une panne de source ou de session peut renvoyer **`409`** avec `timeout_data_source`.
- Traitez la réponse comme **donnée personnelle sensible**.

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/co/copnia/matricula
```

- Paramètres de requête : `licenseNumber`
