# Colombie — Fournisseurs fictifs ou insolvables (DIAN)

> Filtrez un NIT ou un nom sur la liste DIAN des fournisseurs fictifs ou insolvables au titre de l'article 671 du statut fiscal.
> Canonical docs: https://docs.verifik.co/verifik-fr/business-validation/colombia-fictitious-suppliers/

### Endpoint

**GET** `https://api.verifik.co/v2/co/dian/proveedores-ficticios`

En cas de correspondance, isFictitiousSupplier vaut true et matches porte le numéro de résolution, les dates et la direction sectionnelle. En cas d'absence nette, isFictitiousSupplier vaut false. Les deux issues sont des HTTP 200.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <votretoken>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | `string` | Conditional | — | NIT ou numéro de personne, 4 à 25 caractères. Alias : nit. Obligatoire si aucun nom n'est envoyé. Example: `900123456`. |
| `businessName` | `string` | Conditional | — | Raison ou nom commercial, 2 à 200 caractères. Alias : companyName et fullName. Obligatoire si aucun numéro n'est envoyé. Example: `INDUSTRIAS EJEMPLO SAS`. |
| `documentType` | `string` | No | — | Facultatif. Valeurs : NIT, CC, CE, PAS, TI. |

### Example Query

```json
{
  "documentNumber": "900123456",
  "businessName": "INDUSTRIAS EJEMPLO SAS",
  "documentType": "NIT"
}
```

### Sample Responses

#### 200 (Enregistrement trouvé)

```json
{
  "data": {
    "documentType": "NIT",
    "documentNumber": "900123456",
    "businessName": "PROVEEDORA EJEMPLO SAS",
    "isFictitiousSupplier": true,
    "status": "PROVEEDOR FICTICIO",
    "resolutionNumber": "RES-001",
    "article": "Art. 671 Estatuto Tributario"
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
  "message": "At least one search parameter must be provided."
}
```

#### 200 (Sans correspondance)

```json
{
  "data": {
    "documentType": "NIT",
    "documentNumber": "800000111",
    "isFictitiousSupplier": false,
    "status": "SIN REGISTRO EN LISTA DE PROVEEDORES FICTICIOS O INSOLVENTES",
    "matches": []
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

La consultation des **fournisseurs fictifs ou insolvables** filtre l'article 671 de la DIAN. Envoyez `documentNumber` (ou l'alias `nit`) ou `businessName` (alias `companyName` et `fullName`). Un fournisseur listé met `isFictitiousSupplier` à true et inclut la résolution. Une absence nette reste un HTTP 200 avec `isFictitiousSupplier` à false. Cette route ne répond pas 404 pour une absence nette.

## Ce que l'appel renvoie

- `isFictitiousSupplier` — true seulement si la DIAN liste le sujet
- `resolutionNumber`, `resolutionDate` et `publicationDate` en cas de correspondance
- `matches` — vide si rien n'est listé
- `status` — libellé de liste ou phrase de non-inscription

## Cas d'usage

- Bloquez un fournisseur que la DIAN a marqué fictif ou insolvable.
- Enregistrez une absence nette comme 200 avec l'indicateur à false.
- Cherchez par NIT ou par raison sociale.

---

## Référence de l'API

### Remarques

- Envoyez un numéro ou un nom. Au moins l'un est obligatoire.
- Un sujet absent de la liste est un HTTP 200 avec `isFictitiousSupplier` à false.
- Ne traitez pas ce 200 comme un 404.
- Envoyez un JWT Bearer dans l'en-tête `Authorization`.
- Le JSON d'exemple illustre les champs. Un appel réel renvoie l'enregistrement des valeurs envoyées.
- N'envoyez pas d'indicateur de contournement du cache. Cette page ne documente que les paramètres client.

---

## Bac à sable

| Scénario | Paramètres | Résultat |
| :--- | :--- | :--- |
| Enregistrement à la source | `documentNumber: "900123456"` | 200 avec isFictitiousSupplier à true lorsque la source liste le sujet. |
| Valeur obligatoire absente | Omettez toutes les valeurs de recherche | 409 MissingParameter si aucune valeur de recherche n'est envoyée. |
| Valeur inconnue | `documentNumber: "00000000"` | 200 avec isFictitiousSupplier à false. Une absence nette reste un HTTP 200 et n'est pas un 404. |

401 lorsque le jeton Bearer est absent ou refusé.

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/co/dian/proveedores-ficticios
```

- Paramètres de requête : `documentNumber`, `businessName`, `documentType`
