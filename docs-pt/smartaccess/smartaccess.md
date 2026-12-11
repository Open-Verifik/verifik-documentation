---
id: smartaccess
title: SmartAccess
description: Uma solução sem código para gerenciar o acesso à sua plataforma com segurança e eficiência
slug: /smartaccess
---

# SmartAccess

O **SmartAccess** é uma solução sem código projetada para oferecer logins sem senha seguros e fluidos para seus usuários. A plataforma permite que empresas disponibilizem diversos métodos de autenticação — incluindo verificação por e-mail, telefone e biometria — garantindo uma experiência segura e intuitiva. Com o SmartAccess, sua equipe integra esses métodos de autenticação facilmente, sem precisar desenvolver infraestrutura ou códigos complexos.

<img src="/img/smartaccess/smartaccess-overview.png" alt="Visão geral do SmartAccess" />

## Principais recursos

### 1. Autenticação sem senha

O SmartAccess oferece múltiplos métodos de autenticação sem senha para elevar a segurança e a experiência do usuário:

* **Verificação por e-mail:** Após o usuário informar o endereço de e-mail, uma senha de uso único (OTP) é enviada para o provedor de e-mail para autenticar o usuário final.
* **Verificação por telefone:** Após informar o número de telefone, um código OTP é enviado via SMS ou WhatsApp para autenticar o usuário final.
* **Passkeys FIDO2 / WebAuthn:** Autenticação respaldada por hardware com Face ID, Touch ID, Windows Hello e chaves de segurança (`acr: "aal2"`).
* **Magic Links reais:** Links criptográficos de uso único enviados por e-mail para login, com vinculação opcional ao mesmo navegador via cookie e TTL configurável.
* **MFA TOTP RFC 6238:** Segundo fator opcional ou obrigatório com aplicativo autenticador (Google Authenticator, 1Password, Authy), acompanhado de 10 códigos de recuperação de uso único e redefinição de MFA pelo operador.
* **Autenticação biométrica:** Combinando reconhecimento facial (FR) e detecção de prova de vida (LD), os usuários comprovam sua identidade e humanidade com segurança.

### Motor de autenticação baseado em padrões e guias para desenvolvedores

O SmartAccess já vem com uma camada completa de identidade baseada em padrões e SDKs modulares prontos para uso:

* **[SDKs do SmartAccess (`@verifik/access*`)](/verifik-pt/access/sdks/):** Pacotes oficiais para [Core JS/TS (`/access/sdks/core`)](/verifik-pt/access/sdks/core/), [React (`/access/sdks/react`)](/verifik-pt/access/sdks/react/), [Next.js (`/access/sdks/nextjs`)](/verifik-pt/access/sdks/nextjs/) e [Angular (`/access/sdks/angular`)](/verifik-pt/access/sdks/angular/).
* **[Assistente de configuração no Console e Playground](/verifik-pt/access/console-setup-and-playground/):** Comece em menos de 30 segundos com campos de DPO opcionais, testes em um clique com `/smart-access-callback`, Playground de Step-Up e Inspetor de Registros de Login expandido.
* **[Provedor OAuth 2.0 / OIDC e JWKS ES256](/verifik-pt/access/oidc-and-jwks/):** Descoberta padrão (`/.well-known/openid-configuration`), chaves ES256 rotativas (`/.well-known/jwks.json`), Authorization Code + PKCE (`S256`) e rotação de refresh tokens com detecção automática de reutilização.
* **[Passkeys, Magic Links e MFA TOTP](/verifik-pt/access/passkeys-magic-links-mfa/):** APIs completas para passkeys WebAuthn, magic links e exigência de MFA TOTP AAL2.
* **[Portal de Segurança hospedado e APIs de autoatendimento](/verifik-pt/access/security-portal/):** Portal `/account/security` para que usuários finais gerenciem sessões, passkeys e MFA TOTP por conta própria.
* **[API GA de Autenticação Step-Up](/verifik-pt/access/step-up-authentication/)** e **[Métodos de verificação Step-Up](/verifik-pt/access/step-up-methods/):** Desafios AAL2 vinculados à ação em 5 fatores (`passkey`, `totp`, `face_liveness`, `human_id`, `kyc`).
* **[Diretório unificado de usuários, sessões e webhooks assinados](/verifik-pt/access/users-sessions-webhooks/):** Diretório por projeto com bloqueio/desbloqueio e exclusão LGPD/GDPR, políticas configuráveis de sessão e webhooks `auth.*` assinados com HMAC-SHA256.

### 2. Configuração flexível

