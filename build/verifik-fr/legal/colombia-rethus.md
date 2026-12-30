# Colombie — RETHUS (registre des professionnels de santé)

> Consultez le registre colombien RETHUS des professionnels du secteur de la santé via GET /v2/co/cedula/rethus.
> Canonical docs: https://docs.verifik.co/verifik-fr/legal/colombia-rethus/

### Endpoint

**GET** `https://api.verifik.co/v2/co/cedula/rethus`

Les mêmes champs peuvent être envoyés dans un corps JSON POST. GET utilise les paramètres de requête ci-dessous.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | L'une des valeurs CC, CE, PPT. |
| `documentNumber` | `string` | Yes | — | Numéro du document sans espaces ni ponctuation (longueur de 5 à 15). Example: `123456789`. |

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
    "firstName": "MARIA",
    "lastName": "GOMEZ LOPEZ",
    "fullName": "MARIA GOMEZ LOPEZ",
    "rethus": {
      "status": "ACTIVO EN RETHUS",
      "academic": [
        {
          "type": "Pregrado",
          "originDegree": "Nacional",
          "profession": "MÉDICO GENERAL",
          "startDate": "01/01/2010",
          "administrativeAct": "…",
          "entity": "…"
        }
      ],
      "dataSSO": [
        {
          "typeBenefit": "…",
          "typePlaceBenefit": "…",
          "placeBenefit": "…",
          "startDate": "…",
          "endDate": "…",
          "modalityBenefit": "…",
          "programBenefit": "…",
          "entity": "…"
        }
      ]
    }
  },
  "signature": {
    "dateTime": "January 16, 2024 3:44 PM",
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
  "message": "documentType must be one of [CC, CE, PPT]"
}
```

Verifik confirme l'identité auprès du **RETHUS** (*Registro Único Nacional de Talento Humano en Salud*) à partir de **`documentType`** et **`documentNumber`**. Le flux identifie d'abord la personne via la recherche de citoyens colombiens, puis interroge le RETHUS sur le **statut d'inscription**, les diplômes **académiques** et les lignes de **sécurité sociale / prestations (SSO)** lorsque la source les renvoie.

Utilisez cet endpoint pour la vérification des **qualifications**, de la **conformité** et du **personnel** lorsque l'utilisation des données RETHUS est autorisée.

## Ce que renvoie cette API

- Champs d'**identité** issus de la correspondance avec le citoyen (éléments du nom, type et numéro du document)
- **`rethus.status`** — texte du statut d'inscription issu du tableau de résultats RETHUS
- **`rethus.academic`** — tableau de lignes académiques/professionnelles (type, origine du diplôme, profession, dates, entité, etc.), le cas échéant
- **`rethus.dataSSO`** — lignes de prestation / modalité / entité, le cas échéant
- Une réponse Verifik **signée**

## Fonctionnalités

- **Types de documents** acceptés par la validation : **CC**, **CE**, **PPT**
- **Aucune date de délivrance** requise (contrairement à d'autres endpoints colombiens)
- **GET** et **POST** partagent le même gestionnaire

## Cas d'usage

- Vérification des qualifications pour les **hôpitaux** et **cliniques**
- Contrôles **réglementaires** et d'**assurance** concernant les professionnels de santé

### Remarques

- Le RETHUS est interrogé **après** une correspondance réussie avec le citoyen ; si la personne ne peut pas être identifiée en amont, vous pouvez recevoir un **404** ou d'autres erreurs.
- **`rethus.academic`** et **`rethus.dataSSO`** peuvent être des **tableaux vides** lorsque le portail ne renvoie aucune ligne.
- Les captchas ou les pannes de la source peuvent se traduire par des erreurs **5xx** ou de type **`Endpoint_out_of_service`**, selon le traitement.
- Traitez les réponses comme des **données personnelles sensibles** ; respectez les règles colombiennes de confidentialité des données de santé.

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/co/cedula/rethus
```

- Paramètres de requête : `documentType`, `documentNumber`
