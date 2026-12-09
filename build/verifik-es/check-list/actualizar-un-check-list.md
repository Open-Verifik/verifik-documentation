# Actualizar una checklist

> Actualiza una Check List. Los campos omitidos conservan su valor actual
> Canonical docs: https://docs.verifik.co/verifik-es/check-list/actualizar-un-check-list/

### Endpoint

**PUT** `https://api.verifik.co/v2/check-lists/{id}`

Devuelve la lista actualizada. Úsalo cuando el usuario agregue o quite servicios (featureCodes), cambie el nombre o defina status. Ids inválidos y listas de otros clientes responden 404.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | ObjectId de la Check List al crear o listar. |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `name` | `string` | No | — | Nombre visible. Recortado, 1–150 caracteres. |
| `countries` | `string[]` | No | — | Países. Reemplaza la lista guardada si se envía. |
| `domains` | `string[]` | No | — | people, vehicles y/o businesses. Reemplaza la lista guardada si se envía. |
| `featureCodes` | `string[]` | No | — | Valores code de AppFeature. Reemplaza la lista guardada si se envía. |
| `status` | `string` | No | — | draft o active. Solo etiqueta. |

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

Actualiza una Check List tuya. Envía solo los campos que quieras cambiar. Los campos omitidos conservan su valor actual. El documento fusionado se vuelve a validar, así que `name` debe seguir presente después de la fusión.

Guardar cambios no ejecuta consultas y no gasta créditos. En Smart-Agent, los países quedan fijos después de crear — esta API sí acepta un nuevo arreglo `countries` si lo envías.

### Notes

- Los campos omitidos conservan su valor. Enviar `featureCodes` reemplaza todo el arreglo — no es un merge de códigos.
- Después de la fusión, Joi sigue exigiendo `name`. Vaciar el nombre falla con `ValidationError`.
- Los `featureCodes` desconocidos responden `409` (`check_list_invalid_feature`).
- Una feature cuyo país queda fuera de los `countries` fusionados responde `409` (`check_list_feature_country_mismatch`), salvo que sea mundial o `countries` esté vacío.
- Actualizar no gasta créditos. Ejecutar un código guardado es una llamada al catálogo. SmartBatch es un producto aparte.
- Recorrido de producto: [Check List](/verifik-es/check-list).

Referencia Markdown en texto plano

### Endpoint

```
PUT https://api.verifik.co/v2/check-lists/{id}
```

- Path params: `id`
- Body params: `name`, `countries`, `domains`, `featureCodes`, `status`
