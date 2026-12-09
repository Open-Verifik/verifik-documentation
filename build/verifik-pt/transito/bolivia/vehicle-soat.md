# Bolívia - SOAT de Veículo

> Consulte o seguro obrigatório de acidentes de trânsito (SOAT) na Bolívia por placa. Devolve validade da cobertura, classificação do veículo, departamento e status calculado.
> Canonical docs: https://docs.verifik.co/verifik-pt/transito/bolivia/vehicle-soat/

### Endpoint

**GET** `https://api.verifik.co/v2/bo/vehicle-soat`

Consulte o seguro obrigatório de acidentes de trânsito (SOAT) na Bolívia por placa. Devolve validade da cobertura, classificação do veículo, departamento e status calculado.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer \<token\>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `plate` | `String` | Yes | — | Placa de matrícula sem espaços (5–8 caracteres). |
| `force` | `String` | No | — | Defina como true para ignorar o cache e buscar dados atualizados. |

### Sample Responses

#### 200

```json
{
  "data": {
    "plate": "1852PHD",
    "managementYear": "2026",
    "validFrom": "01/01/2026",
    "validTo": "31/12/2026",
    "vehicleType": "VAGONETA",
    "useType": "PARTICULAR",
    "department": "LA PAZ",
    "status": "VIGENTE"
  },
  "signature": {
    "dateTime": "July 2, 2026 3:00 PM",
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

Verifik consulta o registro oficial de **SOAT** (*Seguro Obligatorio de Accidentes de Tránsito*) na Bolívia por **placa de matrícula**. Use este endpoint para **conformidade de frota**, **verificação de seguros** e **controles de trânsito**.

Devolve detalhes de cobertura SOAT quando a fonte os fornece:

- **`plate`** — placa de matrícula (**5–8** caracteres), normalizada em maiúsculas
- **`managementYear`** — ano de gestão ou cobertura SOAT
- **`validFrom`** / **`validTo`** — datas de validade da cobertura (DD/MM/AAAA)
- **`vehicleType`** — categoria do veículo (p. ex. AUTOMOVIL, VAGONETA, MOTOCICLETA)
- **`useType`** — classificação de uso (PARTICULAR, COMERCIAL)
- **`department`** — departamento associado à apólice
- **`status`** — status calculado: VIGENTE, VENCIDO ou PENDIENTE
- Resposta **assinada** pela Verifik

### Solicitação

#### JavaScript

```javascript
const { data } = await axios.get("https://api.verifik.co/v2/bo/vehicle-soat", {
  params: { plate: "1852PHD" },
  headers: {
    Accept: "application/json",
    Authorization: `Bearer ${process.env.VERIFIK_TOKEN}`,
  },
});
console.log(data);
```

#### Python

```python
url = "https://api.verifik.co/v2/bo/vehicle-soat"
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
params = {"plate": "1852PHD"}
r = requests.get(url, headers=headers, params=params)
print(r.json())
```

### Notas

- **`plate`** é obrigatória; o middleware a normaliza em maiúsculas.
- **`status`** é calculado a partir de **`validFrom`** e **`validTo`** em relação à data atual.
- Use **`force=true`** quando precisar ignorar registros em cache no MongoDB.
- Trate as respostas como **dados sensíveis do veículo**; cumpra a legislação de privacidade aplicável.

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/bo/vehicle-soat
```

- Query params: `plate`, `force`
