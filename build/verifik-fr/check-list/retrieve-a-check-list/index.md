# Lire une checklist

> Lire une Check List par id sur votre compte client
> Canonical docs: https://docs.verifik.co/verifik-fr/check-list/retrieve-a-check-list/

### Endpoint

**GET** `https://api.verifik.co/v2/check-lists/{id}`

Renvoie la liste enregistrée : name, countries, domains, featureCodes et status. Utilisez ces codes avec les URL SmartCheck / catalogue correspondantes. Il n’y a pas d’action d’exécution de checklist sur ce chemin.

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
      "people",
      "vehicles"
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

Chargez une Check List par id. La liste doit appartenir au client du JWT. Un ObjectId invalide, une liste absente ou une liste appartenant à un autre client renvoie `404`.

Cet appel n’exécute pas de consultations et ne consomme pas de crédits. Utilisez `featureCodes` du document pour appeler chaque API catalogue vous-même.

### Remarques

- Les ObjectId invalides et les listes d’autres clients renvoient tous les deux `404` (`check_list_not_found`).
- La réponse n’inclut pas d’URL de reprise hébergée ni d’URL de lot. Check List stocke uniquement le mélange.
- Pour modifier les champs, utilisez [Mettre à jour une checklist](/verifik-fr/check-list/update-a-check-list). Pour la retirer, utilisez [Supprimer une checklist](/verifik-fr/check-list/delete-a-check-list).
- Exécuter un code de `featureCodes` est un appel catalogue normal et consomme des crédits à cet endroit.

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/check-lists/{id}
```

- Paramètres de chemin : `id`
