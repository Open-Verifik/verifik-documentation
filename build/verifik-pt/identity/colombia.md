# API de verificação de identidade da Colômbia (cédula / Registraduría)

> Verifique uma cédula colombiana nos registros da Registraduría com a API de verificação de identidade da Verifik.
> Canonical docs: https://docs.verifik.co/verifik-pt/identity/colombia/

### Endpoint

**GET** `https://api.verifik.co/v2/co/cedula`

Verifique cidadãos colombianos e migrantes em tempo real nos registros oficiais da Registraduría Nacional del Estado Civil. Aceita Cédula de Ciudadanía (CC) e Permiso por Protección Temporal (PPT). POST com os mesmos campos também é aceito.

- Fonte oficial: Registraduría
- Em conformidade com a Ley 1581 de 2012
- Também aceita POST /v2/co/cedula

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | Somente **`CC`** (Cédula de Ciudadanía) ou **`PPT`** (Permiso por Protección Temporal) (não `NIT` nem `CE`). Values: `CC`, `PPT`. |
| `documentNumber` | `string` | Yes | — | **5 a 10** caracteres (validação da API). Informe apenas dígitos, sem espaços nem pontos. Example: `123456789`. |

O mesmo caminho também está acessível em `GET https://verifik.app/v2/co/cedula`. `POST` com os mesmos campos também é aceito.

### Example Query

```json
{
  "documentType": "CC",
  "documentNumber": "123456789"
}
```

### Sample Responses

#### 200 OK

Identidade verificada retornada dos registros da Registraduría.

```json
{
  "data": {
    "arrayName": [
      "MARIA",
      "ELENA",
      "LOPEZ",
      "GARCIA"
    ],
    "documentNumber": "123456789",
    "documentType": "CC",
    "firstName": "MARIA ELENA",
    "fullName": "MARIA ELENA LOPEZ GARCIA",
    "lastName": "LOPEZ GARCIA"
  },
  "signature": {
    "dateTime": "October 8, 2025 8:21 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "I70IL"
}
```

#### 404 Not Found

Nenhum registro correspondente encontrado no registro oficial.

```json
{
  "code": "NotFound",
  "message": "Record not found."
}
```

#### 409 Missing Type

Parâmetro de consulta obrigatório documentType ausente.

```json
{
  "code": "MissingParameter",
  "message": "missing documentType\n"
}
```

#### 409 Invalid Type

Valor de documentType não aceito.

```json
{
  "code": "MissingParameter",
  "message": "documentType must be one of: [CC,PPT]"
}
```

#### 409 Missing Number

Parâmetro de consulta obrigatório documentNumber ausente.

```json
{
  "code": "MissingParameter",
  "message": "missing documentNumber\n"
}
```

