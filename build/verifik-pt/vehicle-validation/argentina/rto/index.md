# 🇦🇷 Argentina — RTO

> Consulte registros de inspeção RTO argentina pela placa do veículo.
> Canonical docs: https://docs.verifik.co/verifik-pt/vehicle-validation/argentina/rto/

### Endpoint

```
GET https://api.verifik.co/v2/ar/rto
```

Use este endpoint para consultar registros de inspeção RTO argentina pela placa. A resposta inclui resultado da inspeção, tipo de inspeção, datas de inspeção e vencimento, certificado, categoria de escalabilidade, centro de inspeção e tipo de alerta.

### Cabeçalhos

| Name          | Value              |
| ------------- | ------------------ |
| Accept        | `application/json` |
| Authorization | `Bearer <token>`   |

### Parâmetros

| Nome | Tipo | Obrigatório | Descrição |
| ---- | ---- | -------- | ----------- |
| `plate` | string | **Yes** | Formato Mercosur `AA-123-BB` (envie `AA123BB`, sem espaços ou pontuação). |

### Requisição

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

### Resposta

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

### Campos de resposta

| Campo | Tipo | Descrição |
| ----- | ---- | ----------- |
| `plate` | string | Placa normalizada. |
| `totalRecords` | string | Número de registros RTO retornados. |
| `inspections` | object[] | Registros de inspeção RTO. |
| `inspections[].result` | string \| null | Resultado da inspeção. |
| `inspections[].inspectionType` | string \| null | Rótulo do tipo de inspeção. |
| `inspections[].inspectionDate` | string \| null | Data da inspeção. |
| `inspections[].expirationDate` | string \| null | Data de vencimento. |
| `inspections[].certificate` | string \| null | Identificador do certificado. |
| `inspections[].scalabilityCategory` | string \| null | Categoria de escalabilidade retornada pela fonte. |
| `inspections[].inspectionCenter` | string \| null | Nome do centro de inspeção. |
| `inspections[].alertType` | string \| null | Tipo de alerta da fonte quando disponível. |

### Notas

- Campos de data são normalizados quando a fonte retorna um valor dia/mês/ano reconhecível.
- Registros RTO são retornados como array `inspections` para lidar com múltiplos registros por placa.
