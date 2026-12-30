---
id: smartenroll-kyc-flow
title: "Fluxo de KYC do SmartEnroll - Guia do usuário final"
sidebar_label: "Fluxo KYC do SmartEnroll - Guia do usuário final"
description: "Guia completo, passo a passo, da verificação de KYC do SmartEnroll do ponto de vista do usuário final"
slug: /smartenroll/smartenroll-kyc-flow
---

import { User, Mail, Phone, FileText, ScanFace, CheckCircle, AlertCircle } from 'lucide-react';

# Fluxo de KYC do SmartEnroll - Guia do usuário final

O **fluxo de KYC do SmartEnroll** é um processo completo de verificação de identidade que guia o usuário por um onboarding seguro. Combina validação de e-mail, verificação de telefone, leitura de documentos e autenticação biométrica para o mais alto nível de segurança e conformidade.

:::tip Projetos com o design Pass
As telas são diferentes neles. Veja o [novo visual do SmartEnroll](/verifik-pt/smartenroll/new-screens), com imagens de cada etapa.
:::

## Visão geral

O fluxo de KYC do SmartEnroll foi feito para ser intuitivo e fácil, mantendo padrões rígidos de segurança. Costuma levar poucos minutos e guia o usuário em cada etapa com instruções claras e retorno visual.

## Visão geral do fluxo

A verificação de KYC completa tem as seguintes etapas:

1. **Criação da conta** - Crie uma conta com informações pessoais
2. **Verificação de e-mail** - Confirme o e-mail com um código OTP
3. **Verificação de telefone** - Confirme o número por SMS ou WhatsApp
4. **Instruções de KYC** - Leia as instruções da verificação de documentos e biometria
5. **Escolha do documento** - Escolha o tipo de documento de identidade
6. **Envio do documento** - Capture e envie a frente e o verso
7. **Processamento do documento** - Extração por OCR e validação dos dados
8. **Verificação biométrica** - Faça a prova de vida e o reconhecimento facial
9. **Conclusão** - Confirmação de que o KYC foi aprovado

---

## Guia passo a passo

### Etapa 1: registro da conta

<img src="/img/smartEnroll-end-user/1-sign-up-form.png" alt="Formulário de cadastro" />

O onboarding começa com a criação de uma conta. O usuário precisa fornecer informações essenciais:

#### Informações obrigatórias

- **Campos de nome**:
  - **Nome**: nome do usuário (ex.: "Sofia")
  - **Sobrenome**: sobrenome do usuário (ex.: "Davis")
  - :::important Important
    O nome deve ser digitado exatamente como aparece no documento de identidade para a verificação dar certo.
    :::

- **Informações de contato**:
  - **E-mail**: um endereço válido que será usado na verificação (ex.: "sofia_554@verifik.co")
  - **Telefone**: número com seleção do código do país (ex.: +1 para os Estados Unidos)
  - O telefone será verificado em uma etapa seguinte

- **Campos opcionais** (se habilitados pela organização):
  - **Empresa**: nome da empresa do usuário
  - **Função**: cargo do usuário (escolhido em uma lista)

#### Acordos legais

Antes de prosseguir, o usuário precisa:

- **Aceitar os Termos e Condições**: marcar a caixa correspondente
- **Aceitar a Política de Privacidade**: marcar a caixa correspondente

Os dois textos ficam disponíveis em links, para que o usuário leia os documentos completos antes de aceitar.

:::tip Dica para o usuário
Confira se todas as informações estão corretas e iguais às dos seus documentos oficiais. Divergências podem atrasar a verificação.
:::

Depois de preencher os campos obrigatórios e aceitar os termos, o usuário clica em **Continue** para ir à verificação de e-mail.

---

### Etapa 2: verificação de e-mail

<img src="/img/smartEnroll-end-user/2-verify-email.png" alt="Verificação de e-mail" />

Após criar a conta, o usuário precisa verificar o e-mail para confirmar que é válido e acessível.

#### Processo de verificação de e-mail

