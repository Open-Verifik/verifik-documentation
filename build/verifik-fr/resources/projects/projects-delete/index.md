# Supprimer un projet

> Supprimer un projet et ses flux de projet associés
> Canonical docs: https://docs.verifik.co/verifik-fr/resources/projects/projects-delete/

### Endpoint

**DELETE** `https://api.verifik.co/v3/projects/{id}`

Supprimez définitivement un projet et tous ses flux de projet associés. Cette action est irréversible.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | Identifiant unique du projet à supprimer |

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
    "_id": "64a1b2c3d4e5f6789012345",
    "name": "Deleted Project",
    "status": "deleted"
  }
}
```

#### 400

```json
{
  "message": "Invalid project ID format",
  "code": "BadRequest",
  "status": 400,
  "timestamp": "2023-07-01T10:00:00.000Z"
}
```

#### 401/403

```json
{
  "message": "Access forbidden",
  "code": "Forbidden",
  "status": 401,
  "timestamp": "2023-07-01T10:00:00.000Z"
}
```

#### 401/403 (2)

```json
{
  "message": "Access forbidden",
  "code": "Forbidden"
}
```

#### 404

```json
{
  "message": "Project not found",
  "code": "NotFound"
}
```

### Remarques

- **Action irréversible** : la suppression d'un projet est définitive et ne peut pas être annulée. Toutes les données associées sont définitivement retirées du système.
- **Suppression en cascade** : lorsqu'un projet est supprimé, les ressources associées suivantes le sont aussi : flux de projet, webhooks, membres du projet et données de configuration.
- **Vérifications avant suppression** : avant de supprimer, assurez-vous qu'aucun utilisateur n'est en cours de processus KYC, exportez les données nécessaires, recherchez d'éventuelles dépendances de systèmes externes et vérifiez que la suppression respecte les exigences de conservation des données.
- **Statut du projet** : seuls les projets au statut `draft` ou `paused` peuvent être supprimés. Les projets actifs doivent d'abord être mis en pause.
- **Suppression en toute sécurité** : envisagez de passer d'abord le statut du projet à "paused" afin d'empêcher de nouveaux utilisateurs de démarrer le processus pendant que vous préparez la suppression.
- **Conservation des données** : assurez-vous d'avoir exporté les données nécessaires avant la suppression, car cette action retire définitivement toutes les données du projet.

Référence Markdown en texte brut

### Endpoint

```
DELETE https://api.verifik.co/v3/projects/{id}
```

- Paramètres de chemin : `id`
