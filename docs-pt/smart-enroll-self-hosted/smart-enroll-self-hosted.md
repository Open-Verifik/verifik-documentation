---
id: smart-enroll-self-hosted
title: "SmartEnroll: Self Hosted"
sidebar_label: "SmartEnroll: auto-hospedado"
description: "Acesso programático ao SmartEnroll para fluxos personalizados de KYC e onboarding"
slug: /smart-enroll-self-hosted
---

import { ClipboardList, Workflow, Palette, Link as LinkIcon, BarChart3, Shield } from 'lucide-react';
import CodeExamples from '@site/src/components/CodeExamples';
import ThemeToggle from '@site/src/components/ThemeToggle';

# SmartEnroll: Self-Hosted

A **API do SmartEnroll** dá acesso programático a todas as funções do SmartEnroll e permite criar fluxos personalizados de KYC e onboarding integrados aos seus sistemas. É ideal para empresas que precisam de mais controle sobre a experiência do usuário ou querem integrar o onboarding aos aplicativos que já têm.

## Visão geral

A API do SmartEnroll permite criar e gerenciar projetos de KYC (Know Your Customer) de forma programática, com os mesmos recursos de verificação da interface e controle total pela API. A versão 3 traz uma configuração simplificada, passo a passo, que facilita criar fluxos de onboarding personalizados sem perder flexibilidade e controle.

Seja para cadastrar pessoas (KYC pessoal) ou empresas (KYB), a API do SmartEnroll oferece uma abordagem estruturada para coletar informações, verificar documentos, fazer verificações biométricas e integrar com seus sistemas.

## Principais recursos

<div className="features-grid">
  <div className="feature-card">
    <div className="card">
      <div className="card__header">
        <h3><ClipboardList size={20} style={{display: 'inline', marginRight: '8px'}} />Project Management</h3>
      </div>
      <div className="card__body">
        <p>Create and manage KYC projects with full control over configuration, branding, and verification steps.</p>
      </div>
    </div>
  </div>
  <div className="feature-card">
    <div className="card">
      <div className="card__header">
        <h3><Workflow size={20} style={{display: 'inline', marginRight: '8px'}} />Project Flows</h3>
      </div>
      <div className="card__body">
        <p>Configure verification flows with document scanning, biometric verification, and background checks.</p>
      </div>
    </div>
  </div>
  <div className="feature-card">
    <div className="card">
      <div className="card__header">
        <h3><Palette size={20} style={{display: 'inline', marginRight: '8px'}} />Custom Branding</h3>
      </div>
      <div className="card__body">
        <p>Fully customizable project branding to match your brand identity and user experience requirements.</p>
      </div>
    </div>
  </div>
  <div className="feature-card">
    <div className="card">
      <div className="card__header">
        <h3><LinkIcon size={20} style={{display: 'inline', marginRight: '8px'}} />API Integration</h3>
      </div>
      <div className="card__body">
        <p>Seamless integration with your existing systems through RESTful APIs and webhook notifications.</p>
      </div>
    </div>
  </div>
  <div className="feature-card">
    <div className="card">
      <div className="card__header">
        <h3><BarChart3 size={20} style={{display: 'inline', marginRight: '8px'}} />Real-time Updates</h3>
      </div>
      <div className="card__body">
        <p>Step-by-step project configuration with real-time updates and validation feedback.</p>
      </div>
    </div>
  </div>
  <div className="feature-card">
    <div className="card">
      <div className="card__header">
        <h3><Shield size={20} style={{display: 'inline', marginRight: '8px'}} />Security First</h3>
      </div>
      <div className="card__body">
        <p>Enterprise-grade security with JWT authentication and comprehensive data protection compliance.</p>
      </div>
    </div>
  </div>
</div>

---

## Primeiros passos

### Autenticação

Todas as requisições à API exigem um token JWT válido. Inclua o token no cabeçalho Authorization:

```http
Authorization: Bearer <your_jwt_token>
```

### Base URLs

