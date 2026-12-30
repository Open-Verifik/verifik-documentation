# Mondial - Informations de base du téléphone

> Informations de ligne d'un numéro de téléphone dans le monde entier via GET ou POST /v2/look-ups/phone-basic : opérateur, type de ligne, activité et indices de portabilité. Prix fixe par recherche réussie.
> Canonical docs: https://docs.verifik.co/verifik-fr/identity/phone-basic/

### Endpoint

**GET** `https://api.verifik.co/v2/look-ups/phone-basic`

Le service Phone Basic renvoie les informations de ligne d'un numéro mobile ou fixe dans le monde entier : opérateur actuel et d'origine, type de ligne, type de SIM, activité de la ligne et indices de portabilité. Il ne renvoie ni le nom du titulaire, ni le genre, ni les adresses, ni la présence en ligne. Envoyez countryCode (indicatif numérique) et phone (numéro national, sans indicatif…

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `countryCode` | `string` | Yes | — | Indicatif téléphonique numérique, et non ISO2. Exemple : 57 pour la Colombie, 1 pour les États-Unis. |
| `phone` | `string` | Yes | — | Numéro national de la ligne à consulter, sans l'indicatif du pays, ni espaces ni ponctuation. Example: `3006094511`. |

### Example Query

```json
{
  "countryCode": "57",
  "phone": "3006094511"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "about": "Carrier X",
    "countryCode": "57",
    "lineDetails": {
      "activeSinceDays": 900,
      "carrier": "Carrier X",
      "isActive": true,
      "isDisposable": false,
      "isPorted": true,
      "lastPortedDate": "2023-11-02T14:20:00Z",
      "lineType": "MOBILE",
      "numberOfPorts": 1,
      "originalCarrier": "Carrier Y",
      "simType": "POSTPAID"
    },
    "phone": "3006094511",
    "phones": [
      {
        "countryCode": "CO",
        "dialingCode": 57,
        "e164Format": "+573006094511",
        "nationalFormat": "3006094511"
      }
    ]
  },
  "signature": {
    "dateTime": "March 13, 2024 10:48 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 404

```json
{
  "code": "NotFound",
  "message": "Record not found."
}
```

#### 409 (Missing Parameters)

```json
{
  "code": "MissingParameter",
  "message": "countryCode|phone is missing"
}
```

#### 409 (Upstream Unavailable)

```json
{
  "code": "Conflict",
  "message": "Endpoint out of service."
}
```

## Référence de l'API

#### Tarifs

**Prix fixe par recherche réussie** — le même que celui du composant **Informations de ligne** de [Phone Lookup](/verifik-fr/identity/phone-lookup). Utilisez cet endpoint lorsque vous n'avez besoin que de ces données et souhaitez un coût prévisible par appel. Un **404** (aucun résultat) n'est jamais facturé.

[Recherche téléphonique](/verifik-fr/identity/phone-lookup) (`/v2/look-ups/phone`) renvoie ensemble l'identité, les détails de la ligne et la présence en ligne, avec une **tarification dynamique** (vous payez chaque composant renvoyé). Les endpoints à composant unique sont :

| Endpoint | Renvoie | Prix |
| --- | --- | --- |
| [`/v2/look-ups/id-enrichment`](/verifik-fr/identity/phone-identity-enrichment) | Identité du titulaire : `name`, `gender`, `addresses` | Fixe |
| [`/v2/look-ups/phone-basic`](/verifik-fr/identity/phone-basic) | Détails de la ligne : opérateur, type, activité, portabilité | Fixe |
| [`/v2/look-ups/phone-social`](/verifik-fr/identity/phone-social) | Présence en ligne : services en ligne associés au numéro | Fixe |
| [`/v2/look-ups/phone`](/verifik-fr/identity/phone-lookup) | Tout ce qui précède, si disponible | Dynamique (somme des composants renvoyés) |

Les prix par plan figurent sur la page de tarification de votre tableau de bord.

### Remarques

- **GET** et **POST** sont tous deux pris en charge. POST accepte les mêmes champs dans un corps JSON.
- `countryCode` est l'**indicatif téléphonique numérique** (par exemple `57`), et non un code pays ISO2 comme `CO`.
- Envoyez `phone` comme **numéro national uniquement** : n'ajoutez pas à nouveau l'indicatif du pays.
- Les champs de `lineDetails` peuvent être `null` lorsqu'ils sont inconnus pour ce numéro. `about` reprend le nom de l'opérateur pour assurer la compatibilité avec Phone Lookup.
- **Prix fixe** par recherche aboutie. Un **404** signifie que rien n'a été trouvé et n'est **jamais facturé**.
- La requête répond en 55 secondes au maximum. Une recherche trop lente renvoie **409** avec `Endpoint timed out, try again later.` et n'est pas facturée.
- Cet endpoint ne prouve **pas** que l'appelant possède le téléphone. Pour une vérification par OTP, utilisez les [validations téléphoniques](/verifik-fr/resources/phone-validations).

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/look-ups/phone-basic
```

- Paramètres de requête : `countryCode`, `phone`
