# Vérification du permis de conduire du Kansas

> Service de vérification des permis de conduire du Kansas
> Canonical docs: https://docs.verifik.co/verifik-fr/driver-validation/kansas-driver-license/

### Endpoint

**GET** `https://api.verifik.co/v2/usa/kansas/driver-license`

Ce service permet de valider par programme le statut, les restrictions, les mentions et les désignations des permis de conduire du Kansas. À partir d'un numéro de permis valide, la réponse inclut le statut du permis, sa date d'expiration et ses éventuelles restrictions.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | `String` | Yes | — | Numéro de permis de la personne à consulter. Example: `K12345678`. |
| `dateOfBirth` | `String` | Yes | — | Date de naissance du titulaire (format : DD/MM/YYYY). Example: `29/1/1974`. |
| `firstName` | `String` | Yes | — | Prénom du titulaire du permis. Example: `MATEO`. |
| `lastName` | `String` | Yes | — | Nom de famille du titulaire du permis. Example: `VERIFIK`. |

### Example Query

```json
{
  "documentNumber": "K12345678",
  "dateOfBirth": "29/01/1974",
  "firstName": "MATEO",
  "lastName": "VERIFIK"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "cdlStatus": "",
    "currentCredentialInformation": [
      {
        "credentialType": "Driver's License",
        "issueDate": "03/04/2020",
        "expirationDate": "01/29/2026"
      }
    ],
    "dateOfBirth": "29/1/1974",
    "dlNumber": "K02884565",
    "dlStatus": "Valid",
    "documentNumber": "K12345678",
    "firstName": "MATEO",
    "lastName": "VERIFIK",
    "systemGeneratedDl": "N"
  },
  "signature": {
    "dateTime": "January 19, 2024 4:36 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "1Q8UH"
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
  "message": "missing documentNumber\n. missing dateOfBirth\n. missing firstName\n. missing lastName\n"
}
```

#### 409 (Format Error)

```json
{
  "code": "MissingParameter",
  "message": "dateOfBirth format required: DD/MM/YYYY\n"
}
```

### Fonctionnalités

-   **Validation complète du permis** : vérifiez le statut, les restrictions, les mentions et les désignations
-   **Plusieurs paramètres requis** : numéro de document, date de naissance, prénom et nom
-   **Informations détaillées** : date de délivrance, date d'expiration et type de titre
-   **Plusieurs langages** : compatible avec JavaScript, Python, Swift et PHP
-   **Conformité** : essentiel pour vérifier les titres des conducteurs et respecter les règles

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/usa/kansas/driver-license
```

- Paramètres de requête : `documentNumber`, `dateOfBirth`, `firstName`, `lastName`
