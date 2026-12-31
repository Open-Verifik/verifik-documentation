# Mettre à jour une checklist

> Mettre à jour une Check List. Les champs omis conservent leurs valeurs actuelles
> Canonical docs: https://docs.verifik.co/verifik-fr/check-list/update-a-check-list/

### Endpoint

**PUT** `https://api.verifik.co/v2/check-lists/{id}`

Renvoie la liste mise à jour. Utilisez cet appel lorsque l’utilisateur ajoute ou retire des services (featureCodes), change le nom ou définit status. Les ids invalides et les listes d’autres clients renvoient 404.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | ObjectId Check List issu de la création ou de la liste. |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `name` | `string` | No | — | Nom d’affichage. Espaces en trop retirés, 1–150 caractères. |
| `countries` | `string[]` | No | — | Noms de pays. Remplace la liste stockée lorsqu’il est envoyé. |
| `domains` | `string[]` | No | — | people, vehicles et/ou businesses. Remplace la liste stockée lorsqu’il est envoyé. |
| `featureCodes` | `string[]` | No | — | Valeurs code AppFeature. Remplace la liste stockée lorsqu’il est envoyé. |
| `status` | `string` | No | — | draft ou active. Libellé d’organisation uniquement. |

### Example Path Parameters

```json
{
  "id": "id_123456"
}
```

### Example Request Body

```json
{
  "featureCodes": [
    "co-cedula",
    "cl-rut"
  ],
  "domains": [
    "people"
  ]
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "_id": "6aa224c87034a338385c28c0",
    "client": "507f1f77bcf86cd799439013",
    "name": "KYC Colombia",
    "countries": [
      "Colombia",
      "Chile"
    ],
    "domains": [
      "people"
    ],
    "featureCodes": [
      "co-cedula",
      "cl-rut"
    ],
    "status": "draft",
    "createdAt": "2026-09-10T03:32:00.000Z",
    "updatedAt": "2026-09-10T03:33:00.000Z"
  }
}
```

#### 403

```json
{
  "message": "Client context required",
  "code": "Forbidden"
}
```

#### 404

```json
{
  "message": "check_list_not_found",
  "code": "check_list_not_found"
}
```

#### 409

```json
{
  "message": "\"name\" is required",
  "code": "ValidationError"
}
```

#### 409 invalid feature

```json
{
  "message": "check_list_invalid_feature",
  "code": "check_list_invalid_feature"
}
```

Mettez à jour une Check List que vous possédez. Envoyez uniquement les champs que vous voulez changer. Les champs omis conservent leurs valeurs actuelles. Le document fusionné est ensuite revalidé, donc `name` doit toujours être présent après la fusion.

Enregistrer les changements n’exécute pas de consultations et ne consomme pas de crédits. Dans Smart-Agent, les pays sont verrouillés après la création — cette API accepte encore un nouveau tableau `countries` si vous en envoyez un.

### Remarques

- Les champs omis conservent leurs valeurs actuelles. Envoyer `featureCodes` remplace tout le tableau — ce n’est pas une fusion partielle des codes.
- Après fusion, Joi exige toujours `name`. Vider le nom échoue avec `ValidationError`.
- Les `featureCodes` inconnus renvoient `409` (`check_list_invalid_feature`).
- Une feature dont le pays est hors des `countries` fusionnés renvoie `409` (`check_list_feature_country_mismatch`) sauf si la feature est mondiale ou si `countries` est vide.
- Les mises à jour ne consomment pas de crédits. Exécuter un code enregistré est un appel catalogue. SmartBatch est un produit distinct.
- Parcours produit : [Check List](/verifik-fr/check-list).

Référence Markdown en texte brut

### Endpoint

```
PUT https://api.verifik.co/v2/check-lists/{id}
```

- Paramètres de chemin : `id`
- Paramètres du corps : `name`, `countries`, `domains`, `featureCodes`, `status`
