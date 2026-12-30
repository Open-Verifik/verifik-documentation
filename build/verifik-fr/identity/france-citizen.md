# France — Vérification d'identité et d'entreprise individuelle (KYC)

> La vérification d'identité et d'entreprise individuelle de France interroge une personne ou un entrepreneur individuel dans la source officielle de cet identifiant (SIREN). Envoyez ce numéro dans `documentNumber`. Utilisez-la quand l'entrée en relation a besoin du nom légal, du statut d'enregistrement et des attributs d'identité publiés par la source.
> Canonical docs: https://docs.verifik.co/verifik-fr/identity/france-citizen/

### Endpoint

**GET** `https://api.verifik.co/v2/fr/citizen`

Interrogez la source officielle d'identité et d'entreprise individuelle de France avec documentNumber. documentType choisit la famille d'identifiant (SIREN). Une réponse réussie contient le nom légal, le statut d'enregistrement, l'identifiant envoyé et les attributs d'identité officiels publiés par la source. Elle sert au KYC d'une per…

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <votretoken>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | `string` | Yes | — | Numéro officiel d'identité ou de contribuable de la personne ou de l'entreprise individuelle (SIREN). Example: `552100554`. |
| `documentType` | `string` | No | `est` | Identifiant du type de document. La valeur par défaut est SIREN. |

### Example Query

```json
{
  "documentType": "SIREN",
  "documentNumber": "552100554"
}
```

### Sample Responses

#### 200 (Fiche trouvée)

```json
{
  "data": {
    "documentType": "SIREN",
    "documentNumber": "552100554",
    "fullName": "Alex Example",
    "registrationStatus": "ACTIVE",
    "attributes": {
      "locality": "Paris",
      "postalCode": "75008",
      "country": "France"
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
  "message": "missing documentNumber"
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

#### 500 (Registre indisponible)

```json
{
  "code": "InternalServerError",
  "message": "The official registry is temporarily unavailable. Please retry shortly."
}
```

La **vérification d'identité et d'entreprise individuelle de France** interroge une personne ou un entrepreneur individuel dans la source officielle de cet identifiant (SIREN). Envoyez ce numéro dans `documentNumber`. Utilisez-la quand l'entrée en relation a besoin du nom légal, du statut d'enregistrement et des attributs d'identité publiés par la source.

`documentNumber` est obligatoire. `documentType` vaut `SIREN` par défaut. Omettez-le pour garder cette valeur, ou envoyez `SIREN` explicitement.

## Ce que renvoie le registre

- Nom légal de la personne ou de l'entreprise individuelle
- Statut d'enregistrement
- Identifiant interrogé
- Attributs d'identité officiels publiés par la source

## Cas d'usage

- Confirmer un entrepreneur individuel ou une personne inscrite en France lors de l'entrée en relation.
- Rapprocher le nom légal du dossier et l'identifiant officiel.
- Conserver le statut d'enregistrement et les attributs d'identité publiés par la source officielle.

---

## Référence de l'API

### Remarques

- **Format de l'identifiant.** Le SIREN comporte 9 chiffres et identifie la personne ou l'entreprise individuelle. Envoyez uniquement les chiffres, sans espaces. La consultation du dossier d'une personne morale française est GET /v2/fr/company.
- Identifiant du type de document. La valeur par défaut est `SIREN`.
- Le libellé d'état de l'exemple illustre le champ. Le registre réel renvoie son propre libellé, éventuellement dans la langue locale.
- Envoyez `documentNumber` et, lorsque vous devez nommer la famille d'identifiant, `documentType`. Ce sont les paramètres client de cette route.
- Le JSON d'exemple illustre les champs ci-dessus. Un appel réel renvoie la fiche du registre pour l'identifiant envoyé.

---

## Jeux d'essai sandbox

Avec le compte en mode sandbox, les mêmes paramètres exercent cette route. Le tableau décrit la réponse documentée pour chaque cas.

| Scénario | Paramètres | Résultat |
| :--- | :--- | :--- |
| **Identifiant connu** | `documentType: "SIREN"`, `documentNumber: "552100554"` | 200 avec le nom légal, le statut, l'identifiant et l'adresse ou les attributs d'identité lorsque la source détient le numéro. |
| **documentNumber absent** | Omettre `documentNumber` | 409 `MissingParameter` si `documentNumber` est omis. |
| **Numéro inconnu** | `documentNumber: "000000000"` | 404 `NotFound` lorsque le registre n'a pas de fiche pour ce numéro. |

401 lorsque le jeton bearer est absent ou refusé.

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/fr/citizen
```

- Paramètres de requête : `documentNumber`, `documentType`
