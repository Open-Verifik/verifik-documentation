# SmartSign

> Envie documentos para assinar e garanta que a pessoa certa assine, com fotos do documento de identidade, verificação do rosto ao vivo e códigos de uso único
> Canonical docs: https://docs.verifik.co/verifik-pt/smartsign/

O **SmartSign** é o produto de assinatura eletrônica da Verifik. Você o usa em [sign.humanauthn.com](https://sign.humanauthn.com), com o nome **HumanAuthn Sign**. Você envia um documento e, antes de ele abrir, pode pedir que o signatário mostre quem é.

  ![Um signatário com documento e rosto verificados, ao lado do documento aberto com uma etiqueta amarela Sign here](/img/smartsign/computer-verified.jpg)
  O documento abre quando o signatário passa pelas verificações que você pediu.

As imagens estão em inglês. As pessoas, empresas e documentos que aparecem nelas são fictícios.

## Como funciona

1. **Você prepara o documento.** Envie o arquivo, adicione os signatários e posicione os campos.
2. **Você escolhe as verificações.** Cada signatário pode ter as suas, ou nenhuma.
3. **O signatário recebe um e-mail.** Ele não precisa de conta.
4. **O signatário passa pelas verificações, lê e assina.** Veja todas as telas no [guia para signatários](/verifik-pt/smartsign/signer-guide).
5. **Todos recebem o resultado.** O documento assinado vem com um certificado de conclusão que registra as verificações.

## Verificações que você pode pedir

| Verificação | O que o signatário faz |
| --- | --- |
| **Código de acesso** | Digita um código que você mesmo forneceu |
| **Código por e-mail** | Digita um código enviado ao seu e-mail |
| **Código por telefone** | Digita um código enviado por SMS ou WhatsApp |
| **Foto do documento** | Tira uma foto da carteira de motorista, do documento de identidade nacional ou do passaporte |
| **Registro oficial** | Tem o número do documento comparado com a fonte oficial, quando disponível |
| **Rosto ao vivo** | Olha para a câmera e vira a cabeça devagar |

Para a foto do documento, você pode aceitar qualquer documento ou escolher quais aceitar em cada país.

## Os e-mails

Todo e-mail mostra quem enviou o documento e tem uma única ação clara.

    ![E-mail de convite com um botão amarelo Review and sign](/img/smartsign/email-invitation.jpg)
    **Convite.** Informa o que ter em mãos e o último dia para assinar.

    ![E-mail de lembrete com uma página de calendário que mostra o último dia](/img/smartsign/email-reminder.jpg)
    **Lembrete.** Mostra quanto tempo falta.

    ![E-mail com um código de 6 dígitos](/img/smartsign/email-code.jpg)
    **Código de uso único.** Só quando você pede um código por e-mail.

    ![E-mail avisando que todos assinaram, com a lista de signatários](/img/smartsign/email-completed.jpg)
    **Para você, que enviou.** Quem assinou e por quais verificações passou.

    ![E-mail com botões para baixar o PDF assinado e o certificado de auditoria](/img/smartsign/email-signed-copy.jpg)
    **Para cada signatário.** O PDF assinado e o certificado.

## Sua marca

O azul destas imagens é a cor da sua marca: as páginas do signatário e os e-mails usam a que você definir. Verde sempre significa assinado.

## A seguir

- [Guia para signatários](/verifik-pt/smartsign/signer-guide): todas as telas, no celular e no computador.
- [Webhooks](/verifik-pt/resources/webhooks): receba os eventos do SmartSign no seu próprio sistema.
