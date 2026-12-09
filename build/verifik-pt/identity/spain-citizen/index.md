# Verificação de identidade na Espanha

> Valide a identidade de pessoas na Espanha com a API KYC da Verifik. Conecte-se a fontes oficiais e verifique dados pessoais em segundos.
> Canonical docs: https://docs.verifik.co/verifik-pt/identity/spain-citizen/

A API de verificação de identidade da Verifik permite autenticar cidadãos e residentes espanhóis usando dados oficiais do governo. Foi projetada para automatizar seus processos de KYC (*Know Your Customer*), prevenir fraudes e garantir o cumprimento de todos os requisitos regulatórios sem esforço.

Construímos esta integração para empresas que precisam de uma forma rápida, segura e automatizada de confirmar a verdadeira identidade de usuários, funcionários ou clientes.

## O que esta API valida?

Nossa API conecta-se diretamente aos registros oficiais para validar:

-   **Nome completo e número do documento**: suporta o *Documento Nacional de Identidad* (DNI) e o *Número de Identidad de Extranjero* (NIE).
-   **Correspondência de identidade**: confirma que o nome informado corresponde ao número do documento.
-   **Verificação de data de expiração**: valida a data de expiração do documento.

Ao validar esses elementos, você pode confiar que a pessoa com quem está negociando é real e possui um documento válido, reduzindo significativamente os riscos de personificação e fraude.

## Referência da API

### Endpoint

```
GET https://api.verifik.co/v2/es/cedula
```

Verifica a identidade de uma pessoa física na Espanha em fontes oficiais com **`documentType`** (`DNIES` ou `NIE`), **`documentNumber`** (sem espaços) e **`expirationDate`** (`DD/MM/AAAA`) para `DNIES` e `NIE` que não começam com `X`, `Y` ou `Z` (como NIE iniciados por `M`). `NIE` que começam com `X`, `Y` ou `Z` exigem **`supportNumber`** (`C` + 8 dígitos para o certificado de registro da UE, `E` + 8 dígitos para o TIE). Use para **KYC**, **prevenção a fraudes** e **onboarding regulado**.

### Cabeçalhos

| Nome          | Valor              |
| ------------- | ------------------ |
| Content-Type  | `application/json` |
| Authorization | `Bearer <token>`   |

### Parâmetros

| Nome             | Type / Tipo | Obrigatório | Descrição                                    |
| ---------------- | ----------- | ----------- | -------------------------------------------- |
| `documentType`   | string      | Sim         | Tipo de documento. Valores permitidos: `DNIES`, `NIE`. |
| `documentNumber` | string      | Sim         | Número do documento sem espaços.             |
| `expirationDate` | string      | Condicional | Data de validade no formato `DD/MM/AAAA`. Obrigatória para `DNIES` e para `NIE` que não começam com `X`, `Y` ou `Z` (ex.: NIE com `M`). Não é aceita como única prova para NIE com `X`, `Y` ou `Z`. |
| `supportNumber`  | string      | Condicional | Obrigatório para `NIE` que começam com `X`, `Y` ou `Z`. Formatos aceitos: `C` + 8 dígitos (certificado de registro da UE) ou `E` + 8 dígitos (cartão de residência TIE). Valores de `C` ou `E` com 1 a 7 dígitos são completados com zeros após a letra; espaços e hifens são ignorados. |

### Requisição

#### Node.js

```javascript
import axios from "axios";

// DNIES ou NIE que não começa com X, Y ou Z (requer expirationDate)
const { data } = await axios.get("https://api.verifik.co/v2/es/cedula", {
  params: { documentType: "DNIES", documentNumber: "123456789", expirationDate: "17/07/2024" },
  headers: { "Content-Type": "application/json", Authorization: `Bearer ${process.env.VERIFIK_TOKEN}` },
});
console.log(data);

// NIE que começa com X, Y ou Z (requer supportNumber: C + 8 dígitos ou E + 8 dígitos)
// params: { documentType: "NIE", documentNumber: "X1234567L", supportNumber: "E25758657" }
```

#### Python

```python
import os, requests

url = "https://api.verifik.co/v2/es/cedula"
headers = {"Content-Type": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
# DNIES ou NIE que não começa com X, Y ou Z (requer expirationDate)
params = {"documentType": "DNIES", "documentNumber": "123456789", "expirationDate": "17/07/2024"}
r = requests.get(url, headers=headers, params=params)
print(r.json())

# NIE que começa com X, Y ou Z (requer supportNumber: C + 8 dígitos ou E + 8 dígitos)
# params = {"documentType": "NIE", "documentNumber": "X1234567L", "supportNumber": "E25758657"}
```

### Resposta

#### 200

```json
{
  "data": {
    "documentType": "DNIES",
    "documentNumber": "123456789",
    "fullName": "Juan Pérez",
    "names": ["Juan", "Pérez"]
  },
  "signature": {"message": "Certified by Verifik.co", "dateTime": "January 16, 2024 3:44 PM"},
  "id": "ES001"
}
```

#### 401

```json
{
  "message": "Authentication required",
  "code": "UNAUTHORIZED"
}
```

#### 403

```json
{
  "message": "Access forbidden",
  "code": "FORBIDDEN"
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
  "message": "supportNumber is required for NIE numbers starting with X, Y or Z. Use C followed by 8 digits for the EU registration certificate, or E followed by 8 digits for the TIE. expirationDate is not accepted as proof for this NIE type."
}
```

```json
{
  "code": "InvalidParameter",
  "message": "supportNumber must be C or E followed by 8 digits (C + 8 digits for the EU registration certificate, E + 8 digits for the TIE)."
}
```

```json
{
  "code": "MissingParameter",
  "message": "expirationDate is required for DNIES"
}
```

```json
{
  "code": "MissingParameter",
  "message": "missing documentType\n"
}
```

```json
{
  "code": "MissingParameter",
  "message": "missing documentNumber\n"
}
```

```json
{
  "code": "MissingParameter",
  "message": "documentType must be one of: [DNIES, NIE]"
}
```

### Observações

- `expirationDate` deve seguir o formato `DD/MM/AAAA` e é obrigatório para `DNIES` e para `NIE` que não começam com `X`, `Y` ou `Z` (como NIE iniciados por `M`).
- `NIE` que começam com `X`, `Y` ou `Z` exigem `supportNumber` (`C` + 8 dígitos no certificado da UE, `E` + 8 dígitos no TIE). A ausência ou formato inválido retorna `409` sem cobrança.

---

## Casos de uso comuns

-   **Fintech e bancos**: verifique identidades instantaneamente durante a abertura de contas ou solicitações de empréstimo.
-   **E-commerce e entregas**: autentique usuários e entregadores antes que se tornem ativos em sua plataforma.
-   **RH e recrutamento**: valide documentos de candidatos como parte do seu fluxo de contratação.
-   **Seguros e saúde**: confirme identidades antes de emitir apólices ou conceder benefícios médicos.

## Fontes oficiais e confiabilidade

Conectamo-nos diretamente às fontes oficiais do governo espanhol para garantir que você receba informações verificadas e atualizadas.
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

A Verifik é uma plataforma líder em verificação de identidade, conformidade e prevenção a fraudes em toda a América Latina e na Europa.
Nossas APIs automatizam processos de KYC, KYB, AML e validação biométrica, conectando empresas a fontes de dados oficiais na Colômbia, México, Peru, Chile, Uruguai, Argentina, Brasil, Espanha e além.
