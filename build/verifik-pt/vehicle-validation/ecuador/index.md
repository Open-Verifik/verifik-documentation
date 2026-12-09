# 🇪🇨 Equador — Multas de veículo

> Serviço de validação de veículos equatorianos para recuperar multas e informações de registro pela placa.
> Canonical docs: https://docs.verifik.co/verifik-pt/vehicle-validation/ecuador/

O serviço de multas por placa no Equador permite recuperar informações sobre multas associadas a um veículo. Você acessa detalhes de registro (placa, classe, modelo), status atual, tipo de serviço, data de expiração do registro e multas pendentes vinculadas à placa.

Este serviço é útil para manter-se informado sobre multas e garantir conformidade com as leis de trânsito equatorianas.

### Ponto de acesso

```
GET https://api.verifik.co/v2/ec/vehiculo/placa/multas
```

Consulte um veículo equatoriano pela **`plate`**. Retorna detalhes de registro e **multas pendentes** para **conformidade**, **frota** e verificações de **risco**.

### Cabeçalhos

| Nome | Valor |
| --- | --- |
| Content-Type | `application/json` |
| Authorization | `Bearer <token>` |

### Parâmetros

| Nome | Tipo | Obrigatório | Descrição | Exemplo |
| --- | --- | --- | --- | --- |
| `plate` | string | **Sim** | Placa a consultar, sem espaços ou pontos. | `ABC1234` |

### Requisição

#### JavaScript

```javascript
import axios from 'axios';

const options = {
  method: 'GET',
  url: 'https://api.verifik.co/v2/ec/vehiculo/placa/multas',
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
conn.request("GET", "/v2/ec/vehiculo/placa/multas?plate=ABC1234", payload, headers)
res = conn.getresponse()
data = res.read()
print(data.decode("utf-8"))
```

#### PHP

```php
<?php
require_once 'HTTP/Request2.php';
$request = new HTTP_Request2();
$request->setUrl('https://api.verifik.co/v2/ec/vehiculo/placa/multas?plate=ABC1234');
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
var request = URLRequest(url: URL(string: "https://api.verifik.co/v2/ec/vehiculo/placa/multas?plate=ABC1234")!,timeoutInterval: Double.infinity)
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
    "camvCpn": "T00950479",
    "class": "AUTOMOVIL",
    "cylinderCapacity": "1600",
    "information": null,
    "lastCheckUpDate": "2023/08/31",
    "lastPaymentYear": "2023",
    "lastRegistrationDate": "2019/03/21",
    "manufactureCountry": "MEXICO",
    "model": "SENTRA 1.6 M/T",
    "plate": "ABC1234",
    "purchaseDate": "2010/06/09",
    "reasonMessage": null,
    "registrationCanton": "IBARRA",
    "registrationExpirationDate": "2024/03/19",
    "remission": null,
    "service": "PARTICULAR",
    "status": "ASIGNADO",
    "total": "76.72",
    "usageType": "NO APLICA",
    "year": "2010",
    "multas": [
      {
        "id": "1",
        "infraccion": "92507343",
        "entidad": "MNO-MANCOMUNIDAD DEL NORTE",
        "citacion": "N-ACT0349-00184",
        "placa": "ABC1234",
        "documento": "VEH - 1801442417",
        "fechaDeEmision": "2024-03-11 09:43:26.0",
        "fechaNotificacion": "2024-03-11 09:43:26.0",
        "fechaLimiteDePago": "21-03-2024 09:43:26",
        "puntos": "0",
        "pag": "N",
        "anu": "N",
        "imp": "N",
        "sancion": "46",
        "multa": "0",
        "remision": "0",
        "totalAPagar": "23",
        "articuloliteral": "Art. 391 - Lit. 05.  COND. ESTACIONE EN SITIOS PROHIBIDOS POR LA LEY Y REGLAM",
        "tamanoImagen": "0",
        "bloqueo": "N"
      }
    ]
  },
  "signature": {
    "dateTime": "March 12, 2024 7:50 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "OB2YV"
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

- **Informações de multas**: recupere multas associadas a placas equatorianas
- **Detalhes de registro**: placa, classe e modelo
- **Status do veículo**: status atual, tipo de serviço e data de expiração
- **Multas pendentes**: todas as multas vinculadas à placa
- **Detalhes das infrações**: números, entidades, citações, datas, valores e artigos legais
- **Especificações do veículo**: cilindrada, país de fabricação, modelo e ano
- **Histórico de pagamento**: último ano de pagamento e datas de vistoria
- **Monitoramento de conformidade**: mantenha-se informado e cumpra as leis de trânsito
- **Múltiplas linguagens**: JavaScript, Python, PHP e Swift
- **Dados em tempo real**: informações atualizadas
- **Integração com registro equatoriano**: acesso direto à base oficial de multas
