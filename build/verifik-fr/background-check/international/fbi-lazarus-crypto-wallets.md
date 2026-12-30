# Liste — Portefeuilles crypto Lazarus du FBI

> Filtrez une adresse de portefeuille sur la liste crypto du groupe Lazarus du FBI. Mettez l'adresse dans fullName.
> Canonical docs: https://docs.verifik.co/verifik-fr/background-check/international/fbi-lazarus-crypto-wallets/

### Endpoint

**GET** `https://api.verifik.co/v2/crypto/fbi-lazarus`

Une correspondance met foundInCryptoFbiLazarus à true et remplit details. Un sujet absent de la liste est un HTTP 200 avec foundInCryptoFbiLazarus à false et details vide.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <votretoken>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `fullName` | `string` | Conditional | — | Nom ou, pour une liste de portefeuilles, l'adresse. Il suffit seul. Example: `SAMPLE NAME`. |
| `documentType` | `string` | Conditional | — | Obligatoire avec documentNumber si fullName est omis. Un CPF sans nom exige aussi dateOfBirth. |
| `documentNumber` | `string` | Conditional | — | Identifiant d'au moins 5 caractères, avec documentType, si fullName est omis. Example: `12345678901`. |
| `dateOfBirth` | `string` | Conditional | — | Obligatoire pour CPF, CI, CCPA, DUI ou CCUY si fullName est omis. Example: `1990-01-15`. |

### Example Query

```json
{
  "fullName": "0x1111111111111111111111111111111111111111",
  "documentType": "CPF",
  "documentNumber": "12345678901",
  "dateOfBirth": "1990-01-15"
}
```

### Sample Responses

#### 200 (Enregistrement trouvé)

```json
{
  "data": {
    "fullName": "0x1111111111111111111111111111111111111111",
    "foundInCryptoFbiLazarus": true,
    "details": {
      "listName": "Watchlist — FBI Lazarus crypto wallets"
    }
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
  "message": "missing fullName or documentType|documentNumber"
}
```

#### 200 (Sans correspondance)

```json
{
  "data": {
    "fullName": "CLEAN SAMPLE",
    "foundInCryptoFbiLazarus": false,
    "details": {}
  },
  "signature": {
    "dateTime": "November 27, 2026 12:00 PM",
    "message": "Certified by Verifik.co"
  }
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

Filtrez une adresse de portefeuille sur la liste crypto du groupe Lazarus du FBI. Mettez l'adresse dans fullName.

## Ce que l'appel renvoie

- `foundInCryptoFbiLazarus`
- `details` en cas de correspondance
- `fullName`

## Cas d'usage

- Filtrez avant de payer ou d'entrer en relation.
- Traitez un indicateur false comme un 200 net.
- Envoyez un nom, ou un type et un numéro.

---

## Référence de l'API

### Remarques

- Envoyez `fullName`, ou `documentType` et `documentNumber`.
- Un sujet non listé est un HTTP 200 avec `foundInCryptoFbiLazarus` à false.
- Un CPF sans nom exige aussi `dateOfBirth`.
- Envoyez un JWT Bearer dans l'en-tête `Authorization`.
- Le JSON d'exemple illustre les champs. Un appel réel renvoie l'enregistrement des valeurs envoyées.
- N'envoyez pas d'indicateur de contournement du cache. Cette page ne documente que les paramètres client.

---

## Bac à sable

| Scénario | Paramètres | Résultat |
| :--- | :--- | :--- |
| Enregistrement à la source | `fullName: "0x1111111111111111111111111111111111111111"` | 200 avec foundInCryptoFbiLazarus à true si la liste correspond. |
| Valeur obligatoire absente | Omettez fullName et la paire du document | 409 si fullName et la paire documentaire manquent. |
| Valeur inconnue | `fullName: "CLEAN SAMPLE"` | 200 avec foundInCryptoFbiLazarus à false si le sujet n'est simplement pas listé. |

401 lorsque le jeton Bearer est absent ou refusé.

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/crypto/fbi-lazarus
```

- Paramètres de requête : `fullName`, `documentType`, `documentNumber`, `dateOfBirth`
