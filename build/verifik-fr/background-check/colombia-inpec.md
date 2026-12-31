# Colombie - Vérification INPEC (détention)

> Statut de privation de liberté sous la responsabilité de l'INPEC (Colombie).
> Canonical docs: https://docs.verifik.co/verifik-fr/background-check/colombia-inpec/

### Endpoint

**GET** `https://api.verifik.co/v2/co/inpec`

Le service de vérification des dossiers pénitentiaires INPEC permet de vérifier le statut actuel d'incarcération des personnes dans les établissements gérés par l'Instituto Nacional Penitenciario y Carcelario (INPEC) de Colombie. Cet endpoint indique si une personne est actuellement privée de liberté dans un centre de détention adminis…

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | Type de document. Valeurs autorisées : CC, CE. |
| `documentNumber` | `string` | Yes | — | Numéro de document de la personne à interroger, sans espaces ni points. Example: `80086615`. |
| `firstSurname` | `string` | Yes | — | Premier nom de famille de la personne à interroger. Example: `MURCIA`. |

### Example Query

```json
{
  "documentType": "CC",
  "documentNumber": "80086615",
  "firstSurname": "MURCIA"
}
```

### Sample Responses

#### 200 - Dossier trouvé

```json
{
  "data": {
    "documentNumber": "80086615",
    "documentType": "CC",
    "firstSurname": "MURCIA",
    "legend": "Se encontró un registro de Persona privada de la libertad con los siguientes datos",
    "records": [
      {
        "admissionStatus": "INTRAMURAL",
        "gender": "MASCULINO",
        "identification": "80086615",
        "legalStatus": "CONDENADO",
        "name": "DAVID EDUARDO HELMUT MURCIA GUZMAN",
        "prison": "COMPLEJO CARCELARIO Y PENITENCIARIO BOGOTA",
        "uniqueNumber": "277351"
      }
    ]
  },
  "signature": {
    "dateTime": "October 27, 2025 12:53 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "YKOR5"
}
```

#### 200 - Aucun dossier

```json
{
  "data": {
    "documentNumber": "123456789",
    "documentType": "CC",
    "firstSurname": "EXAMPLE",
    "legend": "No se encontraron registros de Persona privada de la libertad",
    "records": []
  },
  "signature": {
    "dateTime": "October 27, 2025 12:53 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "ABC12"
}
```

#### 404

```json
{
  "code": "NotFound",
  "message": "Record not found."
}
```

#### 409 (Paramètres manquants)

```json
{
  "code": "MissingParameter",
  "message": "missing documentType\n. missing documentNumber\n. missing firstSurname\n"
}
```

#### 409 (Type de document invalide)

```json
{
  "code": "MissingParameter",
  "message": "documentType must be one of: [CC,CE]"
}
```

> **INFO**
Pour la liste complète des **types de documents** pris en charge ainsi que de leurs paramètres obligatoires spécifiques, consultez le guide [Types de documents](/background-check/document-types).

## Référence de l'API

### Champs de la réponse

#### Objet `data`

| Champ            | Type   | Description                                                  |
| ---------------- | ------ | ------------------------------------------------------------ |
| `documentNumber` | string | Numéro de document de la personne consultée.                 |
| `documentType`   | string | Type de document (CC ou CE).                                 |
| `firstSurname`   | string | Premier nom de famille de la personne consultée.             |
| `legend`         | string | Message indiquant si des dossiers ont été trouvés.           |
| `records`        | array  | Liste des dossiers pénitentiaires (vide si aucun résultat).  |

#### Objet `records` (lorsqu'un dossier existe)

| Champ              | Type   | Description                                                                                |
| ------------------ | ------ | ------------------------------------------------------------------------------------------ |
| `admissionStatus`  | string | Statut d'admission (par ex. « INTRAMURAL » pour les détenus à l'intérieur de l'établissement). |
| `gender`           | string | Sexe du détenu (MASCULINO/FEMENINO).                                                       |
| `identification`   | string | Numéro d'identification.                                                                   |
| `legalStatus`      | string | Statut juridique (par ex. « CONDENADO » pour condamné, « SINDICADO » pour mis en cause).   |
| `name`             | string | Nom complet du détenu.                                                                     |
| `prison`           | string | Nom de la prison ou du complexe pénitentiaire où la personne est détenue.                  |
| `uniqueNumber`     | string | Numéro d'identification unique au sein du système INPEC.                                   |

### Fonctionnalités

- **Statut pénitentiaire en temps réel** : interrogez en direct le statut d'incarcération dans les établissements de l'INPEC.
- **Informations complètes** : statut juridique, type d'admission, sexe et établissement de détention.
- **Conformité légale** : données officielles de l'INPEC pour les usages judiciaires et sécuritaires.
- **Réponse structurée** : format de données organisé pour faciliter l'intégration.
- **Plusieurs langages de programmation** : exemples en JavaScript, Python, PHP et Swift.
- **Gestion d'erreurs** : réponses d'erreur détaillées pour chaque scénario.

### Cas d'usage

- **Vérifications d'antécédents** : confirmez si une personne est actuellement détenue.
- **Diligence raisonnable juridique** : validez le statut juridique pour des procédures judiciaires.
- **Vérification de sécurité** : sécurisez les processus d'embauche ou les habilitations sécuritaires.
- **Vérification familiale** : permettez aux proches de confirmer un statut de détention.
- **Conformité réglementaire** : assurez la conformité pour les postes sensibles.

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/co/inpec
```

- Paramètres de requête : `documentType`, `documentNumber`, `firstSurname`