1. **Código enviado**: um código de uso único (OTP) é enviado automaticamente ao e-mail informado no cadastro.

2. **Digitar o código**: o usuário digita o código de 6 dígitos recebido por e-mail.

3. **Validação do código**: 
   - O código vale por tempo limitado (normalmente 5 a 10 minutos)
   - É possível pedir um novo código se o atual expirar
   - Várias tentativas podem ser permitidas, mas falhas em excesso podem bloquear a conta temporariamente

4. **Reenviar código**: se o código não chegou ou expirou, o usuário pode clicar em "Resend Code" para receber outro.

:::warning Importante
Verifique a caixa de spam se o e-mail não chegar em alguns minutos.
:::

Com o e-mail verificado, o usuário segue para a verificação de telefone.

---

### Etapa 3: verificação de telefone

<img src="/img/smartEnroll-end-user/3-verify-phone.png" alt="Verificação de telefone" />

Esta etapa confirma que o usuário tem acesso ao telefone informado e adiciona uma camada de segurança.

#### Métodos de verificação de telefone

O método depende da configuração da organização:

- **Verificação por SMS**: um código é enviado por SMS ao número informado
- **Verificação por WhatsApp**: um código é enviado por WhatsApp (se habilitado)
- **Ambos**: o usuário pode escolher entre SMS e WhatsApp

#### Processo de verificação de telefone

1. **Escolher o método**: se houver mais de um, o usuário escolhe o preferido (SMS ou WhatsApp).

2. **Código enviado**: um código de verificação é enviado ao telefone escolhido.

3. **Digitar o código**: o usuário digita o código recebido no telefone.

4. **Reenviar código**: como no e-mail, é possível pedir um novo código se necessário.

:::tip Dica para o usuário
Antes de começar, confira se o telefone tem bom sinal e pode receber SMS ou mensagens do WhatsApp.
:::

Com o telefone verificado, o usuário segue para a tela de instruções de KYC.

---

### Etapa 4: instruções de KYC

<img src="/img/smartEnroll-end-user/4-instructions-kyc.png" alt="Instruções de KYC" />

Antes da verificação de documentos e da biometria, o usuário vê instruções claras sobre o que esperar e como se preparar.

#### O que o usuário precisa saber

A tela de instruções costuma incluir:

- **Documentos exigidos**: quais documentos são aceitos (ex.: identidade, passaporte, carteira de motorista)
- **Requisitos do documento**: 
  - O documento deve ser válido e não estar vencido
  - O documento deve estar nítido e legível
  - Frente e verso podem ser exigidos
- **Requisitos biométricos**:
  - O usuário precisará tirar uma selfie para o reconhecimento facial
  - Boa iluminação é recomendada
  - O rosto deve estar bem visível
- **Duração**: tempo estimado para concluir a verificação
- **Privacidade**: informações sobre como os dados são protegidos

#### Optional: Skip Instructions

<img src="/img/smartEnroll-end-user/4.2-skip-kyc-instructions.png" alt="Pular instruções de KYC" />

Algumas implementações permitem pular as instruções se o usuário já conhece o processo. Mesmo assim, recomendamos a leitura na primeira vez.

:::tip Dica para o usuário
Reserve um momento para ler as instruções. Estar preparado ajuda a concluir mais rápido e evitar erros comuns.
:::

Quando estiver pronto, o usuário segue para a escolha do documento.

---

### Etapa 5: escolha do documento

<img src="/img/smartEnroll-end-user/5-documents-initial-selection.png" alt="Escolha do documento" />

O usuário escolhe o tipo de documento de identidade que vai usar. As opções dependem da configuração da organização e do país do usuário.

#### Tipos de documento disponíveis

Os tipos mais comuns são:

- **Documento de identidade oficial**: carteira de identidade, cédula de cidadania ou documento semelhante emitido pelo governo
- **Passaporte**: passaporte válido do país do usuário
- **Carteira de motorista**: carteira de motorista válida

#### Processo de escolha do documento

