# Verificação de empresas no Equador

> Valide empresas equatorianas com a API KYB da Verifik. Conecte-se a fontes oficiais e verifique dados empresariais em segundos.
> Canonical docs: https://docs.verifik.co/verifik-pt/business-validation/ecuador/

A API de verificação de empresas da Verifik permite autenticar empresas equatorianas usando dados oficiais do governo. Foi projetada para automatizar seus processos de KYB (*Know Your Business*), prevenir fraudes e garantir o cumprimento dos requisitos regulatórios.

Construímos esta integração para empresas que precisam de uma forma rápida, segura e automatizada de confirmar a legitimidade de companhias, parceiros ou fornecedores.

## O que esta API valida?

Nossa API conecta-se diretamente aos registros oficiais para validar:

-   **Razão social e RUCEC**: suporta o *Registro Único de Contribuyentes del Ecuador* (RUCEC).
-   **Informações empresariais**: retorna razão social, status, tipo de contribuinte, regime, atividade econômica principal, indicadores de contabilidade e retenção, datas do contribuinte e representantes legais.
-   **Correspondência da empresa**: confirma que as informações da empresa correspondem ao número do RUCEC.

Ao validar esses elementos, você pode reduzir riscos de fraude e apoiar fluxos de conformidade.

## Referência da API

### Endpoint

```
GET https://api.verifik.co/v3/ec/company
```

Consulte uma empresa equatoriana com **`documentType`** `RUCEC` e **`documentNumber`** (13 dígitos, sem separadores). Retorna campos orientados ao registro — incluindo atividade econômica, regime e representantes legais — para apoiar **KYB**, **triagem de fornecedores** e **conformidade**.

### Cabeçalhos

| Nome          | Valor              |
| ------------- | ------------------ |
| Content-Type  | `application/json` |
| Authorization | `Bearer <token>`   |

### Parâmetros

| Nome             | Tipo   | Obrigatório | Descrição                                              | Exemplo         |
| ---------------- | ------ | ----------- | ------------------------------------------------------ | --------------- |
| `documentType`   | string | Sim         | Tipo de documento. Valor permitido: `RUCEC`.           | `RUCEC`         |
| `documentNumber` | string | Sim         | RUCEC de 13 dígitos, sem espaços nem pontos.           | `1793197955001` |

### Requisição

#### Node.js

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v3/ec/company", {
  params: { documentType: "RUCEC", documentNumber: "1793197955001" },
  headers: { Accept: "application/json", Authorization: `Bearer ${process.env.VERIFIK_TOKEN}` },
});
console.log(data);
```

#### PHP

```php
<?php
$ch = curl_init("https://api.verifik.co/v3/ec/company");
curl_setopt($ch, CURLOPT_HTTPHEADER, [
    "Accept: application/json",
    "Authorization: Bearer " . getenv("VERIFIK_TOKEN")
]);
$query = http_build_query([
    "documentType" => "RUCEC",
    "documentNumber" => "1793197955001"
]);
curl_setopt($ch, CURLOPT_URL, "https://api.verifik.co/v3/ec/company?".$query);
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

#### Python

```python
import os, requests

url = "https://api.verifik.co/v3/ec/company"
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
params = {"documentType": "RUCEC", "documentNumber": "1793197955001"}
r = requests.get(url, headers=headers, params=params)
print(r.json())
```

#### Go

```go
package main

import (
    "fmt"
    "net/http"
)

func main() {
    url := "https://api.verifik.co/v3/ec/company?documentType=RUCEC&documentNumber=1793197955001"
    req, _ := http.NewRequest("GET", url, nil)
    req.Header.Set("Accept", "application/json")
    req.Header.Set("Authorization", "Bearer "+getenv("VERIFIK_TOKEN"))
    resp, _ := http.DefaultClient.Do(req)
    defer resp.Body.Close()
    fmt.Println(resp.Status)
}
```

### Resposta

#### 200

