# Buenos Aires — Inspeção técnica

> Consulte o histórico de inspeção técnica em Buenos Aires pela placa argentina.
> Canonical docs: https://docs.verifik.co/verifik-pt/vehicle-validation/argentina/buenos-aires-technical-inspection/

### Endpoint

```
GET https://api.verifik.co/v2/ar/buenos-aires/technical-inspection
```

Use este endpoint para consultar o histórico de inspeção técnica em Buenos Aires pela placa. A resposta retorna registros com identificadores de verificação, datas de verificação e vencimento, tipo de resultado, número do selo, comentários, marca e modelo do veículo, e nome da planta de inspeção.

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

const { data } = await axios.get('https://api.verifik.co/v2/ar/buenos-aires/technical-inspection', {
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

url = "https://api.verifik.co/v2/ar/buenos-aires/technical-inspection"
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
        "verificationId": "10000001",
        "verificationDate": "2026-01-15 10:30:00",
        "resultTypeId": "2",
        "comments": "Observada",
        "stickerNumber": "OB-10000001",
        "expirationDate": "2027-01-15",
        "isReverification": false,
        "brand": "TOYOTA",
        "model": "COROLLA",
        "plantName": "Planta VTV Buenos Aires"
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
| `totalRecords` | string | Número de registros de inspeção técnica retornados. |
| `inspections` | object[] | Registros de inspeção técnica. |
| `inspections[].verificationId` | string \| null | Identificador de verificação. |
| `inspections[].verificationDate` | string \| null | Data de verificação da inspeção. |
| `inspections[].resultTypeId` | string \| null | Identificador do tipo de resultado retornado pela fonte. |
| `inspections[].stickerNumber` | string \| null | Número do selo de inspeção. |
| `inspections[].expirationDate` | string \| null | Data de vencimento da inspeção. |
| `inspections[].brand` | string \| null | Marca do veículo. |
| `inspections[].model` | string \| null | Modelo do veículo. |
| `inspections[].plantName` | string \| null | Nome da planta de inspeção. |

### Notas

- Este endpoint está limitado a registros de inspeção técnica de Buenos Aires.
- Campos de data são normalizados quando a fonte retorna um valor dia/mês/ano reconhecível.
