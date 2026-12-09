# Eliminar Archivos de Documento

> Borra las imágenes almacenadas de una validación de documento conservando sus resultados

> Canonical docs: https://docs.verifik.co/verifik-es/resources/data-retention/delete-document-validation-files/
### Endpoint

```http
DELETE https://api.verifik.co/v2/document-validations/{id}/files
```

Elimina permanentemente los archivos de imagen (frente y reverso) de una validación de documento. Los metadatos de verificación, el estado y los puntajes se conservan para facturación y reportes.

### Headers

| Nombre | Valor |
| :--- | :--- |
| `Content-Type` | `application/json` |
| `Authorization` | `Bearer <token>` |

### Parámetros de ruta

| Nombre | Tipo | Requerido | Descripción |
| :--- | :--- | :--- | :--- |
| `id` | `string` | Sí | Identificador único del registro de validación de documento |

### Solicitud

#### Node.js

```javascript
const docId = "6add0c680b29eb28766c82ce";
const res = await fetch(`https://api.verifik.co/v2/document-validations/${docId}/files`, {
  method: "DELETE",
  headers: {
    Authorization: `Bearer ${process.env.VERIFIK_TOKEN}`,
    "Content-Type": "application/json",
  },
});
console.log(await res.json());
```

#### Python

```python
import os, requests

doc_id = "6add0c680b29eb28766c82ce"
url = f"https://api.verifik.co/v2/document-validations/{doc_id}/files"
headers = {
    "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}",
    "Content-Type": "application/json",
}

print(requests.delete(url, headers=headers).json())
```

### Respuesta

#### 200

```json
{
  "data": {
    "_id": "6add0c680b29eb28766c82ce",
    "status": "ACTIVE_BUT_UNVERIFIED",
    "documentType": "CC",
    "files": [],
    "url": null,
    "backUrl": null,
    "hasFrontImage": false,
    "hasBackImage": false,
    "retention": {
      "purgedAt": "2026-10-26T22:30:00.000Z",
      "purgeReason": "manual_delete"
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
  "message": "Document validation not found",
  "code": "NotFound"
}
```
