# Équateur — Lieu de vote

> Lit le bureau de vote CNE d'une cédula équatorienne de 10 chiffres avec documentType CCEC.
> Canonical docs: https://docs.verifik.co/verifik-fr/identity/ecuador/votacion/

### Endpoint

**GET** `https://api.verifik.co/v2/ec/votacion`

Les champs comprennent fullName, province, canton, parish et pollingTable. Une cédula inconnue est un 404 NotFound. Une mauvaise clé est un 409 InvalidDocumentNumber.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <votretoken>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | Doit valoir CCEC. |
| `documentNumber` | `string` | Yes | — | Cédula équatorienne de 10 chiffres, avec la clé. La province doit être 01–24 ou 30. Un mauvais numéro répond 409 InvalidDocumentNumber. Example: `1700000019`. |

### Example Query

```json
{
  "documentType": "CCEC",
  "documentNumber": "1700000019"
}
```

### Sample Responses

#### 200 (Enregistrement trouvé)

```json
{
  "data": {
    "documentType": "CCEC",
    "documentNumber": "1700000019",
    "fullName": "MARIA ELENA LOPEZ",
    "province": "PICHINCHA",
    "canton": "QUITO",
    "parish": "INAQUITO",
    "pollingTable": "1"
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
  "message": "\"documentType\" is required"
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

La consultation du **lieu de vote en Équateur** lit le padrón du CNE. `documentType` doit valoir `CCEC` et `documentNumber` doit être une cédula de 10 chiffres dont la province est 01–24 ou 30 et dont la clé est valide. La réponse contient le nom plus la province, le canton, la paroisse et la junta (`pollingTable`).

## Ce que l'appel renvoie

- `province`, `canton` et `parish`
- `pollingTable` — la junta
- `fullName`

## Cas d'usage

- Montrez à l'électeur son bureau.
- Rejetez une cédula dont la clé échoue.
- Conservez la junta avec le dossier d'identité.

---

## Référence de l'API

### Remarques

- `documentType` doit valoir `CCEC`.
- La cédula a 10 chiffres avec une province et une clé valides.
- Les numéros inconnus sont des 404 `NotFound`.
- Envoyez un JWT Bearer dans l'en-tête `Authorization`.
- Le JSON d'exemple illustre les champs. Un appel réel renvoie l'enregistrement des valeurs envoyées.
- N'envoyez pas d'indicateur de contournement du cache. Cette page ne documente que les paramètres client.

---

## Bac à sable

| Scénario | Paramètres | Résultat |
| :--- | :--- | :--- |
| Enregistrement à la source | `documentType: "CCEC"`, `documentNumber: "1700000019"` | 200 avec province, canton, paroisse et junta. |
| Valeur obligatoire absente | Omettez `documentType` | 409 MissingParameter. |
| Valeur inconnue | `documentNumber: "1700000092"` | 404 NotFound si le padrón n'a pas de ligne. |

401 lorsque le jeton Bearer est absent ou refusé.

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/ec/votacion
```

- Paramètres de requête : `documentType`, `documentNumber`
