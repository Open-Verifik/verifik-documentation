# Ontário — Carteira de motorista

> Verificação de habilitação de motorista em Ontário (Canadá) pelo número do documento contra registros oficiais para KYC, conformidade e prevenção a fraudes.
> Canonical docs: https://docs.verifik.co/verifik-pt/driver-validation/ontario-driver-license/

A API de verificação de habilitação da Verifik permite autenticar carteiras de motorista canadenses emitidas pela província de **Ontário** usando dados oficiais do governo. Foi projetada para automatizar seus processos de KYC (*Know Your Customer*), prevenir fraudes e garantir o cumprimento de todos os requisitos regulatórios sem esforço.

Construímos esta integração para empresas que precisam de uma forma rápida, segura e automatizada de confirmar a validade de habilitações emitidas na província de Ontário.

## O que esta API valida?

Nossa API conecta-se diretamente aos registros oficiais para validar:

-   **Número da habilitação**: verifica a autenticidade do número de habilitação emitido em Ontário.
-   **Status da habilitação**: confirma se a habilitação está atualmente válida.
-   **Número de verificação**: retorna um número de verificação associado para rastreabilidade da consulta.

Ao validar esses elementos, você pode confiar que a habilitação é autêntica e válida, reduzindo significativamente os riscos de personificação e fraude.

## Referência da API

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

### Resposta

#### 200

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

#### 409 - Parâmetros ausentes

```json
{
  "code": "MissingParameter",
  "message": "missing documentNumber\n"
}
```

---

## Casos de uso comuns

-   **Fintech e bancos**: verifique a validade da habilitação durante a abertura de contas, solicitações de empréstimo ou onboarding digital de novos clientes em Ontário.
-   **Aplicativos de mobilidade e entregas**: autentique motoristas e entregadores antes que se tornem ativos em sua plataforma na província.
-   **RH e recrutamento**: valide credenciais de condução como parte do seu fluxo de contratação para cargos que exigem direção.
-   **Seguros e automotivo**: confirme a validade da habilitação antes de emitir apólices, processar sinistros ou aprovar locações.
-   **Gestão de frota**: assegure que motoristas contratados ou prestadores de serviço possuem habilitação válida emitida em Ontário.

## Fontes oficiais e confiabilidade

Conectamo-nos diretamente às fontes oficiais provinciais de Ontário para garantir que você receba informações verificadas e atualizadas.
Cada consulta é tratada com estrita aderência a padrões de segurança e regulação.

## Principais benefícios

-   **Conformidade automatizada**: simplifique suas verificações de habilitação para prevenir fraudes sem adicionar atrito para seus usuários.
-   **Resultados instantâneos**: processe verificações em segundos, ideal para onboarding digital em tempo real.
-   **Dados confiáveis**: apoie-se em dados obtidos diretamente dos registros provinciais oficiais.
-   **Integração simples**: conecte-se facilmente via nossa API REST ou utilize nossos SDKs compatíveis.

## Conformidade e segurança

Priorizamos a segurança dos seus dados. A Verifik utiliza criptografia avançada (HTTPS / TLS 1.3) e padrões rigorosos de gerenciamento de privacidade para garantir a confidencialidade.
Nosso serviço é monitorado 24/7 quanto à disponibilidade e oferece controles de acesso baseados em funções para manter o acesso da sua equipe seguro.

## Sobre a Verifik

A Verifik é uma plataforma líder em verificação de identidade, conformidade e prevenção a fraudes em toda a América Latina e do Norte.
Nossas APIs automatizam processos de KYC, KYB, AML e validação biométrica, conectando empresas a fontes de dados oficiais na Colômbia, México, Peru, Chile, Uruguai, Argentina, Brasil, Canadá e além.
