# Verificação de identidade no Paraguai

> Valide a identidade de pessoas no Paraguai com a API KYC da Verifik. Conecte-se a fontes oficiais e verifique dados pessoais em segundos.
> Canonical docs: https://docs.verifik.co/verifik-pt/identity/paraguay/

A API de verificação de identidade da Verifik permite autenticar cidadãos paraguaios usando dados oficiais do governo. Foi projetada para automatizar seus processos de KYC (*Know Your Customer*), prevenir fraudes e garantir o cumprimento de todos os requisitos regulatórios sem esforço.

Construímos esta integração para empresas que precisam de uma forma rápida, segura e automatizada de confirmar a verdadeira identidade de usuários, funcionários ou clientes.

## O que esta API valida?

Nossa API conecta-se diretamente aos registros oficiais para validar:

-   **Nome completo e número da CIC**: suporta a *Cédula de Identidad Civil* (CIC).
-   **Correspondência de identidade**: confirma que o nome informado corresponde ao número da CIC.

Ao validar esses elementos, você pode confiar que a pessoa com quem está negociando é real e possui um documento válido, reduzindo significativamente os riscos de personificação e fraude.

## Referência da API

### Endpoint

```
GET https://api.verifik.co/v2/py/cic
```

Verifique um cidadão paraguaio com **`documentNumber`** (CIC). Devolve campos com base em registos oficiais para **KYC** e **conformidade**.

### Cabeçalhos

| Nome          | Valor              |
| ------------- | ------------------ |
| Content-Type  | `application/json` |
| Authorization | `Bearer <token>`   |

### Parâmetros

| Nome           | Tipo    | Obrigatório | Descrição                                    |
| -------------- | ------- | ----------- | -------------------------------------------- |
| `documentNumber` | string | Sim        | Número do documento CIC.                     |

### Requisição

#### Node.js

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v2/py/cic", {
  params: { documentNumber: "1234567" },
  headers: { Accept: "application/json", Authorization: `Bearer ${process.env.VERIFIK_TOKEN}` },
});
console.log(data);
```

#### Python

```python
import os, requests

url = "https://api.verifik.co/v2/py/cic"
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
params = {"documentNumber": "1234567"}
r = requests.get(url, headers=headers, params=params)
print(r.json())
```

### Resposta

#### 200

```json
{
  "data": {
    "documentNumber": "1234567",
    "firstName": "Fernando",
    "lastName": "Silva",
    "fullName": "Fernando Silva"
  },
  "signature": {"message": "Certified by Verifik.co", "dateTime": "January 16, 2024 3:44 PM"},
  "id": "PY001"
}
```

#### 400

```json
{
  "message": "Invalid document number",
  "code": "INVALID_DOCUMENT"
}
```

### Observações

- Informe a CIC sem separadores.

---

## Casos de uso comuns

-   **Fintech e bancos**: verifique identidades instantaneamente durante a abertura de contas ou solicitações de empréstimo.
-   **E-commerce e entregas**: autentique usuários e entregadores antes que se tornem ativos em sua plataforma.
-   **RH e recrutamento**: valide documentos de candidatos como parte do seu fluxo de contratação.
-   **Seguros e saúde**: confirme identidades antes de emitir apólices ou conceder benefícios médicos.

## Fontes oficiais e confiabilidade

Conectamo-nos diretamente às fontes oficiais do governo paraguaio para garantir que você receba informações verificadas e atualizadas.
Cada consulta é tratada com estrita aderência a padrões de segurança e regulação.

## Principais benefícios

-   **Conformidade automatizada**: simplifique seus controles de KYC para prevenir fraudes sem adicionar atrito para seus usuários.
-   **Resultados instantâneos**: processe verificações em segundos, ideal para onboarding digital em tempo real.
-   **Dados confiáveis**: apoie-se em dados obtidos diretamente dos registros oficiais.
-   **Integração simples**: conecte-se facilmente via nossa API REST ou utilize nossos SDKs compatíveis.

## Conformidade e segurança

Priorizamos a segurança dos seus dados. A Verifik utiliza criptografia avançada (HTTPS / TLS 1.3) e padrões rigorosos de gerenciamento de privacidade para garantir a confidencialidade.
Nosso serviço é monitorado 24/7 quanto à disponibilidade e oferece controles de acesso baseados em funções para manter o acesso da sua equipe seguro.

## Sobre a Verifik

A Verifik é uma plataforma líder em verificação de identidade, conformidade e prevenção a fraudes em toda a América Latina.
Nossas APIs automatizam processos de KYC, KYB, AML e validação biométrica, conectando empresas a fontes de dados oficiais na Colômbia, México, Peru, Chile, Uruguai, Argentina, Brasil, Paraguai e além.