-   **Produção e Modo Sandbox**: `https://api.verifik.co`

:::tip Environment Selection
Use the appropriate base URL based on your environment. All examples in this documentation use the production URL.
:::

### Exemplo de início rápido

Veja um exemplo simples de como listar todos os projetos pela API:

<CodeExamples
url="/v3/projects"
method="GET"
query={{
  page: 1,
  limit: 10
}}
/>

### Recursos da API

A API do SmartEnroll oferece dois recursos principais:

#### Projetos

Gerencie seus projetos de KYC com controle total sobre configuração, marca e verificação.

-   **[Listar projetos](/verifik-pt/resources/projects/list-all-projects)** - Obtenha todos os projetos
-   **[Consultar projeto](/verifik-pt/resources/projects/retrieve-a-project)** - Obtenha os detalhes do projeto
-   **[Criar projeto](/verifik-pt/resources/projects/projects-create)** - Crie novos projetos
-   **[Atualizar projeto](/verifik-pt/resources/projects/update-a-project)** - Atualize a configuração do projeto
-   **[Excluir projeto](/verifik-pt/resources/projects/projects-delete)** - Remova projetos

#### Fluxos de projeto

Configure fluxos de verificação e gerencie as configurações do projeto.

-   **[Atualizar fluxo de projeto](../resources/project-flows/project-flows-update)** - Atualize as configurações do fluxo de verificação
-   **[Excluir fluxo de projeto](../resources/project-flows/project-flows-delete)** - Remova fluxos de projeto

---

## Formato da resposta

Todas as respostas da API seguem um formato consistente:

### Resposta de sucesso

```json
{
    "data": {
        // Response data
    },
    "total": 0,
    "limit": 0,
    "page": 0,
    "pages": 0
}
```

### Resposta de erro

```json
{
    "message": "Error description",
    "code": "ERROR_CODE"
}
```

---

## Limites de requisições

-   **Operações de projeto**: 100 requisições por minuto por usuário
-   **Operações de fluxo de projeto**: 50 requisições por minuto por usuário
-   **Verificação de documentos**: 20 requisições por minuto por usuário
-   **Verificação biométrica**: 10 requisições por minuto por usuário
-   **Verificações de antecedentes**: 5 requisições por minuto por usuário

---

## Como criar um projeto de KYC

O SmartEnroll versão 3 oferece um fluxo estruturado de 6 etapas para criar projetos de KYC (Know Your Customer) pessoal. Cada etapa se apoia na anterior, permitindo configurar o onboarding aos poucos.

### Entenda os públicos-alvo dos projetos

Antes de começar, é importante entender os dois tipos de projeto:

-   **Pessoal (KYC)** - Para cadastrar usuários individuais
-   **Empresarial (KYB)** - Para cadastrar empresas e seus representantes legais _(em documentação separada)_

Este guia trata de **projetos de KYC pessoal**.

---

## Etapa 1: configuração básica

A primeira etapa estabelece a base do projeto de KYC: informações básicas, dados de conformidade e configurações de proteção de dados exigidas pelas leis de privacidade.

### O que você vai configurar

-   **Nome do projeto** - Um nome descritivo para o projeto de KYC
-   **Países permitidos** - Países onde os usuários podem concluir o onboarding. Use nomes específicos ou `"All"` para permitir todos. Essa lista é separada da aceitação de documentos (etapa 3).
-   **E-mail de contato** - Endereço para comunicações sobre o projeto
-   **URLs de privacidade e termos** - Links para sua política de privacidade e termos de serviço
-   **Informações de proteção de dados** - Dados do seu encarregado de proteção de dados (exigidos pelo GDPR)

### Example: Create a Basic Project

<CodeExamples
url="/v3/projects"
method="POST"
body={{
    name: "Customer Onboarding - North America",
    allowedCountries: ["All"],
    contactEmail: "compliance@example.com",
    privacyUrl: "https://example.com/privacy",
    termsAndConditionsUrl: "https://example.com/terms",
    dataProtection: {
      name: "Jane Smith",
      email: "dpo@example.com",
      address: "123 Business Plaza",
      city: "New York",
      country: "United States",
      postalCode: "10001"
    },
    target: "personal"
  }}
