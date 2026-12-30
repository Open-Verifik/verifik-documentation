---
id: smartenroll
title: "SmartEnroll"
description: "Uma solução sem código para um onboarding de usuários seguro e simples"
slug: /smartenroll
---

import { Mail, Phone, ScanFace, FileText, Database, Palette } from 'lucide-react';

# SmartEnroll

O **SmartEnroll** é uma solução sem código para um onboarding de usuários seguro e simples. A plataforma permite reunir verificação de e-mail, telefone e biometria, validação de documentos, triagem de AML, detecção de adulteração e mais em um único fluxo com a sua marca, sem desenvolver interfaces complexas.

:::tip Hospedado vs. auto-hospedado
Use este guia para configurar um **fluxo hospedado do SmartEnroll** no [Smart-Agent](https://ai.verifik.co/smart-enroll/projects). Precisa de controle total do backend ou de interface própria? Veja o [guia complementar da API do SmartEnroll](/verifik-pt/smartenroll/smartenroll-api-companion) e o [SmartEnroll auto-hospedado](/verifik-pt/smart-enroll-self-hosted).
:::

## Visão geral

O SmartEnroll é uma solução completa de KYC (Know Your Customer) que simplifica o onboarding e mantém os mais altos padrões de segurança. A plataforma oferece um conjunto completo de ferramentas, incluindo **vivacidade de documentos** na etapa 2 e credenciais biométricas de conhecimento zero **HumanID (HumanAuthn)**, personalizáveis pelo painel, API REST ou [Verifik MCP](/verifik-pt/ai/mcp).

:::info O HumanID (HumanAuthn) agora faz parte do SmartEnroll
O **HumanAuthn** agora está integrado aos ProjectFlows do SmartEnroll (`projectFlow.humanAuthn`, `projectFlow.liveness.kycType` e `projectFlow.storage.provider: "ipfs" | "cloud" | "none"`). Quando ativado, concluir um fluxo do SmartEnroll gera automaticamente uma credencial **HumanID** que preserva a privacidade (vinculada a `AppRegistration.zelfKey` e emitida em `onboarding_app_registration_completed`), sem um fluxo de produto separado.
:::

:::tip Etapa 2: vivacidade automática de documentos
Ative `projectFlow.documents.documentLiveness` para executar automaticamente, durante a captura, a detecção de ataques de apresentação em 4 análises (reprodução em tela, cópia impressa, troca de retrato e manipulação digital). Falhas emitem `onboarding_document_liveness_failed` antes de retornar HTTP `409 document_liveness_failed`; aprovações anexam o resumo `documentLiveness` ao registro `DocumentValidation`.
:::

## Principais recursos

<div className="row">
  <div className="col col--4">
    <div className="card">
      <div className="card__header">
        <h3><Mail size={20} style={{display: 'inline', marginRight: '8px'}} />Email Verification</h3>
      </div>
      <div className="card__body">
        <p>Validate email addresses with OTP verification to ensure authentic user registration.</p>
      </div>
    </div>
  </div>
  <div className="col col--4">
    <div className="card">
      <div className="card__header">
        <h3><Phone size={20} style={{display: 'inline', marginRight: '8px'}} />Phone Verification</h3>
      </div>
      <div className="card__body">
        <p>Verify phone numbers via SMS and WhatsApp for secure user authentication.</p>
      </div>
    </div>
  </div>
  <div className="col col--4">
    <div className="card">
      <div className="card__header">
        <h3><ScanFace size={20} style={{display: 'inline', marginRight: '8px'}} />Biometric Verification</h3>
      </div>
      <div className="card__body">
        <p>Advanced facial recognition and liveness detection for secure identity verification.</p>
      </div>
    </div>
  </div>
</div>

<div className="row">
  <div className="col col--4">
    <div className="card">
      <div className="card__header">
        <h3><FileText size={20} style={{display: 'inline', marginRight: '8px'}} />Document Scanning &amp; Liveness</h3>
      </div>
      <div className="card__body">
        <p>Scan government-issued documents and detect screen replays, printed copies, portrait swaps, and digital edits with <a href="/verifik-pt/resources/document-liveness">Document Liveness</a>.</p>
      </div>
    </div>
  </div>
  <div className="col col--4">
    <div className="card">
      <div className="card__header">
        <h3><Database size={20} style={{display: 'inline', marginRight: '8px'}} />Database Screening</h3>
      </div>
      <div className="card__body">
        <p>Comprehensive background checks against government databases and blacklists.</p>
      </div>
    </div>
  </div>
  <div className="col col--4">
    <div className="card">
      <div className="card__header">
        <h3><Palette size={20} style={{display: 'inline', marginRight: '8px'}} />Custom Branding</h3>
      </div>
      <div className="card__body">
        <p>Fully customizable interface to match your brand identity and requirements.</p>
      </div>
    </div>
  </div>
</div>

---

## Guia de configuração

Siga estas 7 etapas para configurar seu projeto SmartEnroll:

### 1. Configuração básica

<img src="/img/smartenroll/smart-enroll-basic-setup.png" alt="Configuração básica" />

#### Informações do projeto

Esta seção reúne as configurações principais do projeto. Cada campo tem uma finalidade:

-   **Nome do projeto**: campo obrigatório. Será usado em todas as referências ao projeto no ecossistema da Verifik.
-   **Países permitidos**: países em que o KYC se aplica. Escolha países específicos ou **All** (mundo todo) para permitir todos. Essa lista é separada da aceitação de documentos (configurada na etapa de documentos).
-   **E-mail**: endereço associado ao projeto, usado para toda a correspondência sobre ele.
-   **Política de privacidade (URL)**: campo obrigatório com o link para sua política de privacidade, para cumprir as leis locais e internacionais de proteção de dados.
-   **Termos e condições (URL)**: link para seus termos e condições, mostrados aos usuários finais durante o KYC.

#### Contato do encarregado de proteção de dados (DPO):

-   **Nome do responsável**: representante legal do projeto ou encarregado de proteção de dados designado.
-   **E-mail**: endereço da pessoa responsável pela proteção de dados e conformidade.
-   **Endereço**: endereço principal (opcional).
-   **País, cidade, CEP**: localização do encarregado de proteção de dados, que pode ser exigida por reguladores.

:::tip Observação importante
Essa fase garante que a parte legal e as configurações básicas estejam alinhadas antes da próxima etapa.
:::

---

### 2. Formulário de cadastro

<img src="/img/smartenroll/smart-enroll-signup.png" alt="Configuração do formulário de cadastro" />

Nesta etapa, configure os campos que deseja coletar dos usuários finais no cadastro.

-   **Nome completo**: a coleta do nome é flexível. Escolha entre:
    -   Nome e sobrenome juntos (um único campo).
    -   Nome e sobrenome separados (dois campos distintos).
-   **E-mail**: escolha se deseja validar o endereço com "Validate" ou "Don't validate".
-   **Telefone**: escolha como será a verificação:
    -   WhatsApp
    -   SMS
    -   Ambos (WhatsApp e SMS)
    -   Não validar (pular a verificação de telefone).
-   **Mostrar termos e condições**: exibe ou não esse texto no cadastro.
-   **Mostrar políticas de privacidade**: da mesma forma, exibe as políticas no cadastro.
-   **Função e empresa**: campos opcionais, ativados ou não conforme a necessidade do negócio.

:::tip Observação importante
Esta etapa dá flexibilidade na coleta de dados e garante que os acordos necessários (termos e política de privacidade) sejam mostrados ao usuário.
:::

---

### 3. Leitura de documentos

<img src="/img/smartenroll/smart-enroll-documents.png" alt="Configuração da leitura de documentos" />

Nesta etapa, configure a verificação de documentos para validar a identidade.

-   **Documentos válidos**: a plataforma lê e verifica vários documentos oficiais. Escolha quais são aceitos no seu KYC. As opções costumam incluir:
    -   Documento de identidade oficial
    -   Passaporte
    -   Carteira de motorista
-   **Limite de tentativas**: define quantas leituras com falha são permitidas antes do bloqueio, de 3 a 10. Isso é essencial para controlar fraudes e usar bem os recursos.

<img src="/img/smartenroll/smart-enroll-documents-verification-methods.png" alt="Métodos de verificação de documentos" />

-   **Métodos de verificação de identidade**:
    -   **Opção 1**: enviar uma cópia digital do documento de identidade.
    -   **Opção 2**: usar a câmera para ler o documento físico com verificação em tempo real.
-   **Triagem em bases de dados**: verificações adicionais podem ser feitas em bases de dados governamentais. Você pode adicionar:
    -   **Verificação em fontes oficiais**: compara as informações extraídas com registros oficiais para confirmar a autenticidade do documento.
    -   **Consulta de antecedentes criminais**: consulta bancos de dados para saber se a pessoa tem antecedentes.

:::tip Observação importante
Aqui são definidos os métodos para autenticar documentos, com uma camada extra de segurança por verificações externas.
:::

:::info Países permitidos x países dos documentos
Os **países permitidos** (Basic setup) controlam quem pode se cadastrar. Os **países dos documentos** (esta etapa) controlam quais países e categorias de documento você aceita. Não há opção única que crie a configuração para todos os países: adicione um de cada vez e ative só as categorias com modelos no catálogo.
:::

:::warning O catálogo vazio vale por categoria
“"No documents found for this country in the catalog" se refere a uma **categoria específica** (Government ID, License ou Passport), não necessariamente ao país todo. Por exemplo, os **Estados Unidos** podem não ter modelos de Government ID, mas ter várias **carteiras de motorista estaduais** em **License**. Deixe inativas as categorias vazias e ative License (ou Passport) quando os modelos aparecerem. Se uma linha estiver incompleta ou sem país, o formulário bloqueia o salvamento até você escolher um país e manter ao menos uma categoria ativa válida.
:::

---

### 4. Registro biométrico

<img src="/img/smartenroll/smart-enroll-liveness.png" alt="Configuração do registro biométrico" />

**Registro biométrico:** parte biométrica do fluxo, em que o rosto do usuário é verificado para confirmar sua presença durante o onboarding.

-   **Limite de tentativas**: quantas vezes o usuário pode falhar na prova de vida antes de ser bloqueado, de 3 a 10.
-   **Pontuação de vivacidade:** personalize o limite da prova de vida. Ele define o rigor ao verificar que a biometria vem de uma pessoa real, e não de imagem estática ou vídeo. A recomendação padrão é 50%, que funciona bem na maioria dos dispositivos.
-   **Pontuação de comparação:** define a precisão da comparação (1:1) entre o rosto e o documento. Quanto maior, mais rígido o critério. O valor padrão e recomendado na versão hospedada é **85% (`0.85`)**. O SmartEnroll hospedado aceita **`0.65`–`0.95`**; a API direta de reconhecimento facial aceita **`0.67`–`0.95`**. Retratos impressos costumam estar desbotados, riscados ou em baixa resolução: algumas cédulas colombianas são especialmente ruins, e o mesmo ocorre em outros países. Selfie ao vivo contra foto impressa pontua menos que duas imagens ao vivo. Reduzir para perto de **65% (`0.65`)** diminui rejeições indevidas de usuários com fotos ruins, mas aumenta o risco de falsa aceitação. Mantenha `0.85`, a menos que usuários reais estejam falhando.

:::warning Aviso de segurança
Pontuações mais altas dão mais segurança, mas podem aumentar as falsas rejeições. Teste com seus usuários para achar o equilíbrio. O `cropFace` no servidor não é aceito nas APIs de comparação facial: envie imagens focadas no rosto ou recorte no cliente.
:::

Para ler as pontuações por código após o cadastro (populates, webhooks, limites), veja o [guia complementar da API do SmartEnroll](/verifik-pt/smartenroll/smartenroll-api-companion).

---

### 5. Conectar base de dados

Esta etapa integra seu KYC a bancos de dados externos ou a listas em CSV, como listas de bloqueio. Ela se adapta ao tamanho, tipo e frequência de atualização dos seus dados.

#### Gestão da lista de bloqueio: enviar CSV ou conectar por API

##### 1. Enviar uma lista de bloqueio (CSV)

<img src="/img/smartenroll/csv-blacklist.png" alt="Envio de lista de bloqueio em CSV" />

-   **Quando usar CSV**:

    -   **Listas estáticas ou pequenas**: ideal para uma lista menor que raramente muda, como algumas centenas de fraudadores conhecidos ou entidades bloqueadas.
    -   **Sem banco de dados ou sistema simples**: se a organização não tem um banco dinâmico ou prefere evitar a integração, o CSV é uma alternativa fácil, útil para pequenas empresas ou com poucos recursos técnicos.
    -   **Manutenção offline**: onde a internet é limitada ou as listas são controladas à mão (Excel, por exemplo), o CSV permite atualizações periódicas sem precisar de conexão permanente.

-   **Como funciona**:

    -   É possível enviar um arquivo CSV com até **500 registros por carga**. Eles representam as pessoas ou entidades que você quer bloquear.
    -   Depois do envio, a plataforma usa a lista para **restringir o acesso** de quem estiver nela, impedindo a conclusão do KYC.

-   **Principais benefícios**:
    -   **Simplicidade**: sem configurar API nem manter um banco sempre atualizado. Envie CSVs quando precisar.
    -   **Baixa manutenção**: adequado a quem não espera mudanças frequentes na lista.
    -   **Econômico**: não exige infraestrutura nem serviços extras para gerir bancos dinâmicos.

##### 2. Conectar por API: gestão dinâmica da lista de bloqueio

<img src="/img/smartenroll/api-blacklist.png" alt="Conexão de lista de bloqueio por API" />

-   **Quando usar API**:

    -   **Listas dinâmicas e atualizadas com frequência**: ideal para listas grandes que mudam o tempo todo, com alto volume de clientes ou sincronização automática com sistemas de terceiros.
    -   **Banco de dados centralizado**: para quem já tem um banco centralizado, a API aplica os dados em tempo real durante o KYC.
    -   **Várias fontes**: se a lista reúne várias fontes externas, a API integra esses sistemas com facilidade.

-   **Como funciona**:

    -   Você informa um **endpoint de API** que o sistema usa para buscar a lista de bloqueio.
    -   A cada tentativa de cadastro ou KYC, o sistema consulta a API para saber se a pessoa está na lista.
    -   Qualquer mudança na lista (inclusões ou remoções) vale imediatamente no KYC, sem intervenção manual.

-   **Principais benefícios**:
    -   **Atualização em tempo real**: sua lista está sempre atualizada e reflete mudanças assim que acontecem.
    -   **Eficiência**: em listas grandes ou que mudam muito, a API reduz trabalho manual e possíveis erros.
    -   **Escalabilidade**: conforme o negócio cresce, a API comporta mais dados e se integra a outros sistemas, ideal para ambientes complexos.

#### Integrações

<img src="/img/smartenroll/smart-enroll-integrations.png" alt="Configuração das conexões do projeto" />

**Integração de webhook:**

-   Você também pode configurar um **webhook** para ser avisado a cada novo registro ou quando alguém da lista tentar acessar o sistema, reforçando os alertas e o monitoramento em tempo real.

**URL de redirecionamento:**

-   Após o KYC, o usuário é redirecionado para uma URL que você configura conforme seu fluxo (painel, outras ações ou só uma página de agradecimento).

---

### 6. Personalizar o estilo

<img src="/img/smartenroll/smart-enroll-user-interface.png" alt="Personalização de estilo" />

Esta seção permite personalizar todos os elementos visuais do fluxo de KYC:

-   **Logo**: envie o logo da empresa, exibido durante todo o KYC.
-   **Imagem**: envie outras imagens para uma experiência mais personalizada.
-   **Cores**: escolha um esquema de cores da sua marca. As opções incluem:
    -   Cor do título
    -   Cor do texto
    -   Cor do botão
    -   Cor de fundo
    -   Cor de fundo direita (para componentes específicos).
-   **Visual da verificação**: escolha o design das páginas. O mais novo é o **Pass**, que calcula as outras cores a partir da cor do botão. Veja [as telas](/verifik-pt/smartenroll/new-screens).

:::tip Observação importante
A personalização alinha o aplicativo cliente da Verifik às diretrizes da sua marca.
:::

---

### 7. Convidar sua equipe

<img src="/img/smartenroll/smart-enroll-invite-members.png" alt="Convite de colaboradores" />

-   **Membros do projeto**: convide pessoas da equipe para colaborar. Cada uma pode receber uma função, como "editor", com permissões específicas no projeto.
-   **Convidar membros**: busque e convide novos membros do seu espaço de trabalho.

:::tip Observação importante
Esse recurso facilita a colaboração e a gestão de funções no projeto.
:::

---

## Idioma e e-mails

### Idioma da interface do usuário cadastrado

Em **Basic setup**, defina **Default language** no projeto (por exemplo, espanhol). Novos usuários que ainda não escolheram um idioma abrem o SmartEnroll / SmartAccess nele. É possível trocar a qualquer momento no **seletor de idioma**; a escolha fica salva no navegador.

Priority: saved browser preference → project default language → browser locale → English.

### Idioma do OTP / e-mails da Verifik

Escolher **Español** (ou outro idioma) no editor de modelos de e-mail permite **personalizar os textos daquele idioma**. Isso, por si só, **não** faz todos os e-mails saírem em espanhol.

Os e-mails de OTP em produção usam:

1. O `language` da sessão do usuário ou da requisição à API (o SDK envia o idioma ativo da interface), ou
2. O **Default language** do projeto quando `language` é omitido, ou
3. `en` como último recurso.

Há textos padrão em espanhol quando o idioma resolvido é `es`; personalizá-los na aba Español é opcional. Use **Send Test** nessa aba para ver uma prévia; isso, sozinho, não muda o idioma de envio em produção.

:::note Idioma da conta do cliente
Mudar o idioma da conta do cliente na administração da Verifik **não** altera o idioma dos e-mails de OTP do SmartEnroll.
:::

---

## Retomar um cadastro incompleto

Se o usuário começar o SmartEnroll hospedado e sair antes do fim, guarde o `_id` do App Registration e depois chame `POST /v2/app-registrations/{id}/resend-link`. Redirecione para `data.link`. Não reutilize um token de criação expirado nem envie o formulário de novo com o mesmo e-mail: isso mostra **already registered**.

Guia completo: [Retomar um cadastro incompleto](/verifik-pt/smartenroll/resume). API: [Reenviar um link de App Registration](/verifik-pt/resources/app-registrations/resend-an-app-registration-link).

---

## Boas práticas

### Recomendações de segurança

1. **Defina limites adequados**: ajuste as tentativas conforme suas exigências de segurança e experiência do usuário.
2. **Use as pontuações recomendadas**: comece por elas e ajuste conforme seus testes.
3. **Atualize as listas de bloqueio**: mantenha-as em dia para preservar a eficácia.
4. **Monitore os alertas de webhook**: acompanhe as notificações para responder rápido a eventos de segurança.

### Dicas de experiência do usuário

1. **Dê instruções claras**: informe quais documentos são aceitos.
2. **Otimize para celular**: garanta que o fluxo funcione bem no celular, onde muitos usuários fazem o onboarding.
3. **Mantenha a consistência da marca**: use a personalização em todo o processo.
4. **Teste bem**: teste o fluxo completo com diferentes cenários antes de publicar.

### Considerações de conformidade

1. **Proteção de dados**: garanta que sua política de privacidade e seus termos sejam completos e sigam as leis locais.
2. **Documentação**: guarde registros da configuração do KYC para auditoria.
3. **Revisões regulares**: revise e atualize o KYC periodicamente para manter a conformidade.

---

## Suporte

Para suporte técnico e ajuda na implementação, fale com nossa equipe de suporte ou visite o portal do desenvolvedor.

:::tip Dica
Comece pela configuração básica e adicione etapas de verificação aos poucos, conforme se familiarizar com a plataforma.
:::

:::warning Importante
Sempre teste bem o fluxo de KYC em um ambiente sandbox antes de colocá-lo em produção.
:::
