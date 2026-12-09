# 🇧🇴 Bolívia — Informações do veículo

> Serviço de validação de veículos bolivianos para recuperar informações de um veículo pela placa.
> Canonical docs: https://docs.verifik.co/verifik-pt/vehicle-validation/bolivia/

O serviço de informações de veículos na Bolívia permite recuperar detalhes precisos sobre um veículo registrado no país. Ao informar a placa, o serviço retorna informações como número da apólice, marca, classe (ex.: motocicleta de trabalho), local de registro, tipo de serviço (ex.: particular) e modelo.

### Ponto de acesso

```
GET https://api.verifik.co/v2/bo/vehicle
```

Consulte um veículo pela placa (**`plate`**). Retorna detalhes de registro e do veículo para **verificação** e **conformidade**.

### Cabeçalhos

| Nome | Valor |
| --- | --- |
| Content-Type | `application/json` |
| Authorization | `Bearer <token>` |

### Parâmetros

| Nome | Tipo | Obrigatório | Descrição | Exemplo |
| --- | --- | --- | --- | --- |
| `plate` | string | **Sim** | Placa do veículo a consultar. | `ABC1234` |

### Requisição

#### JavaScript

```javascript
import axios from 'axios';

const options = {
  method: 'GET',
  url: 'https://api.verifik.co/v2/bo/vehicle',
  params: {
    plate: 'ABC1234'
  },
  headers: {
    'Accept': 'application/json',
    'Authorization': 'Bearer <tu_token>'
  }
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
payload = ''
headers = {}
conn.request("GET", "/v2/bo/vehicle?plate=ABC1234", payload, headers)
res = conn.getresponse()
data = res.read()
print(data.decode("utf-8"))
```

#### PHP

```php
<?php
require_once 'HTTP/Request2.php';
$request = new HTTP_Request2();
$request->setUrl('https://api.verifik.co/v2/bo/vehicle?plate=ABC1234');
$request->setMethod(HTTP_Request2::METHOD_GET);
$request->setConfig(array(
  'follow_redirects' => TRUE
));
try {
  $response = $request->send();
  if ($response->getStatus() == 200) {
    echo $response->getBody();
  }
  else {
    echo 'Unexpected HTTP status: ' . $response->getStatus() . ' ' .
    $response->getReasonPhrase();
  }
}
catch(HTTP_Request2_Exception $e) {
  echo 'Error: ' . $e->getMessage();
}
?>
```

#### Swift

```swift
var request = URLRequest(url: URL(string: "https://api.verifik.co/v2/bo/vehicle?plate=ABC1234")!,timeoutInterval: Double.infinity)
request.httpMethod = "GET"

let task = URLSession.shared.dataTask(with: request) { data, response, error in
  guard let data = data else {
    print(String(describing: error))
    return
  }
  print(String(data: data, encoding: .utf8)!)
}

task.resume()
```

### Resposta

#### 200

```json
{
  "data": {
    "Policy": "180680443",
    "brand": "BAJAJ",
    "clase": "MOTOCICLETA - TRABAJO",
    "declaratory": "GRAL. SAAVEDRA",
    "plate": "1234ZYL",
    "service": "PARTICULAR",
    "type": "BOXER 150"
  },
  "signature": {
    "dateTime": "July 26, 2024 4:55 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "ZX35K"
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

## Recursos

- **Recuperação de informações do veículo**: obtenha detalhes completos do registro boliviano
- **Validação de placa**: verifique placas registradas na Bolívia
- **Informações de seguro**: recupere números de apólice
- **Classificação do veículo**: classe detalhada (ex.: motocicleta de trabalho)
- **Local de registro**: acesse o local de matrícula
- **Tipo de serviço**: particular, comercial ou outro
- **Marca e modelo**: fabricante e modelo do veículo
- **Múltiplas linguagens**: JavaScript, Python, PHP e Swift
- **Dados em tempo real**: informações atuais e atualizadas
- **Tratamento de erros completo**: respostas de erro detalhadas
