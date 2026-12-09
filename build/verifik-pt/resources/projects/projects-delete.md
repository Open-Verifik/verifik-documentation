# Delete Project

> Remove a project and its associated project flows
> Canonical docs: https://docs.verifik.co/verifik-pt/resources/projects/projects-delete/

### Endpoint

**DELETE** `https://api.verifik.co/v3/projects/{id}`

Permanently delete a project and all its associated project flows. This action cannot be undone.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | The unique identifier of the project to delete |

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

### Notes

- **Irreversible Action**: Project deletion is permanent and cannot be undone. All associated data will be permanently removed from the system.
- **Cascade Deletion**: When a project is deleted, the following associated resources are also removed: Project Flows, Webhooks, Project Members, and Configuration Data.
- **Pre-deletion Checks**: Before deleting, ensure no users are currently going through the KYC process, export any necessary data, check for external system dependencies, and ensure deletion complies with data retention requirements.
- **Project Status**: Only projects with status `draft` or `paused` can be deleted. Active projects must be paused first.
- **Safe Deletion**: Consider setting the project status to "paused" first to prevent new users from starting the process while you prepare for deletion.
- **Data Retention**: Ensure you have exported any necessary data before deletion, as this action permanently removes all project data.

Referência Markdown em texto simples

### Endpoint

```
DELETE https://api.verifik.co/v3/projects/{id}
```

- Path params: `id`