1. **Ver opções**: os tipos disponíveis aparecem em lista ou grade, com ícones ou imagens.

2. **Escolher o tipo**: o usuário toca ou clica no tipo desejado.

3. **Confirmação**: o sistema confirma o tipo escolhido e mostra instruções específicas para ele.

<img src="/img/smartEnroll-end-user/6-document-type-option-selected.png" alt="Tipo de documento escolhido" />

:::important Importante
Escolha apenas um documento que você tenha em mãos e que a organização aceite. Usar um tipo não aceito fará a verificação falhar.
:::

Depois da escolha, o usuário segue para a captura do documento.

---

### Etapa 6: envio do documento, frente

<img src="/img/smartEnroll-end-user/7-upload-scanned-document-photo.png" alt="Opções de envio do documento" />

Há duas formas de capturar o documento de identidade:

#### Métodos de envio

1. **Câmera**: fotografar o documento físico na hora
   - Oferece melhor qualidade e validação em tempo real
   - Recomendado para a maioria dos usuários
   - Pode mostrar guias para posicionar o documento

2. **Envio de arquivo**: enviar uma cópia digital salva no dispositivo
   - Útil se o documento já estiver digitalizado
   - Deve atender aos requisitos de qualidade (nítido, legível, sem edição)

#### Orientações para capturar o documento

Ao usar a câmera:

- **Iluminação**: boa luz, sem reflexos nem sombras
- **Posição**: coloque o documento em uma superfície plana e contrastante
- **Foco**: garanta que o documento esteja nítido e todo o texto legível
- **Bordas**: enquadre o documento inteiro
- **Sem obstruções**: nada deve cobrir parte do documento

<img src="/img/smartEnroll-end-user/8-uploading-frontside-document.png" alt="Envio da frente" />

O sistema dá retorno em tempo real durante a captura:

- **Guias de posição**: guias visuais ajudam a alinhar o documento
- **Controle de qualidade**: a validação automática garante que a imagem atenda aos requisitos
- **Nova tentativa**: é possível refazer a foto se a qualidade for insuficiente

<img src="/img/smartEnroll-end-user/9-document-front-uploaded-preview.png" alt="Prévia da frente do documento" />

Depois de capturar a frente, o usuário vê uma prévia e pode:
- **Confirmar**: prosseguir se a imagem estiver nítida e correta
- **Refazer**: capturar outra imagem se a atual não estiver boa

---

### Etapa 7: envio do documento, verso

<img src="/img/smartEnroll-end-user/10-document-back-added-preview.png" alt="Prévia do verso do documento" />

Muitos documentos exigem a verificação da frente e do verso. Depois de capturar a frente, o usuário captura o verso.

#### Processo de captura do verso

O processo é parecido com o da frente:

1. **Siga as mesmas orientações**: mesma iluminação, posição e qualidade
2. **Capture o verso**: tire uma foto ou envie o verso do documento
3. **Prévia**: revise a imagem capturada
4. **Confirmar ou refazer**: prossiga se estiver boa ou refaça se necessário

:::important Importante
Alguns documentos têm informações importantes no verso, como itens de segurança ou datas de validade. Garanta que os dois lados estejam visíveis e legíveis.
:::

Com os dois lados capturados, o sistema processa os documentos.

---

### Etapa 8: processamento do documento, extração por OCR

<img src="/img/smartEnroll-end-user/11-ocr-extraction-for-document.png" alt="Extração de OCR" />

Depois do envio dos dois lados, o sistema processa as imagens automaticamente com reconhecimento óptico de caracteres (OCR).

#### Processamento de OCR

O sistema extrai as principais informações do documento:

- **Informações pessoais**:
  - Nome completo
  - Data de nascimento
  - Número do documento
  - Nacionalidade
- **Dados do documento**:
  - Tipo de documento
  - Data de emissão
  - Data de validade
  - Autoridade emissora
- **Elementos de segurança**:
  - Verificação dos itens de segurança
  - Detecção de adulteração
  - Verificações de autenticidade

#### Indicadores de processamento

