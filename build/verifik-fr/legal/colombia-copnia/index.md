# Colombie — Licences COPNIA par document

> Consultez les licences professionnelles COPNIA (Consejo Profesional Nacional de Ingeniería) par pièce d'identité via GET /v2/co/copnia.
> Canonical docs: https://docs.verifik.co/verifik-fr/legal/colombia-copnia/

### Endpoint

**GET** `https://api.verifik.co/v2/co/copnia`

Envoyez documentType et documentNumber en query. Le handler renvoie la personne et un tableau licenses. Les champs de détail (licenseStatus, licenseType, resolutionDate, resolutionNumber) sont hydratés pour 10 licences au plus ; les lignes suivantes ne conservent que licenseNumber et profession.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | Un de CC, CE, PA, PEP, PE, PPT, TI, NIT. |
| `documentNumber` | `string` | Yes | — | Numéro de document sans espaces ni ponctuation (minimum 5 caractères). Example: `80176161`. |

### Example Query

```json
{
  "documentType": "CC",
  "documentNumber": "80176161"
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
    "licenses": [
      {
        "licenseNumber": "091132-0839078 CNDC",
        "licenseStatus": "VIGENTE",
        "licenseType": "MATRICULA PROFESIONAL",
        "profession": "INGENIERIA DE SOFTWARE",
        "resolutionDate": "2026-07-27",
        "resolutionNumber": "RN2026NALA032094"
      }
    ]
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
  "message": "documentType must be one of [CC, CE, PA, PEP, PE, PPT, TI, NIT]"
}
```

Verifik interroge **COPNIA** (*Consejo Profesional Nacional de Ingeniería*) avec **`documentType`** et **`documentNumber`**. La source live est le portail de certificat de validité COPNIA. Utilisez cet endpoint pour le **recrutement**, l’**habilitation** et la **conformité** des ingénieurs en Colombie.

## Ce que renvoie l’API

- Champs d’**identité** : `documentType`, `documentNumber`, `firstName`, `lastName`, `fullName`, `arrayName`
- **`licenses[]`** — inscriptions professionnelles trouvées pour cette personne
- Chaque licence peut inclure **`licenseNumber`**, **`licenseStatus`**, **`licenseType`**, **`profession`**, **`resolutionDate`**, **`resolutionNumber`**
- Réponse Verifik **signée**

## Fonctionnalités

- Types acceptés : **CC**, **CE**, **PA**, **PEP**, **PE**, **PPT**, **TI**, **NIT**
- **GET** uniquement, paramètres de requête
- Le **sandbox** renvoie un payload COPNIA pour les documents de test
- Réponses **signées**, facturées comme feature hybride `apiRequest`

## Cas d’usage

- **Recrutement** et habilitation d’ingénieurs
- Contrôles de **conformité** avant attribution de contrats
- **Onboarding** lorsqu’une matrícula COPNIA est exigée

### Remarques

- Exemple sandbox : **`CC` / `80176161`**. La licence sandbox est **`091132-0839078 CNDC`**.
- Au plus **10** licences sont hydratées. Les lignes supplémentaires gardent `licenseNumber` et `profession`. Un échec de détail est silencieux (la ligne de liste reste).
- Une panne de source ou de session peut renvoyer **`409`** avec `timeout_data_source`.
- Traitez la réponse comme **donnée personnelle sensible**.
- Pour une matrícula unique, utilisez [COPNIA par licence](/verifik-fr/legal/colombia-copnia-license).

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/co/copnia
```

- Paramètres de requête : `documentType`, `documentNumber`
