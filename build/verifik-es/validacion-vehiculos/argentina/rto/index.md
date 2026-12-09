# Argentina - RTO

> Consulta registros de inspección RTO argentinos por placa de vehículo.
> Canonical docs: https://docs.verifik.co/verifik-es/validacion-vehiculos/argentina/rto/

### Endpoint

```
GET https://api.verifik.co/v2/ar/rto
```

Utiliza este endpoint para consultar registros de inspección RTO argentinos por placa. La respuesta incluye resultado de inspección, tipo de inspección, fechas de inspección y vencimiento, certificado, categoría de escalabilidad, centro de inspección y tipo de alerta.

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

const { data } = await axios.get('https://api.verifik.co/v2/ar/rto', {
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

url = "https://api.verifik.co/v2/ar/rto"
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
    "inspections": [
      {
        "plate": "AA123BB",
        "result": "CONDICIONAL",
        "inspectionType": "RTO",
        "inspectionDate": "2026-01-15",
        "expirationDate": "2027-01-15",
        "certificate": "RTO-10000001",
        "scalabilityCategory": "L",
        "inspectionCenter": "CENT UTN",
        "alertType": "danger"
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
| `totalRecords` | string | Número de registros RTO devueltos. |
| `inspections` | object[] | Registros de inspección RTO. |
| `inspections[].result` | string \| null | Resultado de la inspección. |
| `inspections[].inspectionType` | string \| null | Etiqueta del tipo de inspección. |
| `inspections[].inspectionDate` | string \| null | Fecha de inspección. |
| `inspections[].expirationDate` | string \| null | Fecha de vencimiento. |
| `inspections[].certificate` | string \| null | Identificador del certificado. |
| `inspections[].scalabilityCategory` | string \| null | Categoría de escalabilidad devuelta por la fuente. |
| `inspections[].inspectionCenter` | string \| null | Nombre del centro de inspección. |
| `inspections[].alertType` | string \| null | Tipo de alerta de la fuente cuando esté disponible. |

### Notas

- Los campos de fecha se normalizan cuando la fuente devuelve un valor día/mes/año reconocible.
- Los registros RTO se devuelven como un array `inspections` para manejar múltiples registros por placa.