/>

:::tip Informações de proteção de dados
O campo `dataProtection` é obrigatório para cumprir leis de privacidade como o GDPR. Informe dados corretos do seu encarregado de proteção de dados ou contato de privacidade.
:::

---

## Etapa 2: formulário de cadastro

Configure quais informações coletar quando o usuário inicia o onboarding. Esta etapa define a coleta inicial, antes da verificação de documentos.

### O que você vai configurar

-   **Coleta do nome completo** - Se o nome completo deve ser coletado (obrigatório)
-   **Formato do nome** - Um único campo ou nome e sobrenome separados
-   **Coleta de e-mail** - Se deve coletar e verificar endereços de e-mail
-   **Gateway de e-mail** - Como enviar e-mails de verificação (Mailgun ou nenhum)
-   **Coleta de telefone** - Se deve coletar e verificar números de telefone
-   **Gateway de telefone** - Como enviar os códigos (SMS, WhatsApp, ambos ou nenhum)
-   **Campos adicionais** - Campos personalizados conforme a necessidade do seu negócio
-   **Exibição de privacidade e termos** - Se deve mostrar as caixas de consentimento

### Example: Configure Sign-Up Form

<CodeExamples
url="/projects/{id}"
method="PUT"
params={{ id: "64a1b2c3d4e5f6789012345" }}
body={{
    projectFlow: {
      target: "personal",
      type: "onboarding",
      signUpForm: {
        fullName: true,
        fullNameStyle: "together",
        email: true,
        emailGateway: "mailgun",
        phone: true,
        phoneGateway: "sms",
        allowAdditionalFields: false,
        additionalFields: [],
        showPrivacyNotice: true,
        showTermsAndConditions: true
      }
    },
    projectFlowType: "onboarding"
  }}
/>

:::info Opções de formato do nome

-   **together** - Um único campo para o nome completo (ex.: "John Doe")
-   **separate** - Campos separados para nome e sobrenome

Escolha conforme os requisitos da sua região e a experiência desejada.
:::

---

## Etapa 3: verificação de documentos

Configure como os usuários verificarão seus documentos de identidade. Esta etapa é essencial para a conformidade KYC e a verificação de identidade.

### O que você vai configurar

-   **Exigência da etapa de documentos** - Se a verificação é obrigatória, opcional ou ignorada
-   **Limite de tentativas** - Número máximo de envios (1-5)
-   **Tipos de documento** - Quais documentos aceitar por país (identidade, passaporte, carteira de motorista)
-   **Métodos de verificação** - Como os documentos serão validados (leitura, envio ou ambos)
-   **Verificação avançada** - Verificações extras, como de informações, triagem ou antecedentes criminais

### Categorias de documentos

Para KYC pessoal, você pode configurar estes tipos de documento:

-   **government_id** - Documentos de identidade emitidos pelo governo
-   **passport** - Passaportes internacionais
-   **license** - Carteiras de motorista

### Example: Configure Document Verification

<CodeExamples
url="/projects/{id}"
method="PUT"
params={{ id: "64a1b2c3d4e5f6789012345" }}
body={{
    projectFlow: {
      target: "personal",
      type: "onboarding",
      steps: {
        document: "mandatory"
      },
      documents: {
        attemptLimit: 3,
        verificationMethods: ["scan", "upload"],
        documentTypes: [
          {
            country: "United States",
            configurations: [
              {
                active: true,
                documentCategory: "government_id",
                documentTemplates: []
              },
              {
                active: true,
                documentCategory: "license",
                documentTemplates: []
              }
            ]
          },
          {
            country: "Canada",
            configurations: [
              {
                active: true,
                documentCategory: "government_id",
                documentTemplates: []
              }
            ]
          }
        ],
        screening: false,
        informationVerification: false,
        criminalHistoryVerification: false
      }
    },
    projectFlowType: "onboarding"
  }}
