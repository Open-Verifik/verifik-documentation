# Vérification d'identité au Brésil

> Vérifiez l'identité des personnes au Brésil avec l'API KYC Verifik, en vous appuyant sur des sources officielles.
> Canonical docs: https://docs.verifik.co/verifik-fr/identity/brazil/

### Endpoint

**GET** `https://api.verifik.co/v2/br/cedula`

Confirme le CPF d'une personne physique brésilienne auprès de sources officielles. Fournissez le CPF, la date de naissance au format DD/MM/YYYY et le numéro de document avec ou sans séparateurs ; en cas de correspondance, la réponse renvoie des parties de nom normalisées et des identifiants. Conçu pour le KYC, la prévention de la fraud…

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | Type de document. Valeur autorisée : CPF. |
| `documentNumber` | `string` | Yes | — | Numéro CPF (avec ou sans séparateurs). Example: `012.345.678-01`. |
| `dateOfBirth` | `string` | Yes | — | Date de naissance au format DD/MM/YYYY. Example: `17/02/2002`. |

### Example Query

```json
{
  "documentType": "CPF",
  "documentNumber": "012.345.678-01",
  "dateOfBirth": "17/02/2002"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "arrayName": [
      "RAISSA",
      "LARA",
      "ROCHA",
      "ALVES",
      "FERREIRA"
    ],
    "dateOfBirth": "2002-02-17",
    "documentNumber": "01916658601",
    "documentType": "CPF",
    "firstName": "RAISSA LARA ROCHA",
    "fullName": "RAISSA LARA ROCHA ALVES FERREIRA",
    "lastName": "ALVES FERREIRA"
  },
  "signature": {
    "dateTime": "October 8, 2025 6:44 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "AMARG"
}
```

#### 401

```json
{
  "message": "Authentication required",
  "code": "UNAUTHORIZED"
}
```

#### 403

```json
{
  "message": "Access forbidden",
  "code": "FORBIDDEN"
}
```

#### 409

```json
{
  "code": "MissingParameter",
  "message": "missing documentType\n"
}
```

#### 409 (2)

```json
{
  "code": "MissingParameter",
  "message": "missing documentNumber\n"
}
```

L'API de vérification d'identité Verifik authentifie les citoyens brésiliens via le **Cadastro de Pessoas Físicas (CPF)**. Elle est conçue pour fluidifier le KYC, lutter contre la fraude et faciliter la conformité réglementaire.

## Que valide cette API ?

Elle interroge les registres officiels pour valider :

- **Nom complet et numéro CPF** : prise en charge du *Cadastro de Pessoas Físicas* (CPF).
- **Correspondance d'identité** : le nom fourni correspond-il au numéro CPF ?
- **Date de naissance** : la date correspond-elle aux registres officiels ?

## Référence API

### Remarques

- Le CPF doit être valide ; la date de naissance est obligatoire et doit correspondre.

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/br/cedula
```

- Paramètres de requête : `documentType`, `documentNumber`, `dateOfBirth`
