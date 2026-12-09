# Peru — Permissão de Táxi SETARE Arequipa

> Valide se um veículo possui permissão de táxi SETARE ativa em Arequipa via GET /v2/pe/vehiculo/setare-arequipa.
> Canonical docs: https://docs.verifik.co/verifik-pt/vehicle-validation/peru/setare-arequipa/

### Endpoint

```
GET https://api.verifik.co/v2/pe/vehiculo/setare-arequipa
```

Valida se um veículo possui autorização **SETARE** de táxi em Arequipa (Peru) a partir da placa (**`plate`**), retornando `hasActivePermit`, `latestPermit` e `permits` dos registros municipais oficiais.

### Cabeçalhos (Headers)

| Nome          | Valor              |
| ------------- | ------------------ |
| Accept        | `application/json` |
| Authorization | `Bearer <token>`   |

### Parâmetros

| Nome    | Tipo   | Obrigatório | Descrição                                                                    | Exemplo  |
| ------- | ------ | ----------- | ---------------------------------------------------------------------------- | -------- |
| `plate` | string | **Sim**     | Número da placa a consultar (6 caracteres alfanuméricos, ex. `V3D236`).      | `V3D236` |

### Requisição (Request)

#### JavaScript

```javascript
import axios from 'axios';

const { data } = await axios.get('https://api.verifik.co/v2/pe/vehiculo/setare-arequipa', {
  params: { plate: 'V3D236' },
  headers: { Accept: 'application/json', Authorization: 'Bearer <seu_token>' },
});
console.log(data);
```

#### Python

```python
import http.client

conn = http.client.HTTPSConnection("api.verifik.co")
headers = {"Accept": "application/json", "Authorization": "Bearer <seu_token>"}
conn.request("GET", "/v2/pe/vehiculo/setare-arequipa?plate=V3D236", headers=headers)
print(conn.getresponse().read().decode("utf-8"))
```

### Resposta (Response)

#### 200

```json
{
  "data": {
    "hasActivePermit": true,
    "latestPermit": {
      "permitNumber": "24581",
      "manufactureYear": "2021",
      "plate": "ABC10001",
      "permitType": "Definitivo",
      "companyName": "EMPRESA DE TAXIS AREQUIPA FORMAL S.A.C.",
      "issueDate": "2024-03-15",
      "expirationDate": "2029-03-15",
      "status": "Vigente"
    },
    "permits": [
      {
        "permitNumber": "24581",
        "manufactureYear": "2021",
        "plate": "ABC10001",
        "permitType": "Definitivo",
        "companyName": "EMPRESA DE TAXIS AREQUIPA FORMAL S.A.C.",
        "issueDate": "2024-03-15",
        "expirationDate": "2029-03-15",
        "status": "Vigente"
      }
    ],
    "plate": "ABC10001"
  },
  "signature": {
    "dateTime": "November 13, 2026 5:43 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 404

```json
{
  "code": "NotFound",
  "message": "Placa no encontrada"
}
```

#### 409

```json
{
  "code": "MissingParameter",
  "message": "missing plate\n"
}
```

### Notas

- Envie `plate` sem espaços ou hifens (6 caracteres alfanuméricos).
- Em **modo sandbox**, `ABC10001` retorna uma permissão ativa (`Vigente`) e `ABC10002` retorna uma permissão vencida (`Vencido`).