/>

:::warning Tipos de documento por país
Cada país precisa ter pelo menos uma configuração de documento ativa quando a etapa não é ignorada. Configure os tipos conforme o uso em cada país. `"All"` em `allowedCountries` **não** cria automaticamente linhas de `documentTypes`: adicione um bloco de país por vez.
:::

:::info Catálogo vazio vs. configuração incompleta
Uma mensagem de catálogo vazio significa que não há modelos de prompt aprovados para aquele **país + categoria** (incluindo modelos globais `World`). Por exemplo, os **Estados Unidos** muitas vezes não têm modelos `government_id`, mas têm várias carteiras de motorista estaduais em `license`. Erros de configuração incompleta indicam uma linha com `country` vazio ou uma categoria ativa sem modelos válidos: escolha um país em cada linha e deixe inativas as categorias vazias.
:::

:::tip Idiomas e e-mails de OTP
Defina `defaultLanguage` no projeto (por exemplo `"es"`) para que novos usuários e e-mails de OTP usem esse idioma quando `language` for omitido. Ao criar um registro de aplicativo ou validação de e-mail pela API, você ainda pode enviar `language: "es"`. O SDK hospedado do SmartEnroll usa o idioma padrão do projeto e depois envia o idioma ativo da interface nas requisições de OTP. Personalizar os textos em espanhol no editor de modelos de e-mail apenas salva substituições.
:::

### Requisitos das etapas

-   **mandatory** - O usuário precisa concluir a verificação de documentos para prosseguir
-   **optional** - O usuário pode pular a verificação de documentos
-   **skip** - A verificação de documentos não faz parte do fluxo

---

## Etapa 4: prova de vida

Configure a verificação biométrica para garantir que o usuário esteja fisicamente presente no onboarding. Esta etapa usa reconhecimento facial e prova de vida para prevenir fraudes.

### O que você vai configurar

-   **Exigência da etapa de prova de vida** - Se a verificação biométrica é obrigatória, opcional ou ignorada
-   **Limite de tentativas** - Número máximo de tentativas de prova de vida (1-5)
-   **Pontuação de vivacidade** - Pontuação mínima para confirmar que o usuário está vivo (0.52 - 0.90)
-   **Pontuação de comparação** - Pontuação mínima para associar o rosto à foto do documento (`0.65`–`0.95`; padrão `0.85`). Retratos impressos (cédulas colombianas gastas e documentos parecidos de outros países) costumam pontuar menos contra uma selfie ao vivo; `0.65` é o mínimo da versão hospedada, se você aceitar mais risco de falsa aceitação.
-   **Modo de busca** - Equilíbrio entre velocidade e precisão (FAST ou ACCURATE)

### Example: Configure Liveness Detection

<CodeExamples
url="/projects/{id}"
method="PUT"
params={{ id: "64a1b2c3d4e5f6789012345" }}
body={{
    projectFlow: {
      target: "personal",
      type: "onboarding",
      steps: {
        liveness: "mandatory"
      },
      liveness: {
        attemptLimit: 3,
        minScore: 0.65,
        searchMinScore: 0.80,
        searchMode: "FAST"
      }
    },
    projectFlowType: "onboarding"
  }}
/>

:::tip Pontuações de prova de vida

-   **minScore (0.65 recomendado)** - Pontuações menores funcionam com câmeras de baixa qualidade, mas podem aumentar falsos positivos
-   **searchMinScore (0.80 recomendado)** - Pontuações maiores melhoram a comparação entre rosto e documento, mas exigem melhor qualidade de imagem

Comece com os valores recomendados e ajuste conforme seus requisitos de segurança e o retorno dos usuários.
:::

### Modos de busca

-   **FAST** - Otimizado para velocidade, adequado à maioria dos casos
-   **ACCURATE** - Mais lento, porém mais preciso, recomendado para aplicações de alta segurança