O SmartAccess permite configurar o fluxo de autenticação conforme a necessidade do seu negócio. Defina as pontuações mínimas de prova de vida e busca para verificação biométrica, escolha entre opções de busca rápida ou precisa e incentive os usuários finais a cadastrar a **Autenticação Biométrica** para tornar os acessos seguintes ainda mais ágeis.

### 3. Integração com banco de dados

Conectar sua base de clientes atual ao SmartAccess é direto: integre via API ou importe registros de clientes por arquivos CSV. A plataforma também disponibiliza um recurso de teste para validar se a conexão com sua API está configurada corretamente.

### 4. Opções de personalização

O SmartAccess oferece personalização visual completa para refletir a identidade da sua marca:

* **Envio de logotipo e imagens:** Personalize o projeto adicionando o logotipo da sua empresa e imagens contextuais.
* **Personalização de cores:** Ajuste a paleta de cores da interface de autenticação para manter total consistência visual com o seu produto.

### 5. Gestão de equipe

O SmartAccess inclui um sistema simples e eficaz de gestão de equipe, permitindo que proprietários do projeto convidem membros e atribuam funções dentro da plataforma, garantindo que cada pessoa tenha exatamente o nível de acesso necessário.

### 6. Pré-visualização em tempo real

Você pode pré-visualizar exatamente como a jornada de autenticação aparecerá para os usuários finais antes de publicar, assegurando que todas as configurações e ajustes visuais atendam às expectativas.

## Primeiros passos

### 1. Configuração básica

<img src="/img/smartaccess/basic-configuration.png" alt="Configuração básica" />

Na etapa **Configuração básica**, você define a base do seu projeto SmartAccess com as informações essenciais de operação e conformidade:

* **Nome do projeto:** Escolha um nome único e descritivo para identificar e gerenciar seus projetos facilmente, especialmente se operar múltiplos fluxos no SmartAccess.
* **Países permitidos:** Defina quais países o projeto atenderá, adequando os serviços de autenticação às regiões onde seus usuários estão localizados e às regulamentações locais.
* **Informações de contato (opcional):** Abra a seção recolhível **Compliance / DPO (Optional)** caso queira preencher nome, e-mail e endereço do Encarregado pelo Tratamento de Dados Pessoais (DPO). Os campos de DPO são opcionais em novos projetos para que você conclua a Etapa 0 em menos de 30 segundos e adicione detalhes de conformidade depois.
* **URLs de Política de Privacidade e Termos de Uso:** Vincule suas URLs vigentes para informar com clareza como os dados são tratados e sob quais condições o serviço é prestado. Você pode atualizar esses links a qualquer momento.

Essa configuração inicial garante que todas as etapas seguintes fiquem alinhadas às necessidades do produto e às exigências regulatórias.

### 2. Configurar métodos de login

<img src="/img/smartaccess/login-methods.png" alt="Configurar métodos de login" />

Na etapa **Métodos de login**, você define como os usuários se autenticarão. O SmartAccess disponibiliza um conjunto completo de opções configuráveis:

* **Verificação por e-mail:** Ative ou desative o OTP por e-mail e personalize templates por idioma (textos, cores ou HTML customizado) com a identidade da sua marca.
* **Verificação por telefone:** O SmartAccess oferece verificação por SMS e WhatsApp. Selecione SMS, WhatsApp ou ambos conforme seu público, com fallback automático de WhatsApp para SMS quando habilitado no projeto.
* **HumanID Zero-Knowledge / HumanAuthn:** Ative **HumanAuthn (Zero-Knowledge HumanID)** diretamente na grade unificada de Métodos de Login (`loginSettings.allowDirectHumanIdInput`) ou vincule um projeto HumanAuthn para autenticar usuários com verificação facial criptográfica 1:1 sem armazenar templates biométricos centrais (compatível com modos `cloud`, `ipfs` ou QR/prova sem armazenamento `none`).
* **Step-Up biométrico:** Habilite `requireBiometricStepUp` para exigir verificação facial de prova de vida após o OTP de e-mail ou telefone antes de liberar uma sessão completa.
* **Projetos SmartEnroll KYC/KYB vinculados:** Resolva identidades diretamente a partir de cadastros ou verificações empresariais concluídas em projetos SmartEnroll vinculados.

#### Autenticação biométrica

<img src="/img/smartaccess/biometric-authentication.png" alt="Autenticação biométrica" />

* **Autenticação biométrica:** Os recursos biométricos permitem que usuários façam login usando reconhecimento facial, com controle granular sobre os critérios:
  * **Pontuação de prova de vida (Liveness Score):** Define o rigor com que o sistema confirma que a captura vem de uma pessoa real ao vivo, e não de uma foto ou vídeo.
  * **Pontuação de busca (Search Score):** Define a precisão exigida nos critérios de busca (1:N) do reconhecimento facial. Pontuações mais altas elevam a segurança e exigem maior semelhança para liberar o acesso. A pontuação recomendada para melhor equilíbrio é `85%`.

