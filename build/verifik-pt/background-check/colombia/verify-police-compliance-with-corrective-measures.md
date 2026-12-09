# Verificar conformidade com medidas corretivas (Polícia — RNMC)

> Verifique medidas corretivas pendentes junto à polícia nacional (RNMC).
> Canonical docs: https://docs.verifik.co/verifik-pt/background-check/colombia/verify-police-compliance-with-corrective-measures/

## Referência da API

### Ponto de acesso

```
https://api.verifik.co/v2/co/policia/rnmc
```

O serviço RNMC da Polícia permite verificar se uma pessoa possui medidas corretivas pendentes. Informando o nome, o tipo e número do documento, e a data da consulta, é possível obter detalhes sobre quaisquer medidas corretivas pendentes.

Este serviço ajuda a garantir que as pessoas cumpram com medidas corretivas e apoia a tomada de decisão informada com base no status de conformidade.

### Cabeçalhos

| Nome          | Valor              |
| ------------- | ------------------ |
| Content-Type  | `application/json` |
| Authorization | `Bearer <token>`   |

### Parâmetros

> **INFO**
Para a lista completa de **tipos de documento** suportados e seus parâmetros obrigatórios específicos, consulte o guia [Tipos de documento](/background-check/document-types).

| Nome             | Tipo   | Obrigatório | Descrição                                                                 |
| ---------------- | ------ | ----------- | ------------------------------------------------------------------------- |
| `documentType`   | string | Sim         | Tipo de documento. Parâmetros válidos: CC, CE.                            |
| `documentNumber` | string | Sim         | Número do documento da pessoa a ser consultada, sem espaços ou pontos.    |
| `date`           | string | Sim         | Data de expedição do documento. Formato válido: DD/MM/AAAA.               |

### Requisição

#### JavaScript

```javascript
import axios from 'axios';

const options = {
  method: 'GET',
  url: 'https://api.verifik.co/v2/co/policia/rnmc',
  params: {
      documentType: 'CC',
      documentNumber: '123456789',
      date: '10/10/2020'
          },
  headers: {
    Accept: 'application/json',
    Authorization: 'Bearer <seu_token>'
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
conn.request("GET", "/v2/co/policia/rnmc?documentType=CC&documentNumber=&date=", payload, headers)
res = conn.getresponse()
data = res.read()
print(data.decode("utf-8"))
```

#### Swift

```swift
var request = URLRequest(url: URL(string: "https://api.verifik.co/v2/co/policia/rnmc?documentType=CC&documentNumber=&date=")!,timeoutInterval: Double.infinity)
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
$request->setUrl('https://api.verifik.co/v2/co/policia/rnmc?documentType=CC&documentNumber=&date=');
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

### Resposta

#### 200

```json
{
    "data": {
        "arrayName": [
            "MATEO",
            "VERIFIK"
        ],
        "correctiveMeasures": [
            {
                "attribution": "INSPECTOR DE POLICÍA",
                "address": "KR 12 26 25",
                "status": "IMPONER O RATIFICAR MEDIDA",
                "measure": "Multa General Tipo 2",
                "referredTo": "INSPECCION PERMANENTE TURNO 3"
            }
        ],
        "date": "22/07/2005",
        "documentNumber": "123456789",
        "documentType": "CC",
        "firstName": "MATEO",
        "fullName": "MATEO VERIFIK",
        "lastName": "VERIFIK",
        "records": [
            {
                "date": "16/12/2023 01:46:37 p. m.",
                "department": "CALDAS",
                "file": "17-001-6-2023-20697",
                "format": "002",
                "identification": "123456789",
                "municipality": "MANIZALES",
                "offender": "MATEO VERIFIK"
            }
        ]
    },
    "signature": {
        "dateTime": "April 18, 2024 6:33 PM",
        "message": "Certified by Verifik.co"
    },
    "id": "12NC7"
}
```

#### 404

```json
{
    "code": "NotFound",
    "message": "Record not found."
}
```

#### 409 (Parâmetros ausentes)

```json
{
"code": "MissingParameter",
"message": "missing documentType\n. missing documentNumber\n"
}
```

#### 409 (Tipo de documento inválido)

```json
{
"code": "MissingParameter",
"message": "documentType must be one of: [CC,CE]"
}
```
