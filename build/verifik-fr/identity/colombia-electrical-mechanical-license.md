# Colombie — Licence d'ingénierie électrique et mécanique

> Vérifie la matricule professionnelle des ingénieries électrique, mécanique et connexes en Colombie par cédula, numéro de licence ou nom.
> Canonical docs: https://docs.verifik.co/verifik-fr/identity/colombia-electrical-mechanical-license/

### Endpoint

**GET** `https://api.verifik.co/v2/co/consejo-profesional`

Une correspondance contient fullName, licenseNumber, specialty, status, isRegistered et hasSanctions. Sans ligne au conseil, l'API répond 404 NotFound.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <votretoken>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | `string` | Conditional | — | Numéro d'identité colombien, 5 à 15 caractères. documentType peut valoir CC, CE, TI, PEP ou PPT. Example: `80123456`. |
| `licenseNumber` | `string` | Conditional | — | Matricule professionnelle, par exemple AN205-27910. Elle suffit seule. |
| `fullName` | `string` | Conditional | — | Nom ou noms de l'ingénieur, 3 à 160 caractères. Il suffit seul. Example: `ANA PEREZ`. |

### Example Query

```json
{
  "documentNumber": "80123456",
  "licenseNumber": "AN205-27910",
  "fullName": "ANA PEREZ"
}
```

### Sample Responses

#### 200 (Enregistrement trouvé)

```json
{
  "data": {
    "documentType": "CC",
    "documentNumber": "80123456",
    "fullName": "ANA MARIA PEREZ",
    "licenseNumber": "AN205-27910",
    "specialty": "INGENIERIA ELECTRICA",
    "status": "VIGENTE",
    "isRegistered": true,
    "hasSanctions": false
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
  "message": "At least one of documentNumber, licenseNumber, or fullName must be provided."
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

La consultation de **licence d'ingénierie électrique et mécanique** lit le Consejo Profesional Nacional de Ingenierías Eléctrica, Mecánica y Profesiones Afines. Envoyez `documentNumber`, `licenseNumber` ou `fullName`. La réponse contient la licence, la spécialité, le statut et les sanctions signalées.

## Ce que l'appel renvoie

- `licenseNumber` et `specialty`
- `status`, par exemple VIGENTE
- `isRegistered` et `hasSanctions`
- `registrations` si la personne a plusieurs lignes

## Cas d'usage

- Confirmez un ingénieur électrique ou mécanique avant un chantier.
- Lisez les sanctions disciplinaires à côté de la licence.
- Rapprochez le nom du contrat de la ligne du conseil.

---

## Référence de l'API

### Remarques

- Envoyez au moins l'un de `documentNumber`, `licenseNumber` ou `fullName`.
- Une ligne absente au conseil est un HTTP 404, pas un 200 vide.
- `documentType` est facultatif.
- Envoyez un JWT Bearer dans l'en-tête `Authorization`.
- Le JSON d'exemple illustre les champs. Un appel réel renvoie l'enregistrement des valeurs envoyées.
- N'envoyez pas d'indicateur de contournement du cache. Cette page ne documente que les paramètres client.

---

## Bac à sable

| Scénario | Paramètres | Résultat |
| :--- | :--- | :--- |
| Enregistrement à la source | `documentNumber: "80123456"` | 200 avec licence, spécialité et indicateur de sanction. |
| Valeur obligatoire absente | Omettez toutes les valeurs de recherche | 409 MissingParameter. |
| Valeur inconnue | `documentNumber: "000000000"` | 404 NotFound si le conseil n'a pas de ligne. |

401 lorsque le jeton Bearer est absent ou refusé.

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/co/consejo-profesional
```

- Paramètres de requête : `documentNumber`, `licenseNumber`, `fullName`