Durante o processamento, os usuários geralmente veem:

- **Indicador de carregamento**: animação que mostra que o sistema está trabalhando
- **Mensagens de status**: informam o que o sistema está verificando
- **Tempo estimado**: quanto o processamento pode demorar

:::tip Dica para o usuário
O processamento costuma levar de 10 a 30 segundos. Aguarde e não feche o navegador nem o aplicativo.
:::

Após a extração por OCR, o sistema valida os dados extraídos.

---

### Etapa 9: validação do documento

<img src="/img/smartEnroll-end-user/12-validations-for-document.png" alt="Validação do documento" />

O sistema faz verificações completas no documento e nos dados extraídos.

#### Verificações de validação

O sistema verifica:

1. **Autenticidade do documento**:
   - Verificação dos recursos de segurança
   - Detecção de adulteração
   - Validação de formato
   - Situação da validade

2. **Consistência dos dados**:
   - Comparação com as informações do cadastro (correspondência do nome)
   - Validação entre campos
   - Validação de formato (datas, números etc.)

3. **Triagem em bancos de dados** (se habilitada):
   - Verificação em bancos de dados do governo
   - Verificações em listas de bloqueio
   - Consulta de antecedentes criminais (se configurada)

4. **Verificações de qualidade**:
   - Nitidez da imagem
   - Legibilidade do texto extraído
   - Completude das informações

#### Resultados da validação

- **Sucesso**: se tudo for validado, o usuário segue para a verificação biométrica
- **Problemas encontrados**: o usuário pode ver:
  - Mensagens de erro específicas
  - Orientações para corrigir os problemas
  - Opção de capturar o documento novamente

:::warning Importante
Se a validação falhar, leia com atenção a mensagem de erro. Problemas comuns:
- Documento vencido ou ainda não válido
- Nome diferente do informado no cadastro
- Baixa qualidade de imagem
- Documento não totalmente visível na foto
:::

Com o documento validado, o usuário segue para a verificação biométrica.

---

### Etapa 10: instruções de biometria

<img src="/img/smartEnroll-end-user/13-biometric-instructions-for-liveness-biometric-validation.png" alt="Instruções de biometria" />

Antes da verificação biométrica, o usuário recebe instruções para concluir bem o reconhecimento facial.

#### Orientações de preparação

As instruções costumam incluir:

- **Requisitos do ambiente**:
  - Boa iluminação (de preferência luz natural)
  - Fundo liso
  - Sem nada cobrindo o rosto (exceto por motivo médico ou religioso)
  - Tire os óculos, se possível (ou evite reflexos)

- **Posicionamento**:
  - Olhe diretamente para a câmera
  - Mantenha o rosto centralizado no quadro
  - Mantenha uma distância adequada (nem perto nem longe demais)
  - Mantenha a cabeça reta, sem inclinar

- **Prova de vida**:
  - O usuário pode precisar fazer ações específicas:
    - Piscar os olhos
    - Virar a cabeça para a esquerda/direita
    - Sorrir
    - Seguir as instruções na tela
  - Essas ações provam que é uma pessoa real, e não uma foto ou um vídeo

- **O que esperar**:
  - Duração do processo
  - Número de tentativas permitidas
  - O que acontece se a verificação falhar

:::tip Dica para o usuário
Escolha um lugar calmo e bem iluminado antes de começar. Siga com atenção as instruções na tela para um melhor resultado.
:::

Depois de ler as instruções, o usuário segue para a captura biométrica.

---

### Etapa 11: verificação biométrica

<img src="/img/smartEnroll-end-user/14-biometric-validation-selfie-registration.png" alt="Verificação biométrica" />

Esta é a etapa final: reconhecimento facial e prova de vida.

#### Processo de verificação biométrica

1. **Acesso à câmera**: o sistema pede permissão para usar a câmera (se ainda não concedida).

2. **Detecção facial**: 
   - O sistema detecta o rosto do usuário em tempo real
   - Guias visuais ajudam a posicionar o rosto
   - O usuário vê orientações sobre posição e iluminação

