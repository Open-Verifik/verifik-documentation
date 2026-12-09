# Peru — Seguro veicular (SOAT)

> Este serviço fornece informações sobre o status do seguro de um veículo no Peru. Retorna detalhes como nome da seguradora, datas de início e fim da apólice, número da placa, número da apólice, tipo de uso, classe do veículo e status da apólice.
> Canonical docs: https://docs.verifik.co/verifik-pt/vehicle-validation/peru/vehicle-insurance/

### Endpoint

```
https://api.verifik.co/v2/pe/vehiculo/soat
```

Este serviço fornece informações sobre o status do seguro de um veículo no Peru. Retorna detalhes como nome da seguradora, datas de início e fim da apólice, número da placa, número da apólice, tipo de uso, classe do veículo e status da apólice.

## Cabeçalhos

| Nome          | Valor              |
| ------------- | ------------------ |
| Content-Type  | `application/json` |
| Authorization | `Bearer <token>`   |

## Parâmetros

| Nome           | Tipo    | Obrigatório | Descrição                                    |
| -------------- | ------- | ----------- | -------------------------------------------- |
| `plate`        | string  | Sim         | Número da placa a ser consultada, sem espaços ou pontos. |

## Requisição

#### JavaScript

```javascript
import axios from 'axios';

const options = {
  method: 'GET',
  url: 'https://api.verifik.co/v2/pe/vehiculo/soat',
  params: {plate: 'ABC123'},
    headers: {
    Accept: 'application/json',
    Authorization: 'jwt <seu_token>'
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
conn.request("GET", "/v2/pe/vehiculo/soat?plate=", payload, headers)
res = conn.getresponse()
data = res.read()
print(data.decode("utf-8"))
```

#### Swift

```swift
var request = URLRequest(url: URL(string: "https://api.verifik.co/v2/pe/vehiculo/soat?plate=")!,timeoutInterval: Double.infinity)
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

#### PHP

```php
<?php
require_once 'HTTP/Request2.php';
$request = new HTTP_Request2();
$request->setUrl('https://api.verifik.co/v2/pe/vehiculo/soat?plate=');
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
```

## Resposta

#### 200

```json
{
  "data": {
    "plate": "ABC123",
    "soat": {
      "ConsultarSoatResult": {
        "NombreCompania": "Interseguro",
        "FechaInicio": "27/04/2022",
        "FechaFin": "27/04/2023",
        "Placa": "ABC123",
        "NúmeroPoliza": "000000000000000000001",
        "NombreUsovehiculo": "PARTICULAR",
        "NombreClasevehiculo": "AUTOMOVIL",
        "Estado": "VIGENTE",
        "CodigoUnicoPoliza": "0000000000000000000000008",
        "CodigoSBSAseguradora": "001",
        "FechaControlPolicial": "26/04/2022"
      }
    }
  },
  "signature": {
    "dateTime": "July 19, 2022 3:08 PM",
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

## Casos de uso

- **Verificação do SOAT**: validar o status atual do seguro obrigatório contra acidentes de trânsito.
- **Serviços de seguros**: verificar apólices ativas e datas de expiração.
- **Controle de trânsito**: validar a conformidade com o seguro obrigatório.
- **Empresas de transporte**: verificar o seguro dos veículos da frota.
- **Verificação de conformidade**: confirmar a validade da apólice.

## Recursos

- ✅ Consulta pelo número da placa.
- ✅ Informações completas da apólice SOAT.
- ✅ Nome da seguradora.
- ✅ Datas de início e fim da apólice.
- ✅ Status da apólice (VIGENTE/INATIVA).
- ✅ Código único da apólice.
- ✅ Código SBS da seguradora.
- ✅ Data de controle policial.
- ✅ Resposta certificada pela Verifik.co.
