# O novo visual do SmartEnroll, tela por tela

> O que as pessoas veem no novo design do SmartEnroll, do cadastro ao passe completo, no celular e no computador
> Canonical docs: https://docs.verifik.co/verifik-pt/smartenroll/new-screens/

O novo design do SmartEnroll se chama **Pass**. Ele pede uma coisa de cada vez. Enquanto a pessoa avança, um passe com o nome dela vai sendo preenchido: cada verificação concluída acrescenta um selo.

Você [escolhe o design na configuração do projeto](#use-it-in-your-project). Projetos com outro design continuam com as telas do [guia do usuário final](/verifik-pt/smartenroll/smartenroll-kyc-flow).

  ![SmartEnroll no computador: um painel azul com um passe vazio à esquerda e o formulário de cadastro à direita](/img/smartenroll/v4/computer-sign-up.jpg)
  No computador, o passe fica visível ao lado da etapa atual. A cor é a da marca do seu projeto.

As imagens estão em inglês. As pessoas, empresas e documentos que aparecem nelas são fictícios.

## As quatro etapas

| Etapa | O que a pessoa faz |
| --- | --- |
| **1. Contato** | Escreve nome, e-mail e telefone, e confirma o e-mail e o telefone com um código |
| **2. Consentimento** | Vê o que você pede e aceita |
| **3. Documento** | Escolhe um documento, deixa a câmera tirar as fotos e confere os dados |
| **4. Rosto** | Olha para a câmera e vira a cabeça devagar |

Cada pessoa vê apenas as verificações ativas no seu projeto.

## 1. Contato

    ![Formulário de cadastro com nome, e-mail e telefone](/img/smartenroll/v4/phone-sign-up.jpg)
    **Quem é você?** O nome deve ser igual ao do documento. O código do telefone chega por SMS ou WhatsApp.

    ![Seis caixas para o código enviado por e-mail](/img/smartenroll/v4/phone-email-code.jpg)
    **Código do e-mail.** O código de 6 dígitos confirma o endereço. *Change* permite corrigir um erro.

    ![Seis caixas para o código enviado ao telefone](/img/smartenroll/v4/phone-phone-code.jpg)
    **Código do telefone.** A mesma etapa para o número de telefone.

> **TIP**
Se um código não chegar, **Send again** envia outro. No caso do e-mail, vale olhar antes a pasta de spam.

## 2. Consentimento

    ![Tela de consentimento que pede uma foto do documento e uma verificação do rosto ao vivo](/img/smartenroll/v4/phone-consent.jpg)
    **Agora mostre que é você.** A pessoa vê quem está pedindo, para quê e como os dados são usados, antes de qualquer foto.

## 3. Documento

No computador, o SmartEnroll oferece continuar no celular, que costuma ter uma câmera melhor. A pessoa lê o QR code, termina no celular e o computador acompanha.

  ![Um QR code para continuar no celular, ao lado de um passe com os selos de e-mail e telefone](/img/smartenroll/v4/computer-continue-on-phone.jpg)
  Os selos de e-mail e telefone já estão no passe. *Use this device instead* permite continuar no computador.

A pessoa escolhe o país que emitiu o documento e o tipo de documento que tem em mãos. Só aparecem os que o seu projeto aceita.

    ![Escolha entre carteira de motorista, documento de identidade nacional e passaporte](/img/smartenroll/v4/phone-choose-id.jpg)
    **Escolha do documento.** Cada opção informa se os dois lados são necessários.

    ![A câmera com a frente de um documento dentro de uma moldura amarela](/img/smartenroll/v4/phone-id-front.jpg)
    **Frente.** Quando o documento está na moldura, a foto é tirada sozinha.

    ![O verso do documento com o texto Now turn it over](/img/smartenroll/v4/phone-turn-over.jpg)
    **Vire o documento.** A frente está pronta, agora é o verso.

    ![A câmera com o verso de um documento dentro de uma moldura amarela](/img/smartenroll/v4/phone-id-back.jpg)
    **Verso.** As barras na parte de baixo mostram que lado falta.

Se a câmera não conseguir tirar a foto sozinha, o botão redondo tira, e **Upload a photo instead** aceita uma foto que a pessoa já tem, quando o projeto permite envios.

    ![O documento com o texto Reading your ID](/img/smartenroll/v4/phone-reading-id.jpg)
    **Leitura.** Leva alguns segundos.

    ![Os dados lidos do documento, com botões para confirmar, corrigir ou tirar outra foto](/img/smartenroll/v4/phone-confirm-details.jpg)
    **Está certo?** A pessoa confirma o que diz o documento, corrige um dado ou tira a foto de novo.

### Se for outro documento

A foto precisa mostrar o documento que a pessoa escolheu. Se a página ler outra coisa, como uma carteira de motorista no lugar de um documento de identidade, uma carteira de outro estado ou um documento de outro país, ela mostra **Document mismatch** e diz qual documento encontrou. A pessoa pode tirar a foto de novo ou mudar o tipo de documento.

## 4. Rosto

    ![Um rosto dentro de um anel que se preenche conforme a cabeça vira](/img/smartenroll/v4/phone-face-intro.jpg)
    **Agora o seu rosto.** Virar a cabeça devagar mostra que há uma pessoa real diante da câmera.

    ![O passe completo com quatro selos verdes](/img/smartenroll/v4/phone-done.jpg)
    **Tudo pronto.** O passe tem todos os selos, e o botão leva a pessoa de volta para você.

  ![O passe completo ao lado de uma lista com quatro verificações aprovadas](/img/smartenroll/v4/computer-done.jpg)
  O mesmo final no computador, com o resultado de cada verificação.

## Como usar no seu projeto {#use-it-in-your-project}

1. No [Smart-Agent](https://ai.verifik.co/smart-enroll/projects), abra seu projeto SmartEnroll e vá para a configuração.
2. Na etapa **User interface**, em **Verification look**, escolha **Pass**.
3. Confira as cores e o logo na prévia, no celular e no computador. A cor do botão também preenche o painel atrás do passe.
4. Se o seu logo for branco ou muito claro, adicione um mais escuro em **Logo for white backgrounds**. É opcional.
5. Termine a configuração e compartilhe o link. Os links já compartilhados também abrem o novo design.

O Pass é para projetos que verificam pessoas. Projetos que verificam empresas não o mostram.

## O que continua igual

- **Suas configurações.** Campos, documentos aceitos, países e verificações vêm do mesmo [projeto SmartEnroll](/verifik-pt/smartenroll).
- **Sua integração.** Webhooks e resultados não mudam. Veja o [guia da API](/verifik-pt/smartenroll/smartenroll-api-companion).
- **Voltar depois.** Quem parou no meio pode [retomar o cadastro](/verifik-pt/smartenroll/resume).
