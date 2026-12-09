# Verificação de identidade na Bolívia

> Valide a identidade de pessoas na Bolívia com a API KYC da Verifik. Conecte-se a fontes oficiais e verifique dados pessoais em segundos.
> Canonical docs: https://docs.verifik.co/verifik-pt/identity/bolivia/

A API de verificação de identidade da Verifik permite autenticar cidadãos bolivianos usando dados governamentais oficiais. Foi projetada para automatizar seus processos KYC (*Know Your Customer*), prevenir fraudes e garantir o cumprimento de todos os requisitos regulatórios sem esforço.

Construímos esta integração para empresas que precisam de uma forma rápida, segura e automatizada de confirmar a verdadeira identidade de usuários, funcionários ou clientes.

## O que esta API valida?

Nossa API conecta-se diretamente aos registros oficiais para validar:

-   **Nome completo e número CI**: suporta a *Cédula de Identidad* (CI).
-   **Correspondência de identidade**: confirma que o nome informado corresponde ao número CI.
-   **Verificação de data de nascimento**: valida que a data de nascimento corresponde aos registros oficiais.

Ao validar esses elementos, você pode confiar que a pessoa com quem está negociando é real e possui um documento válido, reduzindo significativamente os riscos de personificação e fraude.

## Referência da API

### Ponto de acesso

```
GET https://api.verifik.co/v2/bo/cedula
```

Verifique um cidadão boliviano com **`documentType`** `CI`, **`documentNumber`** e **`dateOfBirth`** (`DD/MM/AAAA`). Retorna campos de identidade para **KYC** e **conformidade**.

### Cabeçalhos

| Nome | Valor |
| --- | --- |
| Content-Type | `application/json` |
| Authorization | `Bearer <token>` |

### Parâmetros

| Nome | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- |
| `documentType` | string | Sim | Tipo de documento. Valor permitido: `CI`. |
| `documentNumber` | string | Sim | Número do documento CI. |
| `dateOfBirth` | string | Sim | Data de nascimento no formato `DD/MM/AAAA`. |

### Requisição

#### Node.js

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v2/bo/cedula", {
  params: { documentType: "CI", documentNumber: "123456789", dateOfBirth: "15/03/1990" },
  headers: { Accept: "application/json", Authorization: `Bearer ${process.env.VERIFIK_TOKEN}` },
});
console.log(data);
```

#### Python

```python
import os, requests

url = "https://api.verifik.co/v2/bo/cedula"
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
params = {"documentType": "CI", "documentNumber": "123456789", "dateOfBirth": "15/03/1990"}
r = requests.get(url, headers=headers, params=params)
print(r.json())
```

### Resposta

#### 200

```json
{
  "data": {
    "documentType": "CI",
    "documentNumber": "123456789",
    "firstName": "María",
    "lastName": "González",
    "fullName": "María González",
    "dateOfBirth": "1990-03-15"
  },
  "signature": {"message": "Certified by Verifik.co", "dateTime": "January 16, 2024 3:44 PM"},
  "id": "BO001"
}
```

#### 400

```json
{
  "message": "Invalid document number",
  "code": "INVALID_DOCUMENT"
}
```

### Notas

- A data de nascimento é obrigatória e deve corresponder ao registro CI.

---

## Casos de uso comuns

-   **Fintech e bancos**: verifique identidades instantaneamente na abertura de contas ou solicitações de empréstimo.
-   **E-commerce e entrega**: autentique usuários e entregadores antes que fiquem ativos na plataforma.
-   **RH e recrutamento**: valide documentos de candidatos no processo de contratação.
-   **Seguros e saúde**: confirme identidades antes de emitir apólices ou benefícios médicos.

## Fontes oficiais e confiabilidade

Conectamo-nos diretamente a fontes governamentais oficiais bolivianas para garantir informações verificadas e atualizadas.
Cada consulta é tratada com estrita aderência a padrões de segurança e regulamentação.

## Principais benefícios

-   **Conformidade automatizada**: simplifique verificações KYC para prevenir fraudes sem atrito para usuários.
-   **Resultados instantâneos**: processe verificações em segundos, ideal para onboarding digital em tempo real.
-   **Dados confiáveis**: confie em dados provenientes diretamente de registros oficiais.
-   **Integração fácil**: conecte-se via nossa API REST ou SDKs compatíveis.

## Conformidade e segurança

Priorizamos a segurança dos seus dados. A Verifik usa criptografia avançada (HTTPS/TLS 1.3) e padrões rigorosos de privacidade.
Nosso serviço é monitorado 24/7 quanto à disponibilidade e oferece controles de acesso baseados em funções.

## Sobre a Verifik

A Verifik é uma plataforma líder em verificação de identidade, conformidade e prevenção a fraudes na América Latina.
Nossas APIs automatizam processos KYC, KYB, AML e validação biométrica, conectando empresas a fontes oficiais na Colômbia, México, Peru, Chile, Uruguai, Argentina, Brasil, Bolívia e além.
