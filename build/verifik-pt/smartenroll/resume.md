# Retomar um cadastro incompleto

> Traga de volta ao SmartEnroll quem começou a verificação e saiu antes de terminar
> Canonical docs: https://docs.verifik.co/verifik-pt/smartenroll/resume/

Alguém começou o **SmartEnroll**, avançou em parte (e-mail feito, documento ainda não) e saiu. Ao voltar, **não** deve recomeçar com o mesmo e-mail: isso tenta criar um segundo cadastro e falha com **already registered**.

Envie um **novo link** para o cadastro já iniciado. A pessoa continua da última etapa concluída.

![Retomada no SmartEnroll: a pessoa começa, sai no meio, volta depois, você envia um novo link e ela continua da última etapa](/img/smartenroll/resume-enrollment-flow.png)

Você pode enviar esse novo link de duas formas: **Resend link na Verifik** ou **seu aplicativo pede um novo link à Verifik**.

## Duas formas de enviar o novo link

        <h3>In Verifik</h3>

        Open the enrollment, choose **Resend link**, then copy it or email it. Done.

        <h3>In your application</h3>

        When they click Continue Verification, ask Verifik for a new link and send them there.

---

## Na Verifik

Abra o cadastro na Verifik e use **Resend link**. Você pode copiar a URL ou enviá-la por e-mail, a mesma ação da tela de [revisão de KYC do administrador](/verifik-pt/smartenroll/smartenroll-admin-kyc-review#resend-enrollment-link).

![Reenviar o link de cadastro na Verifik](/img/smartEnroll-admin-kyc-review/2-resend-enrollment-link.png)

É esse novo link que a pessoa deve abrir. Não envie o convite original depois de expirado.

> **TIP**
Se o primeiro link ainda funcionar, a pessoa pode continuar usando. Ele expira em cerca de duas horas; depois disso, envie um novo em vez de pedir o formulário outra vez.

---

## No seu aplicativo

1. Quando a pessoa **inicia** a verificação, guarde o id de cadastro que a Verifik retorna.
2. Quando clicar em **Continue Verification**, peça à Verifik um **novo** link para esse mesmo id.
3. Envie a pessoa para essa nova URL. Ela continua da última etapa, sem um novo cadastro.

Precisa do corpo da requisição e da resposta? Veja [Reenviar um link de App Registration](/verifik-pt/resources/app-registrations/resend-an-app-registration-link).

:::important
Não crie um segundo cadastro com o mesmo e-mail ou telefone. Use o id guardado e peça um novo link.

---

## Por que aparece “já registrado”

    <h3>The first link expired</h3>

    The first SmartEnroll link lasts about **two hours**. After that, opening it again shows the sign-up form. Submitting the same email (or phone) fails because that enrollment already exists. A new link skips the form and continues the original enrollment.

---

## Para quem você pode enviar um novo link

Você pode retomar cadastros ainda em andamento (iniciados, mas não concluídos). Não é possível reenviar um link depois que o cadastro foi **concluído** ou **falhou**.

### O que não usar

| Evite | Por quê |
| --- | --- |
| Iniciar um novo cadastro com o mesmo e-mail ou telefone | Isso é um segundo cadastro, não uma retomada |
| Consultar o cadastro ou sincronizar seu status | Isso não gera um novo link hospedado |
| Um `smartLink` no registro | É outro produto (`link.verifik.co`), não o SmartEnroll hospedado |

---

## Relacionados

- [Reenviar um link de App Registration](/verifik-pt/resources/app-registrations/resend-an-app-registration-link): requisição e resposta da API
- [Criar um App Registration](/verifik-pt/resources/app-registrations/create-an-app-registration): primeira sessão
- [Fluxo de KYC do SmartEnroll](/verifik-pt/smartenroll/smartenroll-kyc-flow): as etapas que o usuário percorre
- [Guia complementar da API do SmartEnroll](/verifik-pt/smartenroll/smartenroll-api-companion): pontuações e webhooks após o KYC
