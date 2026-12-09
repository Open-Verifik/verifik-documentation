# Listar Todas las Validaciones de Vivacidad de Documento

> Recupera una lista paginada de las validaciones de Vivacidad de Documento de tu cuenta con filtros opcionales.
> Canonical docs: https://docs.verifik.co/verifik-es/resources/listar-todas-las-vivacidades-documentos/

### Endpoint

**GET** `https://api.verifik.co/v2/document-liveness`

Devuelve una lista paginada de los registros de Vivacidad de Documento pertenecientes a tu cliente autenticado (o `AppRegistration` activo). Las imágenes guardadas con `saveImage: true` se devuelven automáticamente como URLs prefirmadas con vigencia limitada.

### Cabeceras

| Nombre | Valor | Requerido |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Sí |
| `Authorization` | `Bearer <token>` | Sí |

### Parámetros de Consulta

| Parámetro | Tipo | Predeterminado | Descripción |
| :--- | :--- | :--- | :--- |
| `page` | `number` | `1` | Número de página a consultar. |
| `perPage` | `number` | `25` | Registros por página. |
| `sort` | `string` | `-createdAt` | Criterio de ordenamiento (ej., `-createdAt`, `aggregatedScore`). |
| `where_isLive` | `boolean` | — | Filtra por veredicto global (`true` o `false`). |
| `where_appRegistration` | `string` | — | Filtra por ObjectId de `AppRegistration`. |
| `populates[]` | `string[]` | — | Relaciones opcionales a expandir (`client`, `appRegistration`). |

### Solicitud

#### cURL

```bash
curl -X GET "https://api.verifik.co/v2/document-liveness?page=1&perPage=10&where_isLive=false" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $VERIFIK_TOKEN"
```

#### Node.js

```javascript
const res = await fetch(
  "https://api.verifik.co/v2/document-liveness?page=1&perPage=10&where_isLive=false",
  {
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${process.env.VERIFIK_TOKEN}`,
    },
  }
);

const { data, total, page, pages } = await res.json();
console.log({ count: data.length, total, page, pages });
```

#### Python

```python
import os, requests

res = requests.get(
    "https://api.verifik.co/v2/document-liveness",
    params={"page": 1, "perPage": 10, "where_isLive": "false"},
    headers={
        "Content-Type": "application/json",
        "Authorization": f"Bearer {os.environ['VERIFIK_TOKEN']}",
    },
    timeout=15,
)
print(res.json())
```

### Respuesta

#### 200 OK

```json
{
  "data": [
    {
      "_id": "69001b0d3440483cbaae2d69",
      "client": "68f18d25aafc7dbd2a0bd416",
      "imageSaved": false,
      "imageUrl": null,
      "screenReplayProbability": 0.085,
      "printedCopyProbability": 0.842,
      "portraitSubstitutionProbability": 0.911,
      "digitalManipulationProbability": 0.887,
      "isLive": false,
      "aggregatedScore": 0.085,
      "aggregateWarnings": [],
      "createdAt": "2026-12-08T17:31:00.000Z",
      "updatedAt": "2026-12-08T17:31:00.000Z"
    }
  ],
  "total": 1,
  "limit": 10,
  "page": 1,
  "pages": 1
}
```

#### 401 / 403

```json
{
  "code": "Forbidden",
  "message": "forbidden"
}
```