```json
{
  "data": {
    "accountingRequired": "SI",
    "businessName": "PANADERÍA Y PASTELERIA 227 S.A.S.",
    "cancellationSuspensionReason": null,
    "category": null,
    "contributorDates": {
      "startOfActivities": "2022-07-19 00:00:00.0",
      "cessation": "",
      "restartOfActivities": "",
      "lastUpdate": "2023-08-09 08:34:14.0"
    },
    "documentNumber": "1793197955001",
    "documentType": "RUCEC",
    "ghostTaxpayer": "NO",
    "legalRepresentatives": [
      {
        "identification": "1708262132",
        "name": "LIZARZABURU CASTILLO PABLO ANDRES"
      }
    ],
    "mainEconomicActivity": "ACTIVIDADES DE PREPARACIÓN Y SERVICIO DE BEBIDAS PARA SU CONSUMO INMEDIATO EN: CAFÉS, TIENDAS DE JUGOS DE FRUTA, VENDEDORES AMBULANTES DE BEBIDAS, ETCÉTERA.",
    "nonexistentTransactions": "NO",
    "regime": "GENERAL",
    "ruc": "1793197955001",
    "specialTaxpayer": "NO",
    "status": "ACTIVO",
    "taxpayerType": "SOCIEDAD",
    "withholdingAgent": "SI"
  },
  "signature": {
    "dateTime": "July 17, 2026 6:15 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "CMPY1"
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
  "message": "documentType must be one of: [RUCEC]"
}
```

```json
{
  "code": "MissingParameter",
  "message": "missing documentNumber\n"
}
```

#### 401

```json
{
  "message": "Authentication required",
  "code": "UNAUTHORIZED"
}
```

#### 500

```json
{
  "code": "InternalServerError",
  "message": "Server error."
}
```

### Notes

- `documentNumber` deve ter exatamente 13 dígitos, sem separadores.
- RUC de demonstração no sandbox: `1790008959001` (ACERO COMERCIAL ECUATORIANO S.A.).
- Exemplos em produção: `1793197955001`, `1191795453001`.
- O endpoint legado `GET /v2/ec/company` continua disponível com um formato de resposta mais enxuto.

---

## Casos de uso comuns

-   **Onboarding B2B**: verifique empresas instantaneamente durante o cadastro de parceiros ou fornecedores.
-   **Serviços financeiros**: autentique negócios antes de abrir contas ou processar transações.
-   **Conformidade e due diligence**: valide informações empresariais como parte dos seus fluxos KYC/KYB.
-   **E-commerce e marketplaces**: confirme a legitimidade da empresa antes de permitir que venda na sua plataforma.

## Fontes oficiais e confiabilidade

Conectamo-nos diretamente às fontes oficiais do governo equatoriano para garantir informações verificadas e atualizadas.
Cada consulta é tratada com estrita adesão a padrões de segurança e regulamentação.

## Principais benefícios

-   **Conformidade automatizada**: simplifique suas verificações KYB para prevenir fraudes sem adicionar atrito aos seus parceiros.
-   **Resultados instantâneos**: processe verificações em segundos, ideal para onboarding em tempo real.
-   **Dados confiáveis**: conte com dados obtidos diretamente dos registros oficiais.
-   **Integração fácil**: conecte-se facilmente via nossa API REST ou use nossos SDKs compatíveis.

## Conformidade e segurança

Priorizamos a segurança dos seus dados. A Verifik usa criptografia avançada (HTTPS/TLS 1.3) e padrões rigorosos de gestão de privacidade para garantir a confidencialidade.
Nosso serviço é monitorado 24/7 quanto à disponibilidade e oferece controles de acesso baseados em funções para manter o acesso da sua equipe seguro.

## Sobre a Verifik

A Verifik é uma plataforma líder em verificação de identidade, conformidade e prevenção a fraudes na América Latina.
Nossas APIs automatizam processos de KYC, KYB, AML e validação biométrica, conectando empresas a fontes de dados oficiais na Colômbia, no México, no Peru, no Chile, no Equador, na Argentina, no Brasil e além.
