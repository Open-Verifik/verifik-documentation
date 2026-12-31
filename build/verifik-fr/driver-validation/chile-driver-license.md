# 🇨🇱 Chili — Permis de conduire

> Permis chilien par numéro : classe, restrictions, dates de contrôle et RUT.
> Canonical docs: https://docs.verifik.co/verifik-fr/driver-validation/chile-driver-license/

### Endpoint

**GET** `https://api.verifik.co/v2/cl/driver-license`

Recherchez un permis de conduire chilien par son numéro de permis (paramètre documentNumber) : les champs retournés incluent généralement le RUT, la classe du permis, les restrictions, les dates de contrôle, la commune et l'adresse, sous réserve de disponibilité dans le registre — utile pour les contrôles de flotte, personnel et KYC lo…

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | `string` | Yes | — | Permis à interroger, sans espaces ni points. Example: `12345678`. |

### Example Query

```json
{
  "documentNumber": "12345678"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "RUT": "12.345.678-9",
    "address": "PEDRO LEON UGALDE 1825",
    "class": "B",
    "controlDate": "23/08/2009",
    "documentNumber": "012345678",
    "lastControlDate": "15/07/2003",
    "lastName": "VERIFIK",
    "license": "CA-12345678",
    "municipality": "SANTIAGO",
    "names": "MATEO",
    "procedure": "DUPLICADO",
    "restrictions": ".USAR LENTES O DE CONTACTO. "
  },
  "signature": {
    "dateTime": "November 2, 2023 3:12 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "1tm6q"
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
  "message": "missing documentNumber\n"
}
```

Ce service vous permet d'obtenir des informations détaillées sur un permis de conduire chilien à partir du numéro de permis transmis en paramètre. Vous pouvez ainsi récupérer le RUT (numéro fiscal unique), l'adresse, la classe du permis, les dates de contrôle, et plus encore. Il fournit les données essentielles relatives au permis dans un format structuré.

## Fonctionnalités

- **Validation du RUT** : vérifiez les numéros fiscaux chiliens.
- **Classe de permis** : obtenez le détail de la classe de permis (A, B, C, etc.).
- **Dates de contrôle** : accédez aux dates de contrôle et au dernier contrôle du permis.
- **Données du conducteur** : récupérez les noms, adresses et commune du conducteur.
- **Restrictions** : informations sur les restrictions de conduite éventuelles.
- **Type de procédure** : détails sur la procédure du permis (duplicata, renouvellement, etc.).
- **Plusieurs langages de programmation** : exemples en JavaScript, Python, PHP et Swift.
- **Données en temps réel** : informations à jour issues du registre officiel.
- **Gestion d'erreurs complète** : réponses d'erreur détaillées pour chaque scénario.
- **Réponses structurées** : JSON bien formaté avec signature de vérification.
- **Intégration au registre chilien** : accès direct à la base officielle des permis de conduire au Chili.

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/cl/driver-license
```

- Paramètres de requête : `documentNumber`
