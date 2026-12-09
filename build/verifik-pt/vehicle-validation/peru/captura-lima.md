# Peru - Ordem de captura veicular (SAT Lima)

> Consulte uma ordem de captura veicular do SAT de Lima pela placa via GET /v2/pe/vehiculo/captura-lima. Uma placa sem ordem ainda retorna HTTP 200.
> Canonical docs: https://docs.verifik.co/verifik-pt/vehicle-validation/peru/captura-lima/

### Endpoint

```
GET https://api.verifik.co/v2/pe/vehiculo/captura-lima
```

Consulte no SAT de Lima se uma **`placa`** tem ordem de captura na província de Lima. Uma placa sem ordem é uma resposta bem-sucedida: `hasCaptureOrder` é `false` e `orders` fica vazio. Quando há ordem, `message` traz o texto oficial do SAT e cada item de `orders` inclui `concept`, `amount` em soles, `period` e `documentNumber`. `status` só é preenchido quando o SAT o envia. `columns` conserva os rótulos originais da fonte quando o formulário público os traz.

### Cabeçalhos

| Nome          | Valor              |
| ------------- | ------------------ |
| Accept        | `application/json` |
| Authorization | `Bearer <token>`   |

### Parâmetros

| Nome    | Tipo   | Obrigatório | Descrição                                                                 | Exemplo  |
| ------- | ------ | -------- | --------------------------------------------------------------------------- | -------- |
| `plate` | string | Sim      | Placa do veículo, de 5 a 8 letras ou dígitos, sem espaços. `F1E120` tem ordem. `V0R660` não.  | `F1E120` |
| `force` | boolean | Não      | Opcional. Envie `true` ou `1` para ignorar o resultado armazenado e consultar o SAT novamente.  | `true` |

### Requisição

#### JavaScript

```javascript
import axios from 'axios';

const options = {
  method: 'GET',
  url: 'https://api.verifik.co/v2/pe/vehiculo/captura-lima',
  params: { plate: 'F1E120' },
  headers: {
    Accept: 'application/json',
    Authorization: 'Bearer <seu_token>',
  },
};

try {
  const { data } = await axios.request(options);
  console.log(data);
} catch (error) {
  console.error(error);
}
```

#### Python

```python
import http.client

conn = http.client.HTTPSConnection("api.verifik.co")
headers = {
    "Accept": "application/json",
    "Authorization": "Bearer <seu_token>",
}
conn.request("GET", "/v2/pe/vehiculo/captura-lima?plate=F1E120", headers=headers)
res = conn.getresponse()
print(res.read().decode("utf-8"))
```

#### Swift

```swift
var request = URLRequest(
  url: URL(string: "https://api.verifik.co/v2/pe/vehiculo/captura-lima?plate=F1E120")!,
  timeoutInterval: Double.infinity
)
request.httpMethod = "GET"
request.setValue("application/json", forHTTPHeaderField: "Accept")
request.setValue("Bearer <seu_token>", forHTTPHeaderField: "Authorization")

let task = URLSession.shared.dataTask(with: request) { data, response, error in
  guard let data = data else { return }
  print(String(data: data, encoding: .utf8)!)
}
task.resume()
```

#### PHP

```php
<?php
require_once 'HTTP/Request2.php';
$request = new HTTP_Request2();
$request->setUrl('https://api.verifik.co/v2/pe/vehiculo/captura-lima?plate=F1E120');
$request->setMethod(HTTP_Request2::METHOD_GET);
$request->setHeader('Accept', 'application/json');
$request->setHeader('Authorization', 'Bearer <seu_token>');
$response = $request->send();
echo $response->getBody();
```

### Resposta

#### Sem ordem

```json
{
  "data": {
    "hasCaptureOrder": false,
    "message": "El vehículo de placa V0R660 no tiene orden de captura en la provincia de Lima.",
    "orders": [],
    "plate": "V0R660",
    "reportDate": "17/11/2026"
  },
  "signature": {
    "message": "Certified by Verifik.co"
  }
}
```

#### Com ordem

```json
{
  "data": {
    "hasCaptureOrder": true,
    "message": "El vehículo de placa F1E120 TIENE ORDEN DE CAPTURA por los siguientes conceptos:",
    "orders": [
      {
        "concept": "Imp. Vehicular",
        "amount": "S/ 505.86",
        "status": "",
        "period": "2016",
        "documentNumber": "11614986590",
        "date": "",
        "plate": "F1E120"
      }
    ],
    "plate": "F1E120",
    "reportDate": "17/11/2026"
  },
  "signature": {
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
  "code": "Endpoint_out_of_service",
  "message": "Endpoint_out_of_service"
}
```

### Notas

- A consulta cobre apenas a província de Lima.
- Envie `plate` sem espaços nem hífens (de 5 a 8 caracteres alfanuméricos).
- Uma placa sem ordem de captura ainda retorna **HTTP 200**. O **404** é apenas para uma placa que não tenha de 5 a 8 letras ou dígitos.
- `amount` é formatado em soles (`S/ 505.86`). `status` fica vazio quando o SAT não envia um estado.
- `F1E120` tem ordem de captura. `V0R660` não.
- Quando o SAT não pode ser consultado, a API retorna **409** com `Endpoint_out_of_service`.
- No **modo sandbox**, `ABC10001` tem ordem de captura e `ABC10002` não.
