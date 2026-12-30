# Supprimer une checklist

> Supprimer une Check List que vous possédez et recevoir le document retiré
> Canonical docs: https://docs.verifik.co/verifik-fr/check-list/delete-a-check-list/

### Endpoint

**DELETE** `https://api.verifik.co/v2/check-lists/{id}`

Retire la liste de la collection du client et renvoie le document qui a été supprimé. Après cet appel, GET / PUT / DELETE sur le même id renvoient 404.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | ObjectId Check List issu de la création ou de la liste. |

### Example Path Parameters

```json
{
  "id": "id_123456"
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
      "co-cedula"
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

Supprimez une Check List que vous possédez. L’API renvoie le document supprimé dans `{ data }`. Un ObjectId invalide, une liste absente ou une liste appartenant à un autre client renvoie `404`.

La suppression n’exécute pas de consultations et ne consomme pas de crédits. L’historique catalogue et les jobs SmartBatch qui ont utilisé les mêmes codes de features ne sont pas retirés.

### Remarques

- Le corps `200` est le document supprimé, pas un objet vide.
- Les ObjectId invalides et les listes d’autres clients renvoient tous les deux `404` (`check_list_not_found`).
- La suppression ne consomme pas de crédits et n’annule pas le travail catalogue ou SmartBatch.
- Il n’y a pas d’endpoint d’exécution de checklist. Voir [Check List](/verifik-fr/check-list) et [SmartBatch](/verifik-fr/smart-batch).

Référence Markdown en texte brut

### Endpoint

```
DELETE https://api.verifik.co/v2/check-lists/{id}
```

- Paramètres de chemin : `id`