<img src="/img/smartaccess/biometric-scores.png" alt="Configuração de pontuações biométricas" />

O SmartAccess também conta com a opção **Recomendar cadastro facial** sempre que um usuário acessar o projeto sem biometria cadastrada, incentivando a adoção do método mais seguro.

### 3. Conectar ao seu banco de dados

<img src="/img/smartaccess/connect-database.png" alt="Conectar ao seu banco de dados" />

A etapa **Conectar banco de dados** integra o SmartAccess aos dados de usuários já existentes na sua operação, com flexibilidade para diferentes fontes:

* **Integração via API:** Conecte seu banco de clientes ao SmartAccess fornecendo a URL da API e o tipo de dado a consultar (por exemplo, e-mail ou telefone). O recurso de teste integrado permite simular consultas para confirmar que a API responde corretamente em produção.
* **Importação de CSV:** Se preferir, envie dados de clientes em massa por arquivos CSV — ideal para migrações de sistemas legados ou equipes sem uma API pronta. Após o upload, o sistema processa o arquivo e torna os registros imediatamente disponíveis para autenticação.

<img src="/img/smartaccess/csv-template.png" alt="Download do modelo CSV" />

**Baixar/enviar modelo.** Após baixar o modelo, preencha o arquivo CSV seguindo os critérios indicados, faça o upload e realize ajustes finais.

<img src="/img/smartaccess/csv-upload.png" alt="Processo de upload de CSV" />

<img src="/img/smartaccess/csv-data.png" alt="Processamento de dados CSV" />

* **Configuração de webhooks:** Defina um webhook para comunicação em tempo real entre o SmartAccess e seu backend, escolhendo os eventos a monitorar (como logins bem-sucedidos e tentativas com falha) e conectando-o ao seu sistema de alertas.

<img src="/img/smartaccess/webhook-configuration.png" alt="Configuração de webhook" />

* **URL de redirecionamento e Test Callback em um clique:** Configure a URL de redirecionamento (e URIs de redirecionamento OAuth) para levar o usuário de volta ao seu app após o login. Para testar instantaneamente, clique em **Use Verifik Test Callback** para preencher `${origin}/smart-access-callback` (por exemplo, `https://verifik.app/smart-access-callback`) em um clique.

<img src="/img/smartaccess/redirect-url.png" alt="Configuração de URL de redirecionamento" />

### 4. Personalizar a interface

Na etapa **Personalizar**, você ajusta a aparência do projeto SmartAccess para alinhá-la à sua marca:

* **Envio de logotipo:** Envie o logotipo da sua empresa para exibi-lo com destaque nas páginas voltadas ao usuário final.

<img src="/img/smartaccess/logo-upload.png" alt="Envio de logotipo" />

* **Personalização de imagens:** Adicione imagens complementares para enriquecer o contexto visual das páginas de autenticação.

<img src="/img/smartaccess/image-customization.png" alt="Personalização de imagens" />

* **Esquema de cores e presets visuais:** Ajuste logotipo, imagem de capa, fundo, botões, títulos e textos com códigos HEX personalizados e escolha entre 6 presets visuais hospedados (`a`–`f`).

<img src="/img/smartaccess/color-scheme.png" alt="Personalização de esquema de cores" />

Assim, seu fluxo de acesso combina segurança e consistência visual com o restante da sua marca.

### 5. Gestão de equipe

Na etapa **Gestão de equipe**, você controla quem pode acessar e administrar o projeto:

* **Convidar membros:** Convide colaboradores atribuindo perfis como Admin, Viewer ou Editor, cada um com permissões específicas.
* **Gerenciar funções:** Controle com precisão quem apenas acompanha métricas e quem pode alterar configurações e integrações.
* **Propriedade do projeto:** Defina o proprietário com controle máximo sobre membros e ajustes estruturais do projeto.

<img src="/img/smartaccess/team-management.png" alt="Gestão de equipe" />

### 6. Finalizar e publicar

Na etapa **Finalizar e publicar**, você revisa o resultado completo antes de colocar o projeto no ar:

* **Pré-visualização do projeto:** Percorra toda a jornada de autenticação exatamente como o usuário final a verá para identificar ajustes finais.
* **Publicação:** Quando tudo estiver pronto, clique em **Publish** para ativar o projeto imediatamente. Se precisar fazer alterações depois, você pode despublicar o projeto a qualquer momento.
