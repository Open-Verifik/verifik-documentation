# Colombie — Licence d'administration des entreprises (CPAE)

> Consulte la carte professionnelle d'administration des entreprises au CPAE par numéro d'identité.
> Canonical docs: https://docs.verifik.co/verifik-fr/identity/colombia-cpae-license/

### Endpoint

**GET** `https://api.verifik.co/v2/co/cpae`

La réponse contient fullName, profession, entity, status, isRegistered et isActive. Un numéro inconnu est un 404 NotFound.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <votretoken>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | `string` | Yes | — | Numéro d'identité colombien, 5 à 15 caractères. documentType peut valoir CC, CE, TI, PEP ou PPT. Example: `80123456`. |

### Example Query

```json
{
  "documentType": "CC",
  "documentNumber": "52987654"
}
```

### Sample Responses

#### 200 (Enregistrement trouvé)

```json
{
  "data": {
    "documentType": "CC",
    "documentNumber": "52987654",
    "fullName": "CARLOS RUIZ",
    "profession": "ADMINISTRACION DE EMPRESAS",
    "entity": "CONSEJO PROFESIONAL DE ADMINISTRACION DE EMPRESAS (CPAE)",
    "status": "VIGENTE",
    "isRegistered": true,
    "isActive": true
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

La consultation de **licence CPAE** lit le Consejo Profesional de Administración de Empresas. `documentNumber` est obligatoire. `documentType` facultatif accepte `CC`, `CE`, `TI`, `PEP` ou `PPT`. Un résultat renvoie le nom, la profession et si la carte est enregistrée et active.

## Ce que l'appel renvoie

- `fullName` et `profession`
- `entity` — CPAE
- `status`, `isRegistered` et `isActive`

## Cas d'usage

- Contrôlez la carte d'administration à l'embauche.
- Confirmez que la carte est encore active.
- Conservez le libellé de profession du CPAE dans le dossier KYC.

---

## Référence de l'API

### Remarques

- `documentNumber` est obligatoire.
- Le CPAE répond 404 si le numéro n'a pas de carte professionnelle.
- N'envoyez pas un nom à la place du numéro.
- Envoyez un JWT Bearer dans l'en-tête `Authorization`.
- Le JSON d'exemple illustre les champs. Un appel réel renvoie l'enregistrement des valeurs envoyées.
- N'envoyez pas d'indicateur de contournement du cache. Cette page ne documente que les paramètres client.

---

## Bac à sable

| Scénario | Paramètres | Résultat |
| :--- | :--- | :--- |
| Enregistrement à la source | `documentNumber: "52987654"` | 200 avec profession et indicateur actif. |
| Valeur obligatoire absente | Omettez `documentNumber` | 409 MissingParameter. |
| Valeur inconnue | `documentNumber: "000000000"` | 404 NotFound si le CPAE n'a pas de carte. |

401 lorsque le jeton Bearer est absent ou refusé.

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/co/cpae
```

- Paramètres de requête : `documentNumber`
