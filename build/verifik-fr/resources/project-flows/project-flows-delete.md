# Supprimer un flux de projet

> Supprimer un flux de projet et sa configuration associée
> Canonical docs: https://docs.verifik.co/verifik-fr/resources/project-flows/project-flows-delete/

### Endpoint

**DELETE** `https://api.verifik.co/v3/project-flows/{id}`

Supprimez définitivement un flux de projet et toute sa configuration associée. Cette action est irréversible.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | Identifiant unique du flux de projet à supprimer |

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
    "_id": "64a1b2c3d4e5f6789012346",
    "type": "onboarding",
    "target": "personal",
    "status": "deleted"
  }
}
```

#### 400

```json
{
  "message": "Invalid project flow ID format",
  "code": "BadRequest"
}
```

#### 401/403

```json
{
  "message": "Access forbidden",
  "code": "Forbidden"
}
```

#### 404

```json
{
  "message": "Project flow not found",
  "code": "NotFound"
}
```

#### 409

```json
{
  "message": "Cannot delete project flow with active users",
  "code": "Conflict"
}
```

### Remarques

- **Action irréversible** : la suppression d'un flux de projet est définitive et ne peut pas être annulée. Toutes les données de configuration associées sont définitivement retirées du système.
- **Suppression logique** : dans les environnements de développement, les flux de projet sont supprimés de façon logique (marqués comme supprimés, mais conservés en base de données). En production, ils sont définitivement retirés.
- **Suppression en cascade** : lorsqu'un flux de projet est supprimé, les ressources associées suivantes le sont aussi : données de configuration, références de webhooks, paramètres d'intégration et modèles de documents.
- **Incidence sur le projet parent** : supprimer un flux de projet le retire du tableau `projectFlows` du projet parent et peut modifier l'état de configuration global du projet.
- **Vérifications avant suppression** : avant de supprimer, assurez-vous qu'aucun utilisateur n'est en cours de vérification, vérifiez si le projet parent dépend de ce flux, exportez les données de configuration nécessaires et confirmez qu'aucun système externe n'en dépend.
- **Suppression en toute sécurité** : envisagez de passer d'abord le statut du flux de projet à "paused" afin d'empêcher de nouveaux utilisateurs de démarrer le processus pendant que vous préparez la suppression.
- **Conservation des données** : assurez-vous d'avoir exporté les données de configuration nécessaires avant la suppression, car cette action retire définitivement tous les paramètres propres au flux.

Référence Markdown en texte brut

### Endpoint

```
DELETE https://api.verifik.co/v3/project-flows/{id}
```

- Paramètres de chemin : `id`