3. **Prova de vida**:
   - Os usuários realizam ações específicas conforme solicitado:
     - Piscar quando solicitado
     - Virar a cabeça nas direções indicadas
     - Sorrir ou fazer expressões faciais
   - Essas ações provam que o usuário está fisicamente presente

4. **Correspondência facial**:
   - O sistema compara a selfie capturada com:
     - A foto do documento de identidade
     - As informações do cadastro
   - Uma pontuação de similaridade é calculada (deve atingir o limite configurado)

5. **Feedback em tempo real**:
   - O usuário vê retorno imediato sobre:
     - Posicionamento do rosto
     - Qualidade da iluminação
     - Conclusão das ações
     - Progresso geral

#### Limites de tentativas

O usuário costuma ter de 3 a 10 tentativas (conforme a configuração). Se todas falharem, pode ser necessário:
- Entrar em contato com o suporte
- Refazer todo o processo
- Usar outro método de verificação (se disponível)

:::warning Importante
- Garanta boa iluminação e o rosto bem visível
- Siga com atenção todas as instruções na tela
- Não use fotos, vídeos nem máscaras
- Mantenha o rosto parado durante a captura, a menos que peçam para mover
:::

Com a biometria aprovada, aparece a tela de conclusão.

---

### Etapa 12: KYC concluído com sucesso

<img src="/img/smartEnroll-end-user/15-successful-kyc-completion.png" alt="Conclusão do KYC" />

Parabéns! Ao concluir todas as etapas, o usuário vê uma tela de confirmação.

#### Informações da tela de conclusão

A tela de conclusão costuma mostrar:

- **Mensagem de sucesso**: confirmação de que o KYC foi concluído
- **Status da verificação**: resumo das etapas concluídas:
  - ✓ E-mail verificado
  - ✓ Telefone verificado
  - ✓ ✓ Documento verificado
  - ✓ Biometria verificada
- **Próximos passos**: o que acontece em seguida:
  - Ativação da conta
  - Acesso aos serviços
  - Redirecionamento ao painel ou aplicativo
- **Número de referência**: referência única da verificação (se fornecida)
- **Informações de suporte**: contatos caso precise de ajuda

#### O que acontece depois

Após a conclusão:

1. **Ativação da conta**: a conta costuma ser ativada na hora ou após um breve processamento
2. **Redirecionamento**: o usuário é redirecionado automaticamente para:
   - O aplicativo da organização
   - Um painel de boas-vindas
   - Uma URL personalizada configurada pela organização
3. **Notificação**: o usuário pode receber confirmação por e-mail ou SMS
4. **Acesso**: o usuário já pode usar os serviços em que se cadastrou

:::tip Sucesso
Você concluiu a verificação de KYC! Sua conta já deve estar ativada e pronta para uso.
:::

---

## Problemas comuns e soluções

### Problemas na verificação de e-mail

**Problema**: o código não chega
- **Solução**: verifique o spam, espere alguns minutos ou peça um novo código

**Problema**: código expirado
- **Solução**: clique em "Resend Code" para receber um novo código

### Problemas na verificação de telefone

**Problema**: o SMS não chega
- **Solução**: verifique o sinal e o número ou tente o WhatsApp, se disponível

**Problema**: o código não funciona
- **Solução**: confira se digitou certo e peça um novo código se necessário

### Problemas no envio do documento

**Problema**: documento não reconhecido
- **Solução**: confirme que o documento é válido, não está vencido e aparece bem na foto

**Problema**: baixa qualidade de imagem
- **Solução**: melhore a iluminação, deixe o documento plano e em foco e refaça a foto

**Problema**: nome divergente
- **Solução**: o nome do documento deve ser igual ao digitado no cadastro

### Problemas na verificação biométrica

**Problema**: rosto não detectado
- **Solução**: melhore a iluminação, remova obstruções e centralize bem o rosto

**Problema**: a prova de vida falha
- **Solução**: siga as instruções com atenção, realize as ações solicitadas e garanta boa iluminação