Veja a página do produto: [Colombia KYC API](https://verifik.co/en/colombia-kyc-api/).

A API de verificação de identidade da Verifik ajuda você a autenticar cidadãos colombianos com dados oficiais do governo. Ela foi projetada para agilizar seus processos de KYC (Know Your Customer), prevenir fraudes e garantir o cumprimento de todas as exigências regulatórias sem esforço.

Criamos esta integração para empresas que precisam de uma forma rápida, segura e automatizada de confirmar a verdadeira identidade de usuários, funcionários ou clientes.

## O que esta API valida?

Nossa API se conecta diretamente aos registros oficiais para validar:

-   **Nome completo e número do documento**: *Cédula de Ciudadanía* (**CC**) e *Permiso por Protección Temporal* (**PPT**) neste endpoint — não **CE** (use os endpoints de CE dedicados para identidade de estrangeiro).
-   **Situação do documento**: verifica a situação atual no banco de dados da *Registraduría Nacional del Estado Civil*.
-   **Emissão e validade**: verifica a data de emissão e se o documento está válido no momento.
-   **Correspondência de identidade**: confirma que o nome informado corresponde ao número do documento.

Ao verificar esses dados, você tem a certeza de que a pessoa é real e possui um documento válido, reduzindo significativamente o risco de falsidade ideológica e fraude.

### Notas

- Use `documentType=CC` para a cédula de cidadania; `PPT` para a permissão de proteção temporária.
- Mesmo caminho: `GET https://verifik.app/v2/co/cedula`. **`POST`** com os mesmos campos também é aceito.

---

## Casos de uso comuns

-   **Fintechs e bancos**: verifique identidades instantaneamente na abertura de contas ou em pedidos de empréstimo.
-   **E-commerce e entregas**: autentique usuários e entregadores antes que fiquem ativos na sua plataforma.
-   **RH e recrutamento**: valide os documentos dos candidatos no seu processo de contratação.
-   **Seguros e saúde**: confirme identidades antes de emitir apólices ou conceder benefícios médicos.

## Fontes oficiais e confiabilidade

Conectamos diretamente à *Registraduría Nacional del Estado Civil* da Colômbia para que você receba informações verificadas e atualizadas em tempo real.
Cada consulta é tratada com estrita observância dos padrões de segurança e regulatórios, incluindo:

-   **Ley 1581 de 2012** (proteção de dados pessoais)
-   **Circulares de KYC/AML** da UIAF e da Superintendencia Financiera de Colombia

## Principais benefícios

-   **Conformidade automatizada**: agilize suas verificações KYC para prevenir fraudes sem criar atrito para seus usuários.
-   **Resultados instantâneos**: processe verificações em segundos, ideal para onboarding digital em tempo real.
-   **Dados confiáveis**: conte com dados obtidos diretamente do governo colombiano.
-   **Integração fácil**: conecte-se facilmente pela nossa API REST ou use nossos SDKs compatíveis.

## Conformidade e segurança

Priorizamos a segurança dos seus dados. A Verifik usa criptografia avançada (HTTPS/TLS 1.3) e padrões rigorosos de gestão de privacidade para garantir a confidencialidade.
Nosso serviço é monitorado 24 horas por dia, 7 dias por semana, e oferece controle de acesso por função para manter seguro o acesso da sua equipe.

## Sobre a Verifik

A Verifik é uma plataforma líder em verificação de identidade, conformidade e prevenção de fraudes na América Latina.
Nossas APIs automatizam processos de KYC, KYB, AML e validação biométrica, conectando empresas a fontes oficiais de dados na Colômbia, México, Peru, Chile, Uruguai e outros países.

## APIs relacionadas

Conheça outros serviços de verificação do ecossistema colombiano:

-   [**Verificação de antecedentes INPEC**](/verifik-pt/background-check/colombia-inpec): verifique antecedentes criminais e histórico judicial.
-   [**Verificação de servidores públicos SIGEP**](/verifik-pt/legal/sigep-public-servant-by-number): valide a situação de vínculo com o serviço público.
-   [**Validação de veículos RUNT**](/verifik-pt/vehicle-validation/colombia/runt-vehicle-by-plate): consulte o histórico e a propriedade do veículo.

## Perguntas frequentes (FAQ)

  Esta API está em conformidade com as leis colombianas de proteção de dados?

    Sim, a Verifik cumpre a **Ley 1581 de 2012 (Habeas Data)** e segue as normas de KYC/AML definidas pela UIAF e pela Superintendencia Financiera. Garantimos que todos os dados sejam processados com segurança e com a devida autorização.

  Quais tipos de documento podem ser verificados?

    A API aceita a **Cédula de Ciudadanía (CC)** para cidadãos colombianos e o **Permiso por Protección Temporal (PPT)** para migrantes venezuelanos.

  Os dados são obtidos em tempo real?

    Sim, nossa API se conecta diretamente a fontes oficiais do governo para fornecer informações atualizadas em **tempo real**, garantindo que você tenha sempre a situação mais recente de uma identidade.

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/co/cedula
```

- Cabeçalhos: `Accept: application/json`, `Authorization: Bearer <token>`
- Parâmetros de consulta obrigatórios: `documentType` (`CC` | `PPT`), `documentNumber` (5 a 10 caracteres, sem espaços nem pontos).
