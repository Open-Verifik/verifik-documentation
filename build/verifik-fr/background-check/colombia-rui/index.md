# Colombie — Classification RUI

> Consultez la classification du Registro Universal de Ingresos (RUI) de la DNP Ventanilla Social via GET /v2/co/rui.
> Canonical docs: https://docs.verifik.co/verifik-fr/background-check/colombia-rui/

### Endpoint

**GET** `https://api.verifik.co/v2/co/rui`

Cet endpoint fonctionne en GET (paramètres de requête). POST est également accepté avec les mêmes champs dans le corps.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | Une valeur parmi CC, CE, TI, PPT, PEP, RC. |
| `documentNumber` | `string` | Yes | — | Numéro du document sans espaces ni ponctuation (5 à 15 caractères). Example: `10000001`. |

### Example Query

```json
{
  "documentType": "CC",
  "documentNumber": "10000001"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "codMpio": "11001",
    "departamento": "BOGOTA D.C.",
    "documentNumber": "10000001",
    "documentType": "CC",
    "edad": "26",
    "grupRui": "A",
    "grupoIngresos": "Solo ingreso estimado",
    "municipio": "BOGOTA",
    "nivelRui": "A01",
    "nombre": "MARIA ELENA LOPEZ GARCIA",
    "sexo": "Femenino"
  },
  "signature": {
    "dateTime": "August 10, 2026 8:00 PM",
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
  "message": "documentType must be one of [CC, CE, TI, PPT, PEP, RC]"
}
```

Verifik consulte le **Registro Universal de Ingresos (RUI)** via la **DNP Ventanilla Social** à l'aide de **`documentType`** et **`documentNumber`**.

> **INFO: Remplace le SISBEN**
Ce produit remplace l'ancienne consultation SISBEN, désormais retirée (`GET /v2/co/sisben`). Utilisez **`GET /v2/co/rui`** pour obtenir la classification actuelle par groupe de revenus de la Ventanilla Social.

## Ce que renvoie cette API

- **`grupoIngresos`** — description du groupe de revenus lorsqu'elle est renvoyée par la source
- **`grupRui`** / **`nivelRui`** — lettre du groupe RUI et niveau de classification (par exemple `A` / `A01`)
- **Localisation** — `municipio`, `departamento`, `codMpio`
- **Champs de la personne** — `nombre`, `sexo`, `edad` lorsqu'ils sont présents
- Identifiants du document (`documentType`, `documentNumber`) et une réponse Verifik **signée**

## Remarques

- **Sandbox** : utilisez les numéros de document **`10000001`–`10000010`** (et les cas d'erreur sandbox standard) pour tester les réponses de classification sans interroger la source réelle.
- Traitez les réponses comme des **données personnelles sensibles** et respectez la réglementation colombienne sur la protection des données.
- La présence des champs peut varier selon la disponibilité de la source ; gérez toujours les valeurs nulles pour les champs facultatifs de personne et de localisation.

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/co/rui
```

- Paramètres de requête : `documentType`, `documentNumber`
