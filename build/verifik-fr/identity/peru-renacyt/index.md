# Pérou — Diplômes SUNEDU et RENACYT de CONCYTEC

> Vérifiez les diplômes universitaires péruviens et l'inscription des chercheurs RENACYT de CONCYTEC.
> Canonical docs: https://docs.verifik.co/verifik-fr/identity/peru-renacyt/

### Endpoint

**GET** `https://api.verifik.co/v2/pe/education/renacyt`

Une correspondance peut contenir le diplôme, le code RENACYT et l'ORCID. Sans ligne, c'est un 404 NotFound.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <votretoken>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | `string` | Conditional | `est` | DNI ou autre numéro. Alias : dni. documentType par défaut est DNI. Aussi CE, PASAPORTE, PTP. Example: `12345678`. |
| `codigoRegistro` | `string` | Conditional | — | Code de registre RENACYT. Il suffit seul. Example: `REN-100`. |
| `orcid` | `string` | Conditional | — | ORCID, 10 à 30 caractères. Il suffit seul. Example: `0000-0002-1825-0097`. |
| `fullName` | `string` | Conditional | — | Nom du chercheur. Il suffit seul. Example: `LUCIA QUISPE`. |

### Example Query

```json
{
  "documentType": "DNI",
  "documentNumber": "12345678",
  "codigoRegistro": "REN-100",
  "orcid": "0000-0002-1825-0097",
  "fullName": "LUCIA QUISPE"
}
```

### Sample Responses

#### 200 (Enregistrement trouvé)

```json
{
  "data": {
    "documentType": "DNI",
    "documentNumber": "12345678",
    "fullName": "LUCIA QUISPE",
    "codigoRegistro": "REN-100",
    "orcid": "0000-0002-1825-0097"
  },
  "signature": {
    "dateTime": "November 27, 2026 12:00 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 409 (Paramètre manquant)

```json
{
  "code": "MissingParameter",
  "message": "At least one of documentNumber (or dni), codigoRegistro, orcid, or fullName must be provided."
}
```

#### 404 (Introuvable)

```json
{
  "code": "NotFound",
  "message": "Record not found."
}
```

#### 401 (Non autorisé)

```json
{
  "code": "UNAUTHORIZED",
  "message": "Authentication required"
}
```

#### 500 (Source indisponible)

```json
{
  "code": "InternalServerError",
  "message": "The official source is temporarily unavailable. Please retry shortly."
}
```

La consultation **RENACYT** lit les diplômes SUNEDU et le registre des chercheurs de CONCYTEC. Envoyez au moins l'un de `documentNumber` (alias `dni`), `codigoRegistro`, `orcid` ou `fullName`. Si vous envoyez un numéro, `documentType` vaut `DNI` par défaut.

## Ce que l'appel renvoie

- Champs de diplôme et de chercheur
- `codigoRegistro` et `orcid` s'ils existent
- `fullName` et `documentNumber`

## Cas d'usage

- Confirmez un chercheur avant une bourse.
- Rapprochez un ORCID d'un DNI.
- Lisez le code RENACYT pour un dossier d'embauche.

---

## Référence de l'API

### Remarques

- Envoyez un document, un code RENACYT, un ORCID ou un nom.
- Les numéros de document ont par défaut le type `DNI`.
- Sans ligne au registre, c'est un 404 `NotFound`.
- Envoyez un JWT Bearer dans l'en-tête `Authorization`.
- Le JSON d'exemple illustre les champs. Un appel réel renvoie l'enregistrement des valeurs envoyées.
- N'envoyez pas d'indicateur de contournement du cache. Cette page ne documente que les paramètres client.

---

## Bac à sable

| Scénario | Paramètres | Résultat |
| :--- | :--- | :--- |
| Enregistrement à la source | `documentType: "DNI"`, `documentNumber: "12345678"` | 200 avec des champs de diplôme ou de chercheur. |
| Valeur obligatoire absente | Omettez toutes les valeurs de recherche | 409 MissingParameter. |
| Valeur inconnue | `documentNumber: "00000000"` | 404 NotFound si ni SUNEDU ni RENACYT n'ont de ligne. |

401 lorsque le jeton Bearer est absent ou refusé.

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/pe/education/renacyt
```

- Paramètres de requête : `documentNumber`, `codigoRegistro`, `orcid`, `fullName`
