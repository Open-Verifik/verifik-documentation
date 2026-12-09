# Verificação de identidade na Argentina

> Valide a identidade de pessoas na Argentina com a API KYC da Verifik. Conecte-se a fontes oficiais e verifique dados pessoais em segundos.
> Canonical docs: https://docs.verifik.co/verifik-pt/identity/argentina/

A API de verificação de identidade da Verifik permite autenticar cidadãos argentinos usando dados governamentais oficiais. Foi projetada para automatizar seus processos de KYC (*Know Your Customer*), prevenir fraudes e garantir o cumprimento de todos os requisitos regulatórios.

Construímos esta integração para empresas que precisam confirmar de forma rápida, segura e automatizada a verdadeira identidade de usuários, funcionários ou clientes.

## O que esta API valida?

Nossa API conecta-se diretamente aos registros oficiais para validar:

-   **Nome completo e número DNI**: suporta o *Documento Nacional de Identidad* (DNI).
-   **Correspondência de identidade**: confirma que o nome informado corresponde ao número DNI.

Ao validar esses elementos, você pode confiar que a pessoa é real e possui um documento válido, reduzindo significativamente os riscos de personificação e fraude.

## Referência da API

### Ponto de acesso

```
GET https://api.verifik.co/v2/ar/cedula
```

Verifique uma identidade argentina usando **`documentType`** `DNIAR` e **`documentNumber`**. Retorna campos de identidade para **KYC** e **conformidade**.

### Cabeçalhos

| Nome          | Valor              |
| ------------- | ------------------ |
| Content-Type  | `application/json` |
| Authorization | `Bearer <token>`   |

### Parâmetros

| Nome             | Tipo   | Obrigatório | Descrição                                  |
| ---------------- | ------ | ---- | ------------------------------------------ |
| `documentType`   | string | Sim | Tipo de documento. Valor permitido: `DNIAR`. |
| `documentNumber` | string | Sim | Número do documento sem espaços.           |

### Requisição

#### JavaScript

```javascript
import axios from 'axios';

const options = {
  method: 'GET',
  url: 'https://api.verifik.co/v2/ar/cedula',
  params: {documentType: 'DNIAR', documentNumber: '123456789'},
  headers: {
    Accept: 'application/json',
    Authorization: 'jwt <tu_token>'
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

headers = {
    'Accept': "application/json",
    'Authorization': "JWT token"
}

conn.request("GET", "/v2/ar/cedula?documentType=DNIAR&documentNumber=123456789", headers=headers)

res = conn.getresponse()
data = res.read()

print(data.decode("utf-8"))
```

#### PHP

```php
<?php

$client = new \GuzzleHttp\Client();

$response = $client->request('GET', 'https://api.verifik.co/v2/ar/cedula?documentType=DNIAR&documentNumber=123456789', [
  'headers' => [
    'Accept' => 'application/json',
    'Authorization' => 'JWT token',
  ],
]);

echo $response->getBody();
```

#### Swift

```swift
import Foundation

let headers = [
  "Accept": "application/json",
  "Authorization": "JWT token"
]

let request = NSMutableURLRequest(url: NSURL(string: "https://api.verifik.co/v2/ar/cedula?documentType=DNIAR&documentNumber=123456789")! as URL,
                                        cachePolicy: .useProtocolCachePolicy,
                                    timeoutInterval: 10.0)
request.httpMethod = "GET"
request.allHTTPHeaderFields = headers

let session = URLSession.shared
let dataTask = session.dataTask(with: request as URLRequest, completionHandler: { (data, response, error) -> Void in
  if (error != nil) {
    print(error as Any)
  } else {
    let httpResponse = response as? HTTPURLResponse
    print(httpResponse)
  }
})

dataTask.resume()
```

### Resposta

#### 200

```json
{
  "data": {
    "documentType": "CCAR",
    "documentNumber": "123456789",
    "fullName": "MATEO VERIFIK",
    "firstName": "MATEO",
    "lastName": "VERIFIK",
    "arrayName": [
      "MATEO",
      "VERIFIK"
    ]
  },
  "signature": {
    "dateTime": "April 11, 2023 12:25 PM",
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
    "message": "missing documentType\n. missing documentNumber\n"
}
```

#### 409 (Invalid Type)

```json
{
    "code": "MissingParameter",
    "message": "documentType must be one of: [DNIAR]"
}
```

---

## Casos de uso comuns

-   **Fintech e bancos**: verifique identidades instantaneamente na abertura de contas ou solicitações de empréstimo.
-   **E-commerce e entregas**: autentique usuários e entregadores antes de ativá-los.
-   **RH e recrutamento**: valide documentos de candidatos no fluxo de contratação.
-   **Seguros e saúde**: confirme identidades antes de emitir apólices ou benefícios.

## Fontes oficiais e confiabilidade

Conectamo-nos diretamente às fontes governamentais oficiais da Argentina para garantir informações verificadas e atualizadas.
Cada consulta é tratada com rigorosos padrões de segurança e conformidade regulatória.

## Principais benefícios

-   **Conformidade automatizada**: simplifique verificações KYC para prevenir fraudes sem adicionar atrito.
-   **Resultados instantâneos**: processe verificações em segundos, ideal para onboarding digital em tempo real.
-   **Dados confiáveis**: use dados obtidos diretamente de registros oficiais.
-   **Integração fácil**: conecte-se via nossa API REST ou SDKs compatíveis.

## Conformidade e segurança

Priorizamos a segurança dos seus dados. A Verifik usa criptografia avançada (HTTPS/TLS 1.3) e padrões rigorosos de privacidade.
Nosso serviço é monitorado 24/7 e oferece controles de acesso baseados em funções.

## Sobre a Verifik

A Verifik é uma plataforma líder em verificação de identidade, conformidade e prevenção a fraudes na América Latina.
Nossas APIs automatizam processos de KYC, KYB, AML e validação biométrica, conectando empresas a fontes oficiais na Colômbia, México, Peru, Chile, Uruguai, Argentina e além.
