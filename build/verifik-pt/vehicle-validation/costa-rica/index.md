# 🇨🇷 Costa Rica — Informações de veículo

> Consulta de veículo costarriquense por placa via GET /v2/cr/vehicle com placa obrigatória; retorna proprietário, especificações, infrações e histórico de proprietários quando disponível.
> Canonical docs: https://docs.verifik.co/verifik-pt/vehicle-validation/costa-rica/

Este serviço retorna informações detalhadas sobre um veículo registrado na Costa Rica usando sua **placa**. Os dados típicos incluem o proprietário atual, especificações do veículo (cilindrada, valor fiscal, pesos, capacidade, potência, tração), histórico de **infrações** e **proprietários anteriores** quando disponibilizados pela fonte.

Use-o para verificações de frota, seguros e fluxos de conformidade.

## Referência da API

### Endpoint

```
https://api.verifik.co/v2/cr/vehicle
```

Envie uma requisição GET com o parâmetro de query **`plate`** (sem espaços ou pontuação). Uma resposta bem-sucedida inclui dados estruturados do veículo, campos do proprietário e arrays de histórico quando disponíveis.

### Cabeçalhos

| Nome          | Valor              |
| ------------- | ------------------ |
| Accept        | `application/json` |
| Authorization | `Bearer <token>`   |

### Parâmetros

| Nome | Tipo | Obrigatório | Descrição | Exemplo |
| ---- | ---- | ----------- | --------- | ------- |
| `plate` | string | **Sim** | Placa a ser consultada, sem espaços ou pontos. | `AA123BA` |

### Requisição

#### Node.js

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v2/cr/vehicle", {
  params: { plate: "AA123BA" },
  headers: { Accept: "application/json", Authorization: `Bearer ${process.env.VERIFIK_TOKEN}` },
});
console.log(data);
```

#### Python

```python
import http.client

conn = http.client.HTTPSConnection("api.verifik.co")
payload = ''
headers = {}
conn.request("GET", "/v2/cr/vehicle?plate=AA123BA", payload, headers)
res = conn.getresponse()
data = res.read()
print(data.decode("utf-8"))
```

#### PHP

```php
<?php
require_once 'HTTP/Request2.php';
$request = new HTTP_Request2();
$request->setUrl('https://api.verifik.co/v2/cr/vehicle?plate=AA123BA');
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
var request = URLRequest(url: URL(string: "https://api.verifik.co/v2/cr/vehicle?plate=AA123BA")!,timeoutInterval: Double.infinity)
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
    "currentOwner": "MARIA ELENA LOPEZ GARCIA",
    "dataVehicle": {
      "engineDisplacement": "1600",
      "estateValue": "$15000000",
      "grossWeight": "1850 kg",
      "netWeight": "1420 kg",
      "noVin": "JTD00000001",
      "occupants": "5",
      "power": "120 HP",
      "traction": "4x2"
    },
    "infractions": [],
    "ownerHistory": [
      {
        "date": "15/01/2020",
        "fullName": "MARIA ELENA LOPEZ GARCIA"
      },
      {
        "date": "10/06/2015",
        "fullName": "JOSE ANTONIO PEREZ RODRIGUEZ"
      }
    ],
    "plate": "AA123BA",
    "vehicle": "TOYOTA COROLLA XLI"
  },
  "signature": {
    "dateTime": "July 27, 2026 3:00 PM",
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

## Recursos

- **Recuperação de informações do veículo**: obtém dados completos do veículo a partir do registro veicular costarriquense.
- **Validação de placa**: verifica placas de veículos registrados na Costa Rica.
- **Informações do proprietário atual**: recupera detalhes do proprietário atual do veículo.
- **Especificações do veículo**: obtém cilindrada, valor fiscal, peso, capacidade, potência e tração.
- **Histórico de infrações**: acessa o histórico completo de infrações de trânsito.
- **Histórico de proprietários**: visualiza a lista cronológica de todos os proprietários anteriores do veículo.
- **Autoridade judicial**: obtém informações sobre as autoridades judiciais que tratam das infrações.
- **Informações da autuação**: acessa números de autuação e de sumários para infrações.
- **Múltiplas linguagens de programação**: suporte para JavaScript, Python, PHP e Swift.
- **Dados em tempo real**: acesso a informações atualizadas do veículo.
- **Tratamento de erros abrangente**: respostas de erro detalhadas para diversos cenários.
- **Integração com o registro costarriquense**: acesso direto ao banco oficial de veículos da Costa Rica.
