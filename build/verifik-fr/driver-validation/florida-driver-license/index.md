# Validation du permis de conduire de Floride

> Service de validation des permis de conduire de Floride
> Canonical docs: https://docs.verifik.co/verifik-fr/driver-validation/florida-driver-license/

### Endpoint

**GET** `https://api.verifik.co/v2/usa/florida/driver-license`

Ce service permet de valider le statut, les restrictions, les mentions et les désignations des permis de conduire de Floride. À partir d'un numéro de permis valide, il renvoie le statut du permis, sa date d'expiration, ses restrictions, ses mentions et ses désignations.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | `String` | Yes | — | Numéro de permis de la personne à consulter. Example: `B123-456-78-910-0`. |

### Example Query

```json
{
  "documentNumber": "B123-456-78-910-0"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "designations": "None on Record",
    "documentNumber": "B123-456-78-910-0",
    "endorsements": "None on Record",
    "restrictions": "None on Record",
    "status": "As of February 26, 2024, at 12:11 AM, Florida driver license number B123-456-78-910-0 is Valid. This license is a Class E with an expiration date of 12/28/2026."
  },
  "signature": {
    "dateTime": "March 12, 2024 8:15 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "XUXSL"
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
  "message": "missing documentType\n. missing documentNumber\n"
}
```

#### 409 (Invalid Type)

```json
{
  "code": "MissingParameter",
  "message": "documentType must be one of: [DNIAR]"
}
```

### Fonctionnalités

-   **Validation du statut du permis** : vérifiez le statut actuel des permis de conduire de Floride
-   **Informations complètes** : obtenez les restrictions, les mentions et les désignations
-   **Date d'expiration** : récupérez la date d'expiration du permis
-   **Plusieurs langages** : compatible avec JavaScript, Python, Swift et PHP
-   **Données en temps réel** : accès aux informations actuelles issues des registres officiels

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/usa/florida/driver-license
```

- Paramètres de requête : `documentNumber`