---

## Etapa 5: integrações

Conecte o projeto de KYC a sistemas externos, configure webhooks para notificações em tempo real e defina os redirecionamentos após o onboarding.

### O que você vai configurar

-   **URL de redirecionamento** - Para onde enviar o usuário após o onboarding (obrigatório)
-   **Webhook** - Endpoint que recebe eventos de onboarding em tempo real
-   **Integração de lista de bloqueio** - Conecte-se a bancos de dados externos para impedir cadastros
-   **Integração por API** - Vincule seu banco de clientes para validar dados

### Example: Configure Integrations

<CodeExamples
url="/projects/{id}"
method="PUT"
params={{ id: "64a1b2c3d4e5f6789012345" }}
body={{
    projectFlow: {
      target: "personal",
      type: "onboarding",
      integrations: {
        redirectUrl: "https://example.com/onboarding-complete",
        webhook: "64b2c3d4e5f678901234567",
        source: "NONE",
        strategy: "none",
        apiUrl: "",
        apiTestType: "email",
        apiTestValue: ""
      }
    },
    projectFlowType: "onboarding"
  }}
/>

:::info Integração de listas de bloqueio
A lista de bloqueio permite conectar um banco de dados externo. Usuários encontrados nele não poderão concluir o onboarding. Defina `source` como "API" ou "CSV" e configure os dados de conexão correspondentes.
:::

### Fontes de integração

-   **NONE** - Sem integração externa
-   **API** - Conecte-se a um endpoint de API RESTful
-   **CSV** - Envie um arquivo CSV (em breve)

### Estratégias de integração

-   **none** - Permite o cadastro de todos os usuários
-   **blacklist** - Impede o cadastro de usuários encontrados no banco de dados externo

---

## Etapa 6: personalização da interface do usuário

Personalize a aparência do onboarding com a identidade da sua marca. Esta etapa é opcional, mas recomendada para uma experiência consistente.

### O que você vai configurar

-   **Logo** - Logo da sua empresa (exibido no topo)
-   **Cor de fundo** - Cor de fundo principal
-   **Cor do botão** - Cor do botão principal
-   **Cor do texto do botão** - Cor do texto dos botões
-   **Cor do título** - Cor dos títulos e cabeçalhos
-   **Cor do texto** - Cor do texto do corpo
-   **Imagem** - Imagem de fundo ou decorativa
-   **Cor de fundo da imagem** - Cor de fundo da área da imagem

### Example: Configure Branding

<CodeExamples
url="/projects/{id}"
method="PUT"
params={{ id: "64a1b2c3d4e5f6789012345" }}
body={{
    branding: {
      backgroundColor: "#ffffff",
      buttonColor: "#2563eb",
      buttonTextColor: "#ffffff",
      titleColor: "#1e293b",
      textColor: "#475569",
      imageBackgroundColor: "#f1f5f9",
      logo: "https://example.com/logo.png",
      image: "https://example.com/background.jpg"
    }
  }}
/>

:::tip Diretrizes de cores

-   Use alto contraste entre texto e fundo para acessibilidade
-   Teste as cores no computador e no celular
-   Garanta que a cor dos botões se destaque do fundo
-   Considere o manual da sua marca ao escolher as cores
    :::

---

## Exemplo de projeto completo

Veja um exemplo completo de criação de um projeto de KYC totalmente configurado em uma única requisição:

