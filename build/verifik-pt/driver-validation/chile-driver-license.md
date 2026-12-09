# 🇨🇱 Chile — Carteira de motorista

> Consulte uma carteira de motorista chilena pelo número da licença — classe, restrições, datas de controle, RUT e endereço a partir de registros oficiais de veículos para conformidade de frota e força de trabalho.
> Canonical docs: https://docs.verifik.co/verifik-pt/driver-validation/chile-driver-license/

Este serviço permite obter informações detalhadas sobre uma carteira de motorista chilena utilizando o número da licença como parâmetro de consulta. É possível obter informações como o RUT (número único de identificação tributária), endereço, classe da licença, datas de controle e mais. Fornece dados essenciais relacionados à carteira de motorista em formato estruturado.

### Endpoint

```
GET https://api.verifik.co/v2/cl/driver-license
```

Consulte uma carteira de motorista chilena pelo seu **número da licença** (parâmetro `documentNumber`): os campos retornados normalmente incluem **RUT**, **classe da licença**, **restrições**, **datas de controle**, **município** e **endereço**, sujeitos à disponibilidade no registro — útil para verificações de **frota**, **força de trabalho** e **KYC** quando credenciais de condução são relevantes.

### Cabeçalhos

| Nome          | Valor              |
| ------------- | ------------------ |
| Accept        | `application/json` |
| Authorization | `Bearer <token>`   |

### Parâmetros

| Nome | Tipo | Obrigatório | Descrição | Exemplo |
| ---- | ---- | ----------- | --------- | ------- |
| `documentNumber` | string | **Sim** | Licença a ser consultada, sem espaços ou pontos. | `12345678` |

### Requisição

#### JavaScript

```javascript
import axios from 'axios';

const options = {
  method: 'GET',
  url: 'https://api.verifik.co/v2/cl/driver-license',
  params: {
    documentNumber: '12345678'
  },
  headers: {
    'Accept': 'application/json',
    'Authorization': 'Bearer <seu_token>'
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
headers = {
    "Accept": "application/json",
    "Authorization": "Bearer <seu_token>",
}
conn.request("GET", "/v2/cl/driver-license?documentNumber=12345678", payload, headers)
res = conn.getresponse()
data = res.read()
print(data.decode("utf-8"))
```

#### PHP

```php
<?php
require_once 'HTTP/Request2.php';
$request = new HTTP_Request2();
$request->setUrl('https://api.verifik.co/v2/cl/driver-license?documentNumber=12345678');
$request->setMethod(HTTP_Request2::METHOD_GET);
$request->setHeader('Accept', 'application/json');
$request->setHeader('Authorization', 'Bearer <seu_token>');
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
var request = URLRequest(url: URL(string: "https://api.verifik.co/v2/cl/driver-license?documentNumber=12345678")!,timeoutInterval: Double.infinity)
request.httpMethod = "GET"
request.setValue("application/json", forHTTPHeaderField: "Accept")
request.setValue("Bearer <seu_token>", forHTTPHeaderField: "Authorization")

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
    "RUT": "12.345.678-9",
    "address": "PEDRO LEON UGALDE 1825",
    "class": "B",
    "controlDate": "23/08/2009",
    "documentNumber": "012345678",
    "lastControlDate": "15/07/2003",
    "lastName": "VERIFIK",
    "license": "CA-12345678",
    "municipality": "SANTIAGO",
    "names": "MATEO",
    "procedure": "DUPLICADO",
    "restrictions": ".USAR LENTES O DE CONTACTO. "
  },
  "signature": {
    "dateTime": "November 2, 2023 3:12 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "1tm6q"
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
  "message": "missing documentNumber\n"
}
```

## Recursos

- **Validação de RUT**: verifica o número de identificação tributária chileno.
- **Informações de classe da licença**: obtém detalhes da classe da licença (A, B, C etc.).
- **Datas de controle**: acessa as datas de controle e o último controle da licença.
- **Informações do motorista**: recupera nomes, endereços e município do motorista.
- **Restrições da licença**: obtém informações sobre restrições de condução.
- **Informações do procedimento**: acessa detalhes do procedimento da licença (duplicata, renovação etc.).
- **Múltiplas linguagens de programação**: suporte para JavaScript, Python, PHP e Swift.
- **Dados em tempo real**: acesso a informações atualizadas da carteira de motorista.
- **Tratamento de erros abrangente**: respostas de erro detalhadas para diversos cenários.
- **Respostas estruturadas**: respostas JSON bem formatadas com verificação de assinatura.
- **Integração com o registro chileno**: acesso direto ao banco oficial de carteiras de motorista do Chile.
