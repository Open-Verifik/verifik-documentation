# Eliminar una checklist

> Elimina una Check List tuya y recibe el documento borrado
> Canonical docs: https://docs.verifik.co/verifik-es/check-list/eliminar-un-check-list/

### Endpoint

**DELETE** `https://api.verifik.co/v2/check-lists/{id}`

Quita la lista de la colección del cliente y devuelve el documento eliminado. Después de esta llamada, GET / PUT / DELETE en el mismo id responden 404.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | ObjectId de la Check List al crear o listar. |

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

Elimina una Check List tuya. La API devuelve el documento eliminado en `{ data }`. Un ObjectId inválido, una lista inexistente o una lista de otro cliente responden `404`.

Eliminar no ejecuta consultas y no gasta créditos. El historial del catálogo y los trabajos de SmartBatch que usaron los mismos códigos no se borran.

### Notes

- El cuerpo `200` es el documento eliminado, no un objeto vacío.
- Los ObjectId inválidos y las listas de otros clientes responden `404` (`check_list_not_found`).
- Eliminar no gasta créditos y no cancela trabajo del catálogo ni de SmartBatch.
- No hay un endpoint para ejecutar la checklist. Ver [Check List](/verifik-es/check-list) y [SmartBatch](/verifik-es/smart-batch).

Referencia Markdown en texto plano

### Endpoint

```
DELETE https://api.verifik.co/v2/check-lists/{id}
```

- Path params: `id`