<CodeExamples
url="/v3/projects"
method="POST"
body={{
    name: "Customer Onboarding - North America",
    allowedCountries: ["United States", "Canada"],
    contactEmail: "compliance@example.com",
    privacyUrl: "https://example.com/privacy",
    termsAndConditionsUrl: "https://example.com/terms",
    target: "personal",
    dataProtection: {
      name: "Jane Smith",
      email: "dpo@example.com",
      address: "123 Business Plaza",
      city: "New York",
      country: "United States",
      postalCode: "10001"
    },
    branding: {
      backgroundColor: "#ffffff",
      buttonColor: "#2563eb",
      buttonTextColor: "#ffffff",
      titleColor: "#1e293b",
      textColor: "#475569",
      imageBackgroundColor: "#f1f5f9",
      logo: "https://example.com/logo.png",
      image: ""
    },
    projectFlow: {
      target: "personal",
      type: "onboarding",
      status: "draft",
      version: 3,
      signUpForm: {
        fullName: true,
        fullNameStyle: "together",
        email: true,
        emailGateway: "mailgun",
        phone: true,
        phoneGateway: "sms",
        allowAdditionalFields: false,
        additionalFields: [],
        showPrivacyNotice: true,
        showTermsAndConditions: true
      },
      steps: {
        document: "mandatory",
        liveness: "mandatory"
      },
      documents: {
        attemptLimit: 3,
        verificationMethods: ["scan", "upload"],
        documentTypes: [
          {
            country: "United States",
            configurations: [
              {
                active: true,
                documentCategory: "government_id",
                documentTemplates: []
              }
            ]
          }
        ],
        screening: false,
        informationVerification: false,
        criminalHistoryVerification: false
      },
      liveness: {
        attemptLimit: 3,
        minScore: 0.65,
        searchMinScore: 0.80,
        searchMode: "FAST"
      },
      integrations: {
        redirectUrl: "https://example.com/onboarding-complete",
        webhook: null,
        source: "NONE",
        strategy: "none",
        apiUrl: "",
        apiTestType: "email",
        apiTestValue: ""
      }
    },
    projectFlowType: "onboarding"
  }}
/>

---

## Gestão do ciclo de vida do projeto

### Como ativar seu projeto

Depois de configurar todas as etapas, altere o status do projeto para publicá-lo:

<CodeExamples
url="/projects/{id}"
method="PUT"
params={{ id: "64a1b2c3d4e5f6789012345" }}
body={{
    status: "active",
    projectFlow: {
      status: "active"
    }
  }}
/>

### Valores de status do projeto

-   **draft** - O projeto está em configuração e inacessível aos usuários finais
-   **active** - O projeto está no ar e aceita cadastros
-   **paused** - O projeto está temporariamente desativado e não aceita novos cadastros

:::warning Antes de ativar
Confirme que todas as etapas obrigatórias estão configuradas e testadas antes de definir o status como "active". Os usuários não conseguirão concluir o onboarding se faltarem etapas ou houver erros de configuração.
:::

---

## Padrões de integração

### Configuração progressiva

Crie o projeto passo a passo, seguindo o fluxo da interface do SmartEnroll:

1. **Crie** o projeto com as informações básicas
2. **Configure** os campos do formulário de cadastro
3. **Configure** a verificação de documentos
4. **Ative** a prova de vida
5. **Conecte** integrações e webhooks
6. **Personalize** a marca e a aparência
7. **Ative** o projeto

Essa abordagem facilita o tratamento de erros e a validação em cada etapa.

### Configuração em uma única requisição

Crie um projeto completo em uma chamada se já tiver toda a configuração pronta. Ideal para:

-   Criação automatizada de projetos
-   Implantações baseadas em modelos
-   Migração de outros sistemas

:::tip Boa prática
Use a abordagem progressiva ao criar projetos manualmente ou por uma interface. Use a requisição única para automação e modelos.
:::

---

## Suporte

Para suporte técnico e ajuda com a documentação da API:

-   **Documentação**: acesse nosso [portal do desenvolvedor](https://docs.verifik.co)
-   **Suporte**: fale com nossa equipe de suporte
-   **Status**: consulte nossa [página de status da API](https://ai.verifik.co/smart-monitor/status-check)

:::tip Como obter ajuda
Ao falar com o suporte, informe o ID do projeto, o endpoint e os detalhes da requisição e da resposta para agilizar o atendimento.
:::

:::warning Importante
Sempre teste bem a integração no ambiente de desenvolvimento antes de colocá-la em produção.
:::
