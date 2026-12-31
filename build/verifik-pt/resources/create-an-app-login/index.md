# Criar um login de aplicativo

> Os App Logins são criados automaticamente pelos métodos de validação

> Canonical docs: https://docs.verifik.co/verifik-pt/resources/create-an-app-login/
### Visão geral

Não é possível criar uma instância de `AppLogin` diretamente. Os AppLogins são gerados automaticamente quando o usuário executa os métodos de validação definidos em **Project > ProjectFlow**. O AppLogin fica vinculado ao método de validação usado durante o login.

### Métodos de validação

Os AppLogins são criados automaticamente pelos seguintes métodos de validação:

#### Validação por e-mail

O AppLogin conterá um campo `emailValidation` que registra os dados de autenticação por e-mail.

**Etapas:**

1. O usuário recebe um OTP (senha de uso único) por e-mail
2. O usuário informa o OTP na página de login ou o valida pela API [Validar uma validação de e-mail](/verifik-pt/resources/validate-an-email-validation)
3. Após a verificação, um objeto AppLogin é criado com `type: email`

See: [Email Access Example](/verifik-pt/resources/email-access-example)

#### Validação por telefone

O AppLogin conterá um campo `phoneValidation` que registra a autenticação por telefone.

**Etapas:**

1. O usuário recebe um OTP por SMS
2. O usuário informa o OTP para entrar ou o valida pela API [Validar uma validação de telefone](/verifik-pt/resources/validate-a-phone-validation)
3. Após a validação do OTP, um objeto AppLogin é criado com `type: phone`

#### Validação biométrica

O AppLogin incluirá um campo `biometricValidation` que registra o evento de autenticação biométrica.

**Etapas:**

1. O usuário fornece dados biométricos (por exemplo, reconhecimento facial, impressão digital)
2. Os dados biométricos são validados por prova de vida no aplicativo web ou pela API [Validar uma validação biométrica de login](/verifik-pt/resources/validate-an-app-login-biometric-validation)
3. Após a validação bem-sucedida, um objeto AppLogin é gerado com `type: faceLiveness`

### Notas

Como os AppLogins são criados automaticamente durante a interação com os métodos de login do **ProjectFlow** (e-mail, telefone ou biometria), você não precisa criá-los manualmente. Em vez disso, concentre-se em garantir que os métodos de validação corretos estejam implementados no fluxo de login.
