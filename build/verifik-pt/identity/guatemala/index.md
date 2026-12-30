# Verificação de identidade na Guatemala

> Valide a identidade de pessoas na Guatemala com a API de KYC da Verifik. Conecte-se a fontes oficiais e verifique dados pessoais em segundos.
> Canonical docs: https://docs.verifik.co/verifik-pt/identity/guatemala/

### Endpoint

**GET** `https://api.verifik.co/v2/gt/cedula`

Valide a identidade de pessoas na Guatemala com a API de KYC da Verifik. Conecte-se a fontes oficiais e verifique dados pessoais em segundos.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | Tipo de documento. Valor permitido: CUI. Values: `CUI`. |
| `documentNumber` | `string` | Yes | — | Número do documento. Example: `2222624190903`. |
| `dateOfBirth` | `string` | Yes | — | Data de nascimento (DD/MM/YYYY). Example: `12/03/1984`. |

### Example Query

```json
{
  "documentType": "CUI",
  "documentNumber": "2222624190903",
  "dateOfBirth": "12/03/1984"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "arrayName": [
      "ERICK",
      "ROBERTO",
      "RAMIREZ",
      "MORALES"
    ],
    "documentNumber": "2222624190903",
    "documentType": "CUI",
    "firstName": "ERICK ROBERTO",
    "fullName": "ERICK ROBERTO RAMIREZ MORALES",
    "lastName": "RAMIREZ MORALES"
  },
  "signature": {
    "dateTime": "January 16, 2024 3:44 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "GT001"
}
```

#### 409

```json
{
  "code": "MissingParameter",
  "message": "missing documentType\n. missing documentNumber\n. missing dateOfBirth\n"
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

A API de verificação de identidade da Verifik ajuda você a autenticar cidadãos guatemaltecos com dados oficiais do governo. Ela foi projetada para agilizar seus processos de KYC (Know Your Customer), prevenir fraudes e garantir o cumprimento de todas as exigências regulatórias sem esforço.

Criamos esta integração para empresas que precisam de uma forma rápida, segura e automatizada de confirmar a verdadeira identidade de usuários, funcionários ou clientes.

## O que esta API valida?

Nossa API se conecta diretamente aos registros oficiais para validar:

-   **Nome completo e número do CUI**: aceita a *Cédula de Vecindad* ou o *Documento Personal de Identificación* (CUI).
-   **Correspondência de identidade**: confirma que o nome informado corresponde ao número do CUI.
-   **Verificação da data de nascimento**: valida se a data de nascimento corresponde aos registros oficiais da SAT.

Ao verificar esses dados, você tem a certeza de que a pessoa é real e possui um documento válido, reduzindo significativamente o risco de falsidade ideológica e fraude.

Verifique um cidadão guatemalteco usando **`documentType`** `CUI`, **`documentNumber`** e **`dateOfBirth`** (`DD/MM/YYYY`). Retorna campos de identidade para apoiar **KYC** e **conformidade**.

## Referência da API

### Notas

- `documentType` deve ser `CUI`.
- `dateOfBirth` é obrigatório e deve usar o formato **`DD/MM/YYYY`** (por exemplo, `12/03/1984`).

---

## Casos de uso comuns

-   **Fintechs e bancos**: verifique identidades instantaneamente na abertura de contas ou em pedidos de empréstimo.
-   **E-commerce e entregas**: autentique usuários e entregadores antes que fiquem ativos na sua plataforma.
-   **RH e recrutamento**: valide os documentos dos candidatos no seu processo de contratação.
-   **Seguros e saúde**: confirme identidades antes de emitir apólices ou conceder benefícios médicos.

## Fontes oficiais e confiabilidade

Conectamos diretamente a fontes oficiais do governo guatemalteco para que você receba informações verificadas e atualizadas em tempo real.
Cada consulta é tratada com estrita observância dos padrões de segurança e regulatórios.

## Principais benefícios

-   **Conformidade automatizada**: agilize suas verificações KYC para prevenir fraudes sem criar atrito para seus usuários.
-   **Resultados instantâneos**: processe verificações em segundos, ideal para onboarding digital em tempo real.
-   **Dados confiáveis**: conte com dados obtidos diretamente dos registros oficiais.
-   **Integração fácil**: conecte-se facilmente pela nossa API REST ou use nossos SDKs compatíveis.

## Conformidade e segurança

Priorizamos a segurança dos seus dados. A Verifik usa criptografia avançada (HTTPS/TLS 1.3) e padrões rigorosos de gestão de privacidade para garantir a confidencialidade.
Nosso serviço é monitorado 24 horas por dia, 7 dias por semana, e oferece controle de acesso por função para manter seguro o acesso da sua equipe.

## Sobre a Verifik

A Verifik é uma plataforma líder em verificação de identidade, conformidade e prevenção de fraudes na América Latina.
Nossas APIs automatizam processos de KYC, KYB, AML e validação biométrica, conectando empresas a fontes oficiais de dados na Colômbia, México, Peru, Chile, Uruguai, Argentina, Brasil, Guatemala e outros países.

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/gt/cedula
```

- Parâmetros de consulta: `documentType`, `documentNumber`, `dateOfBirth`
