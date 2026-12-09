# Obtener una checklist

> Recupera una Check List por id en tu cuenta de cliente
> Canonical docs: https://docs.verifik.co/verifik-es/check-list/obtener-un-check-list/

### Endpoint

**GET** `https://api.verifik.co/v2/check-lists/{id}`

Devuelve la lista guardada: name, countries, domains, featureCodes y status. Usa esos códigos con las URLs de SmartCheck / catálogo. No hay una acción de ejecutar checklist en esta ruta.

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

Carga una Check List por id. La lista debe pertenecer al cliente del JWT. Un ObjectId inválido, una lista inexistente o una lista de otro cliente responden `404`.

Esta llamada no ejecuta consultas y no gasta créditos. Usa `featureCodes` del documento para llamar cada API del catálogo tú mismo.

### Notes

- Los ObjectId inválidos y las listas de otros clientes responden `404` (`check_list_not_found`).
- La respuesta no incluye una URL de reanudación ni una URL de lote. Check List solo guarda la mezcla.
- Para cambiar campos, usa [Actualizar una checklist](/verifik-es/check-list/actualizar-un-check-list). Para eliminarla, usa [Eliminar una checklist](/verifik-es/check-list/eliminar-un-check-list).
- Ejecutar un código de `featureCodes` es una llamada normal al catálogo y gasta créditos ahí. Ver [SmartCheck](/verifik-es/verificacion-inteligente).

Referencia Markdown en texto plano

### Endpoint

```
GET https://api.verifik.co/v2/check-lists/{id}
```

- Path params: `id`
