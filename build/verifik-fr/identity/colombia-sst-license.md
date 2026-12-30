# Colombie — Licence de sécurité et santé au travail (SST)

> Lit les licences de sécurité et santé au travail et les cartes techniques de Colombie par numéro d'identité.
> Canonical docs: https://docs.verifik.co/verifik-fr/identity/colombia-sst-license/

### Endpoint

**GET** `https://api.verifik.co/v2/co/sst/licencia`

La réponse contient fullName, profession, totalLicenses et licenses. Sans licence ni carte, c'est un 404 NotFound.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <votretoken>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | `string` | Yes | — | Numéro d'identité colombien, 5 à 15 caractères, pour lire les licences SST et les cartes techniques. Example: `52111222`. |

### Example Query

```json
{
  "documentNumber": "52111222"
}
```

### Sample Responses

#### 200 (Enregistrement trouvé)

```json
{
  "data": {
    "documentType": "CC",
    "documentNumber": "52111222",
    "fullName": "PEDRO DIAZ",
    "profession": "SEGURIDAD Y SALUD EN EL TRABAJO (SST)",
    "status": "VIGENTE",
    "isRegistered": true,
    "totalLicenses": 1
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
  "message": "\"documentNumber\" is required"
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

La consultation de **licence SST** lit les licences de sécurité au travail et les cartes d'applicateur technique pour un numéro d'identité colombien. `documentNumber` est obligatoire. Un résultat liste chaque licence avec son type, sa résolution ou son numéro de carte et la date.

## Ce que l'appel renvoie

- `licenses[]` avec `licenseType`, résolution ou numéro de carte et `issueDate`
- `totalLicenses`
- `status` et `isRegistered`

## Cas d'usage

- Contrôlez la licence SST avant l'entrée d'un prestataire sur site.
- Voyez la licence de personne physique et la carte technique.
- Conservez le numéro de résolution dans le dossier fournisseur.

---

## Référence de l'API

### Remarques

- `documentNumber` est obligatoire.
- Une identité sans licence SST ni carte technique est un HTTP 404.
- `documentType` facultatif accepte `CC`, `CE`, `TI`, `PEP` ou `PPT`.
- Envoyez un JWT Bearer dans l'en-tête `Authorization`.
- Le JSON d'exemple illustre les champs. Un appel réel renvoie l'enregistrement des valeurs envoyées.
- N'envoyez pas d'indicateur de contournement du cache. Cette page ne documente que les paramètres client.

---

## Bac à sable

| Scénario | Paramètres | Résultat |
| :--- | :--- | :--- |
| Enregistrement à la source | `documentNumber: "52111222"` | 200 avec une ou plusieurs licences. |
| Valeur obligatoire absente | Omettez `documentNumber` | 409 MissingParameter. |
| Valeur inconnue | `documentNumber: "000000000"` | 404 NotFound si aucune source n'a de ligne. |

401 lorsque le jeton Bearer est absent ou refusé.

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/co/sst/licencia
```

- Paramètres de requête : `documentNumber`
