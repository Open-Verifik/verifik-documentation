# Visão geral do HumanAuthn

> Introdução ao HumanAuthn: uma primitiva de autenticação revolucionária que combina biometria + criptografia + aleatoriedade
> Canonical docs: https://docs.verifik.co/verifik-pt/biometrics/humanauthn/

HumanAuthn representa um avanço em relação a padrões de autenticação como o WebAuthn, criado pela FIDO Alliance.

Como o nome sugere, HumanAuthn depende da presença humana, uma abordagem revolucionária em relação ao antigo padrão de raiz de confiança em hardware, que autentica usuários verificando o dispositivo previamente cadastrado.

HumanAuthn é tanto uma primitiva de autenticação quanto uma primitiva criptográfica que combina biometria + criptografia + aleatoriedade (entropia armazenada). Ela permite criar IDs e estruturas de dados que preservam a privacidade e funcionam como credenciais verificáveis. Em vez de armazenar templates biométricos, vetores de características ou chaves, HumanAuthn usa entropia aleatória armazenada e operações criptográficas condicionadas ao rosto para realizar a autenticação.

Uma propriedade central do HumanAuthn é a **divulgação de conhecimento zero no nível do sistema**: o sistema não revela nenhuma informação biométrica além de um resultado de autenticação binário. Trata-se de uma propriedade do sistema, não de uma primitiva criptográfica de prova de conhecimento zero. Assim, os usuários podem ser autenticados por reconhecimento facial sem que seus dados biométricos sejam armazenados, reconstruídos ou expostos a verificadores.

---

| Camada | FIDO Alliance | Verifik |
| --- | --- | --- |
| Framework | Framework FIDO | Framework proprietário |
| Primitiva | WebAuthn | HumanAuthn |
| Tipo de primitiva | Autenticação | Autenticação + criptografia |
| Implementações | PassKeys | smartENROLL smartACCESS Access Control |
| Produto para o consumidor | Produtos baseados em Passkeys (integrações Apple, Google, Microsoft) | Produtos baseados nas implementações da Verifik |

---

## Diferenças entre WebAuthn e HumanAuthn

### WebAuthn

-   O usuário comprova a posse de um **dispositivo, onde fica a chave privada**
-   A biometria / PIN desbloqueia o autenticador do dispositivo
-   A assinatura prova a autenticidade
-   Confiança centrada no dispositivo ou raiz de confiança em hardware

### HumanAuthn

-   O usuário prova que **presença biométrica ao vivo = reconstrução da chave**
-   Biometria + aleatoriedade armazenada reconstroem uma **chave efêmera**
-   A descriptografia bem-sucedida prova a autenticidade
-   Confiança centrada no ser humano ou raiz de confiança biométrica

---

## Comparação da arquitetura de contratos

      WebAuthn contract
      <path d="M7 11V7a5 5 0 0 1 10 0v4"/><circle cx="12" cy="16" r="1"/></svg>

    <h3 className="feature-item__title">Private Encryption</h3>
    We use elliptic curve cryptography to encrypt metadata without storing facial biometric features.

      <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#4338f5" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="8" r="5"/><path d="M8 14s-4 2-4 6h16c0-4-4-6-4-6"/><circle cx="10" cy="7.5" r="0.5" fill="#4338f5"/><circle cx="14" cy="7.5" r="0.5" fill="#4338f5"/><path d="M10 10.5c.5.5 1.5 1 2 1s1.5-.5 2-1"/></svg>

    <h3 className="feature-item__title">Facial authentication</h3>
    HumanAuthn authenticates the user without storing biometric data.

      <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#4338f5" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="1" y="7" width="22" height="10" rx="5"/><circle cx="16" cy="12" r="3" fill="#4338f5"/></svg>

    <h3 className="feature-item__title">Offline/Online Functionality</h3>
    HumanAuthn works with or without internet connection, providing flexibility and security.

      <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#4338f5" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"/><circle cx="12" cy="13" r="2"/><path d="M12 11v-1"/><path d="M12 17v-2"/></svg>

    <h3 className="feature-item__title">Decentralized</h3>
    HumanAuthn works P2P, allowing distributed verification without relying on central servers.

---

## Propriedades

      <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#4338f5" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"/></svg>

    <h3 className="feature-item__title">Irreversibility</h3>
    Biometric data cannot be reconstructed from stored information. No template, no biometric database risk.

      <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#4338f5" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M15 7h3a5 5 0 0 1 0 10h-3"/><path d="M9 17H6a5 5 0 0 1 0-10h3"/><line x1="8" y1="12" x2="16" y2="12"/><line x1="10" y1="10" x2="14" y2="14" stroke="#4338f5" strokeWidth="2"/></svg>

    <h3 className="feature-item__title">Unlinkability</h3>
    Authentication events cannot be correlated across services. Each interaction generates fresh cryptographic material.

      <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#4338f5" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="23 4 23 10 17 10"/><polyline points="1 20 1 14 7 14"/><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10"/><path d="M20.49 15a9 9 0 0 1-14.85 3.36L1 14"/></svg>

    <h3 className="feature-item__title">Renewability (Revocability)</h3>
    Compromised randomness? Generate new randomness. Your biometric identity remains intact.

