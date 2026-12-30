# O objeto Email Validation

> Canonical docs: https://docs.verifik.co/verifik-pt/resources/the-email-validation-object/
### Visão geral

O objeto Email Validation representa o processo de verificação de endereços de e-mail nos seus projetos Verifik. Ele contém todas as informações necessárias para acompanhar e gerenciar solicitações de validação de e-mail.

### Atributos

#### `client`

**Tipo:** string (id de referência)
**Obrigatório:** Opcional

A conta de cliente proprietária desta validação de e-mail. É definida automaticamente com base no seu token de autenticação.

#### `project`

**Tipo:** string (id de referência)
**Obrigatório:** Opcional

O projeto em que esta validação de e-mail está sendo realizada. É o `_id` gerado na criação do projeto.

#### `projectFlow`

**Tipo:** string (id de referência)
**Obrigatório:** Obrigatório

O fluxo de projeto em que esta validação de e-mail está sendo realizada. É o `_id` gerado na criação do fluxo de projeto.

#### `status`

**Tipo:** String
**Obrigatório:** Obrigatório

O status atual do processo de validação de e-mail. Pode ser:

* `"new"` - Solicitação de validação criada, mas ainda não processada (padrão)
* `"sent"` - O e-mail de verificação foi enviado ao usuário
* `"validated"` - Validação por e-mail concluída com sucesso
* `"expired"` - O código de validação expirou
* `"failed"` - A validação falhou ou foi rejeitada

#### `email`

**Tipo:** String
**Obrigatório:** Obrigatório

O endereço de e-mail que está sendo validado. Os espaços são removidos e o texto é convertido em minúsculas automaticamente.

#### `type`

**Tipo:** String
**Obrigatório:** Obrigatório

O tipo de validação de e-mail realizada:

* `"validation"` - Verificação de e-mail padrão
* `"login"` - Verificação de e-mail para login
* `"onboarding"` - Verificação de e-mail para cadastro de novos usuários
* `"oneTimeLink"` - Verificação por link de acesso de uso único

#### `validationMethod`

**Tipo:** String
**Obrigatório:** Obrigatório

O método usado na validação de e-mail:

* `"verificationCode"` - Código OTP enviado por e-mail
* `"oneTimeLink"` - Link de uso único enviado por e-mail

#### `verificationCode`

**Tipo:** String
**Obrigatório:** Opcional

O código OTP gerado para a verificação de e-mail (presente somente quando `validationMethod` é `"verificationCode"`).

#### `expiresAt`

**Tipo:** Date
**Obrigatório:** Opcional

Data e hora de expiração do código de validação.

#### `redirectUrl`

**Tipo:** String
**Obrigatório:** Opcional

URL de redirecionamento após a validação bem-sucedida.

#### `webhookUrl`

**Tipo:** String
**Obrigatório:** Opcional

URL de webhook para notificações de status da validação.

#### `identityUrl`

**Tipo:** String
**Obrigatório:** Opcional

URL de verificação de identidade para etapas adicionais de verificação.

#### `requires2FA`

**Tipo:** Boolean
**Obrigatório:** Opcional

Indicador que define se a autenticação de dois fatores é obrigatória.

#### `ipAddress`

**Tipo:** String
**Obrigatório:** Opcional

Endereço IP do usuário que faz a validação.

#### `attempts`

**Tipo:** Number
**Obrigatório:** Opcional

Número de tentativas de validação realizadas.

#### `maxAttempts`

**Tipo:** Number
**Obrigatório:** Opcional

Número máximo de tentativas de validação permitidas.

#### `createdAt`

**Tipo:** Date
**Obrigatório:** Obrigatório

Data e hora de criação da validação de e-mail.

#### `updatedAt`

**Tipo:** Date
**Obrigatório:** Obrigatório

Data e hora da última atualização da validação de e-mail.

#### `validatedAt`

**Tipo:** Date
**Obrigatório:** Opcional

Data e hora em que a validação de e-mail foi concluída com sucesso.

### Objeto de exemplo

```json
{
  "_id": "email_validation_123456789",
  "client": "client_123456789",
  "project": "project_123456789",
  "projectFlow": "flow_123456789",
  "status": "validated",
  "email": "user@example.com",
  "type": "validation",
  "validationMethod": "verificationCode",
  "verificationCode": "123456",
  "expiresAt": "2024-01-15T11:30:00Z",
  "redirectUrl": "https://example.com/success",
  "webhookUrl": "https://example.com/webhook",
  "requires2FA": false,
  "ipAddress": "192.168.1.1",
  "attempts": 1,
  "maxAttempts": 3,
  "createdAt": "2024-01-15T10:30:00Z",
  "updatedAt": "2024-01-15T10:32:00Z",
  "validatedAt": "2024-01-15T10:32:00Z"
}
```
