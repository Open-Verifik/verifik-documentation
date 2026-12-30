# Supprimer les données d'une personne inscrite (droit à l'effacement)

> Effacer définitivement toutes les images KYC, les selfies et les données personnelles d'une personne inscrite, conformément au RGPD et au Habeas Data
> Canonical docs: https://docs.verifik.co/verifik-fr/resources/data-retention/delete-app-registration-data/

### Endpoint

**DELETE** `https://api.verifik.co/v2/app-registrations/{id}/data`

Exécute une demande de droit à l'effacement (RGPD / Ley 1581) pour une seule inscription. Toutes les images de documents, tous les selfies et toutes les données personnelles associés (noms, dates, numéros de document, OCR brut et chiffré) sont définitivement supprimés de DigitalOcean Spaces et de MongoDB.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | Identifiant unique de l'inscription d'application |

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
    "_id": "6add0c680b29eb28766c82ce",
    "status": "COMPLETED",
    "client": "6266193db77ccc8111730c90",
    "project": "6266193db77ccc8111730c91",
    "retention": {
      "purgedAt": "2026-10-26T22:35:00.000Z",
      "purgeReason": "right_to_erasure"
    }
  }
}
```

#### 403

```json
{
  "message": "Manual erase is disabled by policy",
  "code": "Forbidden"
}
```

#### 404

```json
{
  "message": "App registration not found",
  "code": "NotFound"
}
```

Référence Markdown en texte brut

### Endpoint

```
DELETE https://api.verifik.co/v2/app-registrations/{id}/data
```

- Paramètres de chemin : `id`
