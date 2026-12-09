# Verificação de habilitação no Canadá

> Valide habilitações de motorista canadenses com a API KYC da Verifik. Conecte-se a fontes oficiais e verifique dados de habilitação em segundos.
> Canonical docs: https://docs.verifik.co/verifik-pt/identity/canada/

A API de verificação de habilitação da Verifik permite autenticar habilitações canadenses usando dados oficiais do governo. Foi projetada para automatizar seus processos de KYC (*Know Your Customer*), prevenir fraudes e garantir o cumprimento de todos os requisitos regulatórios sem esforço.

Construímos esta integração para empresas que precisam de uma forma rápida, segura e automatizada de confirmar a validade de habilitações emitidas em Ontário.

## O que esta API valida?

Nossa API conecta-se diretamente aos registros oficiais para validar:

-   **Número da habilitação**: verifica a autenticidade dos números de habilitação.
-   **Status da habilitação**: confirma se a habilitação está atualmente válida.

Ao validar esses elementos, você pode confiar que a habilitação é autêntica e válida, reduzindo significativamente os riscos de fraude.

Os serviços canadenses de validação de identidade incluem verificação de habilitações para Ontário. Este serviço permite verificar a autenticidade e validade das habilitações emitidas em Ontário.

## Províncias suportadas

| Província | Endpoint | Descrição |
|-----------|----------|-----------|
| **Ontário** | `/v2/ca/ontario/driver-license` | Verifica habilitações de Ontário com número do documento |

## Habilitação - Ontário

### Endpoint

```
GET https://api.verifik.co/v2/ca/ontario/driver-license
```

O serviço de habilitação de Ontário permite obter rapidamente informações essenciais sobre uma habilitação emitida na província de Ontário, Canadá. Fornecendo o número do documento, é possível acessar detalhes como o status da licença e o número de verificação associado.

Use este serviço para validar e verificar a autenticidade de habilitações de Ontário de forma eficiente. Seja para confirmar a validade de uma habilitação para fins de identificação ou regulatórios, este serviço fornece informações precisas e atualizadas da licença.

### Cabeçalhos

| Nome          | Valor              |
| ------------- | ------------------ |
| Content-Type  | `application/json` |
| Authorization | `Bearer <token>`   |

### Parâmetros

| Nome | Tipo | Obrigatório | Descrição | Exemplo |
| ---- | ---- | ----------- | --------- | ------- |
| `documentNumber` | string | **Sim** | Habilitação a ser consultada; todos os dados devem ser informados exatamente como aparecem neste documento. | `S123456789123456` |

### Requisição

#### JavaScript

```javascript
import axios from 'axios';

const options = {
  method: 'GET',
  url: 'https://api.verifik.co/v2/ca/ontario/driver-license',
  params: {
    documentNumber: 'S123456789123456'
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
import requests

url = "https://api.verifik.co/v2/ca/ontario/driver-license?documentNumber=S123456789123456"

payload = {}
headers = {}

response = requests.request("GET", url, headers=headers, data=payload)

print(response.text)
```

#### PHP

```php
<?php
require_once 'HTTP/Request2.php';
$request = new HTTP_Request2();
$request->setUrl('https://api.verifik.co/v2/ca/ontario/driver-license?documentNumber=S123456789123456');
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
var request = URLRequest(url: URL(string: "https://api.verifik.co/v2/ca/ontario/driver-license?documentNumber=S123456789123456")!,timeoutInterval: Double.infinity)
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

## Exemplos de resposta

#### 200 - Ontário

```json
{
  "data": {
    "documentNumber": "S123456789123456",
    "licenceStatus": "Valid",
    "verificationNumber": "123V5"
  },
  "signature": {
    "dateTime": "March 12, 2024 3:47 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "8X9FD"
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

## Casos de uso comuns

-   **Fintech e bancos**: verifique habilitações instantaneamente durante a abertura de contas ou solicitações de empréstimo.
-   **Mobilidade e entregas**: autentique motoristas antes de tornarem-se ativos em sua plataforma.
-   **RH e recrutamento**: valide credenciais de motoristas como parte do seu fluxo de contratação.
-   **Seguros e automotivo**: confirme a validade de habilitações antes de emitir apólices ou processar sinistros.

## Fontes oficiais e confiabilidade

Conectamo-nos diretamente ao sistema oficial de licenciamento de Ontário para garantir que você receba informações verificadas e atualizadas.
Cada consulta é tratada com estrita aderência a padrões de segurança e regulação.

## Principais benefícios

-   **Conformidade automatizada**: simplifique suas verificações para prevenir fraudes sem adicionar atrito para seus usuários.
-   **Resultados instantâneos**: processe verificações em segundos, ideal para onboarding digital em tempo real.
-   **Dados confiáveis**: apoie-se em dados obtidos diretamente dos registros provinciais oficiais.
-   **Integração simples**: conecte-se facilmente via nossa API REST ou utilize nossos SDKs compatíveis.

## Conformidade e segurança

Priorizamos a segurança dos seus dados. A Verifik utiliza criptografia avançada (HTTPS / TLS 1.3) e padrões rigorosos de gerenciamento de privacidade para garantir a confidencialidade.
Nosso serviço é monitorado 24/7 quanto à disponibilidade e oferece controles de acesso baseados em funções para manter o acesso da sua equipe seguro.

## Sobre a Verifik

A Verifik é uma plataforma líder em verificação de identidade, conformidade e prevenção a fraudes em toda a América Latina e do Norte.
Nossas APIs automatizam processos de KYC, KYB, AML e validação biométrica, conectando empresas a fontes de dados oficiais na Colômbia, México, Peru, Chile, Uruguai, Argentina, Brasil, Canadá e além.
