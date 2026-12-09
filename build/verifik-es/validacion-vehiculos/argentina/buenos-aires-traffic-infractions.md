# Buenos Aires - Infracciones de Tránsito

> Consulta infracciones de tránsito en Buenos Aires por placa de vehículo argentina.
> Canonical docs: https://docs.verifik.co/verifik-es/validacion-vehiculos/argentina/buenos-aires-traffic-infractions/

### Endpoint

```
GET https://api.verifik.co/v2/ar/buenos-aires/traffic-infractions
```

Utiliza este endpoint para verificar si una placa tiene infracciones de tránsito en Buenos Aires. La respuesta incluye la placa, total de registros, números de caso y acta, estado, montos, autoridad emisora, fechas y detalles de infracción cuando se encuentren registros.

### Headers

| Name          | Value              |
| ------------- | ------------------ |
| Accept        | `application/json` |
| Authorization | `Bearer <token>`   |

### Parámetros

| Nombre | Tipo | Requerido | Descripción |
| ---- | ---- | -------- | ----------- |
| `plate` | string | **Yes** | Formato Mercosur `AA-123-BB` (envíe `AA123BB`, sin espacios ni signos de puntuación). |

### Solicitud

#### JavaScript

```javascript
import axios from 'axios';

const { data } = await axios.get('https://api.verifik.co/v2/ar/buenos-aires/traffic-infractions', {
  params: { plate: 'AA123BB' },
  headers: {
    Accept: 'application/json',
    Authorization: `Bearer ${process.env.VERIFIK_TOKEN}`,
  },
});

console.log(data);
```

#### Python

```python
import os
import requests

url = "https://api.verifik.co/v2/ar/buenos-aires/traffic-infractions"
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
params = {"plate": "AA123BB"}
response = requests.get(url, headers=headers, params=params)
print(response.json())
```

### Respuesta

#### 200

```json
{
  "data": {
    "plate": "AA123BB",
    "totalRecords": "1",
    "infractions": [
      {
        "caseNumber": "BA-10000001",
        "actNumber": "ACT-10000001",
        "status": "Pendiente",
        "isExpired": false,
        "totalAmount": "10012501",
        "details": [
          {
            "article": "Ley 24.449",
            "description": "Exceso de velocidad"
          }
        ],
        "issuingAuthority": "Buenos Aires",
        "infractionDate": "2026-01-15T12:00:00.000Z",
        "issueDate": "2026-01-16T12:00:00.000Z",
        "dueDate": "2026-02-15T12:00:00.000Z"
      }
    ]
  },
  "signature": {
    "dateTime": "July 1, 2026 10:00 AM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 404

```json
{
  "code": "NotFound",
  "message": "Record not found."
}
```

#### 409

```json
{
  "code": "MissingParameter",
  "message": "missing plate\n"
}
```

#### 500

```json
{
  "code": "InternalServerError",
  "message": "Server error."
}
```

### Campos de respuesta

| Campo | Tipo | Descripción |
| ----- | ---- | ----------- |
| `plate` | string | Placa normalizada. |
| `totalRecords` | string | Número de registros devueltos por la fuente. |
| `infractions` | object[] | Registros de infracciones de tránsito asociados a la placa. |
| `infractions[].caseNumber` | string \| null | Número de caso. |
| `infractions[].actNumber` | string \| null | Número de acta. |
| `infractions[].status` | string \| null | Estado público del caso. |
| `infractions[].isExpired` | boolean \| null | Indica si el registro está vencido. |
| `infractions[].totalAmount` | string \| null | Monto total devuelto por la fuente. |
| `infractions[].details` | object[] | Artículos y descripciones de la infracción. |

### Notas

- Este endpoint está limitado a registros de infracciones de tránsito de Buenos Aires.
- `infractions` puede ser un array vacío cuando la placa no tiene infracciones devueltas.