**Problema**: a correspondência facial falha
- **Solução**: use documento e selfie da mesma pessoa e confira a iluminação e a posição

---

## Boas práticas para usuários

### Antes de começar

1. **Prepare os documentos**: tenha em mãos um documento de identidade válido
2. **Confira o ambiente**: boa iluminação e lugar tranquilo
3. **Conexão estável**: use uma internet estável
4. **Tempo**: reserve de 10 a 15 minutos

### Durante a verificação

1. **Siga as instruções**: leia e siga com atenção tudo o que aparece na tela
2. **Sem pressa**: não apresse as etapas
3. **Qualidade importa**: fotos nítidas e documentos totalmente visíveis
4. **Tenha paciência**: o processamento pode levar alguns instantes

### Se houver problemas

1. **Leia as mensagens de erro**: elas trazem orientações específicas
2. **Tente de novo**: muitos problemas se resolvem repetindo a etapa
3. **Fale com o suporte**: se o problema continuar, procure o suporte da organização
4. **Confira os requisitos**: documentos válidos e informações corretas

---

## Privacidade e segurança

### Proteção de dados

- Todas as informações pessoais são criptografadas e armazenadas com segurança
- Os documentos são processados com segurança e não são compartilhados com terceiros não autorizados
- Os dados biométricos são processados conforme padrões rígidos de segurança
- Seus dados são protegidos conforme as leis de privacidade

### Quais informações são coletadas

- Informações de cadastro (nome, e-mail, telefone)
- Imagens do documento e dados extraídos
- Dados biométricos (reconhecimento facial)
- Status e resultados da verificação

### Como as informações são usadas

- Verificação de identidade e conformidade KYC
- Segurança da conta e prevenção de fraudes
- Acesso a serviços e gestão da conta
- Cumprimento de exigências legais e regulatórias

---

## Suporte

Se precisar de ajuda durante o KYC:

1. **Consulte este guia**: veja a seção referente ao seu problema
2. **Fale com o suporte**: procure a equipe de suporte da organização
3. **Problemas técnicos**: comunique problemas técnicos imediatamente

:::tip Precisa de ajuda?
Não hesite em falar com o suporte se tiver problemas. A equipe está pronta para ajudar você a concluir a verificação.
:::

---

## Perguntas frequentes

### Quanto tempo leva o KYC?

O processo completo costuma levar de 10 a 15 minutos, conforme seu ritmo e o tempo de processamento do documento e da biometria.

### E se o meu documento estiver vencido?

Documentos vencidos normalmente não são aceitos. Será preciso usar um documento de identidade dentro da validade.

### Posso usar passaporte em vez da identidade?

Sim, se a organização aceitar passaportes. Veja as opções na tela de escolha do documento.

### O que acontece se eu falhar na verificação biométrica?

Normalmente há várias tentativas (3 a 10, conforme a configuração). Se todas falharem, fale com o suporte.

### Meus dados estão seguros?

Sim, todos os dados são criptografados e tratados conforme padrões rígidos de segurança e privacidade. Suas informações são protegidas e usadas somente para a verificação.

### Posso fazer o processo pelo celular?

Sim, o fluxo de KYC do SmartEnroll funciona em computador e celular. Aliás, celulares com boa câmera são preferíveis para capturar o documento e a biometria.

---

:::tip Saiu no meio do fluxo?
Parceiros não devem mandar o usuário de volta ao formulário de cadastro. Guarde o id do App Registration e gere uma URL de continuação com [Reenviar um link de App Registration](/verifik-pt/resources/app-registrations/resend-an-app-registration-link). Veja [Retomar um cadastro incompleto](/verifik-pt/smartenroll/resume).
:::

:::tip Dica
Conclua o processo em uma única sessão para não precisar recomeçar. Tenha os documentos e uma boa internet antes de iniciar.
:::

:::warning Importante
Nunca compartilhe seus códigos nem deixe outra pessoa fazer a verificação por você. Isso é um risco de segurança e pode levar à suspensão da conta.
:::
