# Panama — Idoneidad d'avocat

> Vérifiez le numéro d'idoneidad d'un avocat au Panama.
> Canonical docs: https://docs.verifik.co/verifik-fr/identity/panama-lawyer-idoneidad/

### Endpoint

**GET** `https://api.verifik.co/v2/pa/lawyer/idoneidad`

Une correspondance contient le nom, le numéro d'idoneidad et le statut. Un numéro inconnu est un 404 NotFound.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <votretoken>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `idoneidad` | `string` | Conditional | — | Numéro d'idoneidad de l'avocat, 1 à 10 chiffres. Alias : licenseNumber. L'un des deux est obligatoire. Example: `12345`. |
| `issueDate` | `string` | No | — | Date de délivrance facultative au format DD-MM-YYYY. Example: `01-02-2010`. |

### Example Query

```json
{
  "idoneidad": "12345",
  "issueDate": "01-02-2010"
}
```

### Sample Responses

#### 200 (Enregistrement trouvé)

```json
{
  "data": {
    "idoneidad": "12345",
    "fullName": "JUAN PEREZ",
    "status": "IDONEO",
    "issueDate": "01-02-2010"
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
  "message": "idoneidad or licenseNumber is required."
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

La consultation d'**idoneidad d'avocat** lit le certificat du barreau panaméen par numéro. Envoyez `idoneidad` ou l'alias `licenseNumber` sur 1 à 10 chiffres. `issueDate` facultatif utilise `DD-MM-YYYY`. Sans numéro, c'est un 409 `MissingParameter`.

## Ce que l'appel renvoie

- Numéro d'idoneidad et nom
- `status`

## Cas d'usage

- Confirmez un avocat avant une écriture.
- Rapprochez la date de délivrance si vous l'avez.
- Rejetez une idoneidad non numérique.

---

## Référence de l'API

### Remarques

- Envoyez `idoneidad` ou `licenseNumber`.
- Chiffres seulement, 1 à 10.
- Les numéros inconnus sont des 404 `NotFound`.
- Envoyez un JWT Bearer dans l'en-tête `Authorization`.
- Le JSON d'exemple illustre les champs. Un appel réel renvoie l'enregistrement des valeurs envoyées.
- N'envoyez pas d'indicateur de contournement du cache. Cette page ne documente que les paramètres client.

---

## Bac à sable

| Scénario | Paramètres | Résultat |
| :--- | :--- | :--- |
| Enregistrement à la source | `idoneidad: "12345"` | 200 avec le dossier de l'avocat. |
| Valeur obligatoire absente | Omettez `idoneidad` et `licenseNumber` | 409 MissingParameter. |
| Valeur inconnue | `idoneidad: "999999"` | 404 NotFound si le numéro est inconnu. |

401 lorsque le jeton Bearer est absent ou refusé.

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/pa/lawyer/idoneidad
```

- Paramètres de requête : `idoneidad`, `issueDate`