Ao contrário das chaves privadas estáticas, o HumanAuthn gera chaves efêmeras

---

## Como funciona

### Fase de criptografia

Durante a criptografia, também chamada de fase de cadastro, HumanAuthn recebe uma amostra biométrica ao vivo do usuário e gera, de forma independente, material aleatório de alta entropia que não contém características biométricas, chaves nem vetores de características. Essa entropia aleatória é armazenada. Com a amostra biométrica e a entropia armazenada, HumanAuthn deriva material de chave criptográfica efêmero para criptografar os metadados de identidade e gerar uma credencial verificável (VC) que chamamos de HumanID, geralmente codificada como código QR. Todas as chaves efêmeras são descartadas imediatamente após a criação do HumanID.

**Resumo:**

-   Captura da amostra biométrica (imagem facial) com prova de vida opcional
-   Geração de chave efêmera
-   Geração do HumanID (credencial verificável)
-   Armazenamento do HumanID na nuvem/IPFS
-   Retorno do token HumanID para verificação futura

### Descriptografia

Durante a descriptografia, também chamada de fase de autenticação, HumanAuthn recebe uma amostra biométrica ao vivo da pessoa que busca acesso. O sistema combina a entrada biométrica com a entropia aleatória armazenada para reconstruir o material de chave criptográfica efêmero. Se a amostra biométrica corresponder à pessoa cadastrada, a chave correta é reconstruída e o HumanID é descriptografado, revelando os metadados autorizados. A própria descriptografia bem-sucedida constitui a autenticação. Se a amostra biométrica não corresponder, a reconstrução da chave falha e a descriptografia é impossível.

**Resumo:**

-   Apresentação do token HumanID com entrada biométrica (imagem facial)
-   O HumanAuthn reconstrói a chave efêmera
-   Retorna o resultado da verificação com metadados opcionais

### Prévia

Na fase de pré-visualização, qualquer pessoa, incluindo usuário ou desenvolvedor, pode ver as informações públicas do HumanID (credencial verificável), ou seja, qualquer informação não sensível disponibilizada ao público e configurada pelo desenvolvedor.

**Resumo:**

-   Exame do conteúdo do HumanID sem verificação completa
-   Visualização de dados públicos e configurações
-   Nenhuma verificação biométrica necessária

---

## HumanID

Funcionalidade fundamental de identidade no HumanAuthn.

Nesta seção, detalhamos os principais componentes e características da criação/verificação de um HumanID:

-   **HumanAuthn** - primitiva de autenticação e criptografia com presença biométrica ao vivo.
-   **HumanData** - bytes brutos gerados e criptografados pelo HumanAuthn, que podem ser armazenados em um banco de dados, cartão NFC ou código HumanID-QR. Na descriptografia, o rosto do titular do HumanID é usado para desbloquear os metadados privados contidos no HumanData.
-   **HumanID-QR** - portabilidade de um HumanID no formato de código QR, contendo HumanData e metadados públicos e privados.
-   **Criptografia e descriptografia**. HumanAuthn é o único software capaz de criptografar bytes brutos (metadados privados) em HumanData e descriptografá-los, revelando o conteúdo com a presença biométrica ao vivo do titular do HumanID.

---

## Casos de uso

### **Identidade digital**

-   Sistemas de login seguros
-   Verificação de identidade para serviços
-   Conformidade KYC (Know Your Customer)

### **Controle de acesso**

-   Gestão de acesso físico e digital
-   Verificação de presença em eventos
-   Acesso seguro a documentos

### **Serviços financeiros**

-   Autenticação bancária
-   Verificação de pagamentos
-   Prevenção de fraudes

### **Saúde**

-   Verificação da identidade de pacientes
-   Acesso a prontuários médicos
-   Verificação de receitas médicas

---

## Primeiros passos

Para começar a usar o HumanAuthn:

1. **Criar um HumanID**: use o endpoint `/encrypt` para gerar seu primeiro HumanID
2. **Verificar a identidade**: use o endpoint `/decrypt` para verificar com base nos HumanIDs armazenados
3. **Pré-visualizar o conteúdo**: use o endpoint `/preview` para examinar os metadados do HumanID
4. **Integração com código QR**: use `/encrypt-qr-code` para gerar o QR do HumanID

---

## Requisitos técnicos

-   **Autenticação**: token de API válido obrigatório
-   **Formato da imagem**: imagens codificadas em base64
-   **Plataformas compatíveis**: desktop, iOS, Android
-   **Prova de vida**: opcional, mas recomendada para maior segurança
-   **Proteção por senha**: camada adicional de segurança opcional

## Próximos passos

Conheça cada endpoint para entender como implementar o HumanAuthn no seu aplicativo:

-   [Criptografar HumanID](/verifik-pt/biometrics/humanID-encrypt)
-   [Criptografar QR code HumanID](/verifik-pt/biometrics/humanID-encrypt-qr-code)
-   [Descriptografar HumanID](/verifik-pt/biometrics/humanID-decrypt)
-   [Prévia do HumanID](/verifik-pt/biometrics/humanID-preview)
