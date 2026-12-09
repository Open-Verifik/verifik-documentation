# Delete Project Flow

> Remove a project flow and its associated configuration
> Canonical docs: https://docs.verifik.co/verifik-pt/resources/project-flows/project-flows-delete/

### Endpoint

**DELETE** `https://api.verifik.co/v3/project-flows/{id}`

Permanently delete a project flow and all its associated configuration. This action cannot be undone.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | The unique identifier of the project flow to delete |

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

### Notes

- **Irreversible Action**: Project flow deletion is permanent and cannot be undone. All associated configuration data will be permanently removed from the system.
- **Soft Delete Behavior**: In development environments, project flows are soft-deleted (marked as deleted but remain in database). In production, they are permanently removed.
- **Cascade Deletion**: When a project flow is deleted, the following associated resources are also removed: Configuration Data, Webhook References, Integration Settings, and Document Templates.
- **Impact on Parent Project**: Deleting a project flow will remove it from the parent project's `projectFlows` array and may affect the project's overall configuration status.
- **Pre-deletion Checks**: Before deleting, ensure no users are currently going through the verification process, check if the parent project depends on this flow, export any necessary configuration data, and verify no external systems depend on this flow.
- **Safe Deletion**: Consider setting the project flow status to "paused" first to prevent new users from starting the process while you prepare for deletion.
- **Data Retention**: Ensure you have exported any necessary configuration data before deletion, as this action permanently removes all flow-specific settings.

Referência Markdown em texto simples

### Endpoint

```
DELETE https://api.verifik.co/v3/project-flows/{id}
```

- Path params: `id`
