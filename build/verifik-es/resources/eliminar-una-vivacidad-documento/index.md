# Eliminar una Validación de Vivacidad de Documento

> Elimina permanentemente un registro de Vivacidad de Documento y borra su imagen asociada del almacenamiento privado.
> Canonical docs: https://docs.verifik.co/verifik-es/resources/eliminar-una-vivacidad-documento/

### Endpoint

**DELETE** `https://api.verifik.co/v2/document-liveness/{id}`

Elimina permanentemente un registro de Vivacidad de Documento perteneciente a tu cliente autenticado. Si el registro se creó con `saveImage: true`, Verifik también borra automáticamente el archivo de imagen guardado en almacenamiento privado.

> **WARNING: Acción permanente**
La eliminación es irreversible y borra de inmediato tanto el registro en base de datos como la imagen asociada.

### Cabeceras

| Nombre | Valor | Requerido |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Sí |
| `Authorization` | `Bearer <token>` | Sí |

### Parámetros de Ruta

| Parámetro | Tipo | Requerido | Descripción |
| :--- | :--- | :--- | :--- |
| `id` | `string` | **Sí** | ObjectId hexadecimal de 24 caracteres del registro a eliminar. Un ID mal formado devuelve `400:invalid_id`. |

### Solicitud

#### cURL

```bash
curl -X DELETE "https://api.verifik.co/v2/document-liveness/69001b0d3440483cbaae2d68" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $VERIFIK_TOKEN"
```

#### Node.js

```javascript
const res = await fetch("https://api.verifik.co/v2/document-liveness/69001b0d3440483cbaae2d68", {
  method: "DELETE",
  headers: {
    "Content-Type": "application/json",
    Authorization: `Bearer ${process.env.VERIFIK_TOKEN}`,
  },
});

const payload = await res.json();
console.log("Eliminado:", payload.data._id);
```

#### Python

```python
import os, requests

res = requests.delete(
    "https://api.verifik.co/v2/document-liveness/69001b0d3440483cbaae2d68",
    headers={
        "Content-Type": "application/json",
        "Authorization": f"Bearer {os.environ['VERIFIK_TOKEN']}",
    },
    timeout=15,
)
print(res.json())
```

### Respuestas

#### 200 OK

```json
{
  "data": {
    "_id": "69001b0d3440483cbaae2d68",
    "client": "68f18d25aafc7dbd2a0bd416",
    "imageSaved": true,
    "isLive": true,
    "aggregatedScore": 0.7764,
    "createdAt": "2026-12-08T17:30:00.000Z",
    "updatedAt": "2026-12-08T17:30:00.000Z"
  }
}
```

#### 400 ID inválido

```json
{
  "code": "BadRequest",
  "message": "invalid_id"
}
```

#### 403 Prohibido

```json
{
  "code": "Forbidden",
  "message": "forbidden"
}
```

#### 404 No encontrado

```json
{
  "code": "NotFound",
  "message": "The endpoint does not contain the data requested"
}
```
