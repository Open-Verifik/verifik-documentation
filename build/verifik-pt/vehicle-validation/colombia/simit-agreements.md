# SIMIT - Acordos de pagamento

> Serviço de acordos de pagamento SIMIT para infrações de trânsito

> Canonical docs: https://docs.verifik.co/verifik-pt/vehicle-validation/colombia/simit-agreements/
### Endpoint

```
https://api.verifik.co/v2/co/simit/acuerdos
```

O serviço de Acordos do SIMIT fornece um método eficiente para obter acordos de pagamento relacionados a infrações de trânsito no sistema SIMIT da Colômbia. Consultando o serviço com os detalhes pertinentes, é possível obter informações abrangentes sobre acordos de pagamento, incluindo dados do infrator, números de resolução e valores devidos.

### Cabeçalhos

| Nome | Valor |
| --- | --- |
| Accept | `application/json` |
| Authorization | `Bearer <token>` |

### Parâmetros

| Nome | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- |
| `documentType` | string | Sim | Tipo de documento. Parâmetros válidos: `CC`, `PA`, `CE`, `TI`, `RC`. |
| `documentNumber` | string | Sim | Número do documento a ser consultado, sem espaços ou pontos. |

### Requisição

#### Node.js

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v2/co/simit/acuerdos", {
  params: {
    documentType: "CC",
    documentNumber: "123456789"
  },
  headers: {
    Accept: "application/json",
    Authorization: `Bearer ${process.env.VERIFIK_TOKEN}`
  },
});
console.log(data);
```

#### Python

```python
import os, requests

url = "https://api.verifik.co/v2/co/simit/acuerdos"
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
params = {"documentType": "CC", "documentNumber": "123456789"}
r = requests.get(url, headers=headers, params=params)
print(r.json())
```

### Resposta

#### 200

```json
{
  "data": {
    "acuerdosPagos": [
      {
        "estadosResoluciones": "Acuerdo de pago",
        "fechaComparendo": "1900/01/01",
        "fechaResolucion": "2018/07/05",
        "noComparendo": "NO REPORTADO",
        "nombresInfractores": "PEPE SALGADO",
        "permitePago": "N",
        "resoluciones": "0003030",
        "secretarias": "Barrancabermeja",
        "total": "558864.0"
      }
    ]
  },
  "signature": {"message": "Certified by Verifik.co", "dateTime": "March 3, 2022 12:11 PM"}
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
  "message": "missing documentType. missing documentNumber"
}
```

### Observações

- Os acordos do SIMIT permitem que infratores paguem multas de trânsito em parcelas.
- O status "Acuerdo de pago" indica um acordo de pagamento ativo.
- `permitePago: "N"` significa que o pagamento não está atualmente permitido.
- Os valores são informados em pesos colombianos (COP).
- Os números de resolução são usados para rastrear acordos específicos.
