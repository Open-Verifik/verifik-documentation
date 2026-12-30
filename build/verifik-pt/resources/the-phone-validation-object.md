# O Objeto Phone Validation

> Canonical docs: https://docs.verifik.co/verifik-pt/resources/the-phone-validation-object/
### Visão geral

O objeto Phone Validation representa o processo de verificação de números de telefone nos seus projetos Verifik. Este objeto contém todas as informações necessárias para acompanhar e gerenciar solicitações de verificação de telefone.

### Atributos

#### `client`

**Tipo:** string (id de referência)
**Obrigatório:** Somente leitura

A conta do cliente que possui esta validação de telefone. É definida automaticamente com base no seu token de autenticação.

#### `project`

**Tipo:** string (id de referência)
**Obrigatório:** Opcional

O projeto em que esta validação de telefone está sendo realizada. Opcional para envios **manuais / Smart Tools** (`POST /phone-validations/manual`).

#### `projectFlow`

**Tipo:** string (id de referência)
**Obrigatório:** Opcional

O fluxo de projeto em que esta validação de telefone está sendo realizada. Obrigatório na maioria dos fluxos baseados em projeto; omitido em envios manuais independentes.

#### `source`

**Tipo:** String
**Obrigatório:** Opcional (padrão: `"flow"`)

Como o OTP foi criado:

* `"manual"` — Smart Tools independente / `POST /phone-validations/manual`
* `"flow"` — Fluxo de projeto ou app-registration

#### `phoneGateway`

**Tipo:** String
**Obrigatório:** Opcional

Canal de entrega: `"sms"`, `"whatsapp"` ou `"none"`.

#### `phoneData`

**Tipo:** Object
**Obrigatório:** Opcional

Metadados do template. Para OTPs de WhatsApp/SMS, `phoneData.title` é o nome da empresa / seção exibido na mensagem (máx. 15 caracteres).

#### `status`

**Tipo:** String
**Obrigatório:** Obrigatório

O status atual do processo de validação de telefone. Pode ser:

* `"new"` - Solicitação de validação criada, mas ainda não processada (padrão)
* `"sent"` - Código de verificação foi enviado ao usuário
* `"validated"` - Telefone verificado com sucesso
* `"failed"` - Validação de telefone falhou ou expirou

#### `countryCode`

**Tipo:** String
**Obrigatório:** Obrigatório

O código de discagem internacional do número de telefone (ex.: "+1" para EUA, "+44" para Reino Unido, "+57" para Colômbia).

#### `phone`

**Tipo:** String
**Obrigatório:** Obrigatório

O número de telefone sendo validado (espaços são removidos automaticamente).

#### `type`

**Tipo:** String
**Obrigatório:** Obrigatório

O tipo de validação de telefone sendo realizada:

* `"validation"` - Validação geral de número de telefone
* `"login"` - Verificação de telefone durante o login do usuário
* `"onboarding"` - Verificação de telefone durante o cadastro do usuário

#### `validationMethod`

**Tipo:** String
**Obrigatório:** Obrigatório

O método usado para a validação de telefone:

* `"verificationCode"` - Código OTP enviado via SMS
* `"manual"` - Processo de verificação manual

#### `verificationCode`

**Tipo:** String
**Obrigatório:** Opcional

O código OTP gerado para a verificação de telefone (presente apenas quando `validationMethod` é `"verificationCode"`).

#### `expiresAt`

**Tipo:** Date
**Obrigatório:** Opcional

A data e hora de expiração do código de validação. Por padrão, isso é **10 minutos** após o OTP ser enviado ou reenviado. Use para exibir uma contagem regressiva na sua UI; após esse tempo, a verificação falha com `phoneValidation_has_expired`.

#### `redirectUrl`

**Tipo:** String
**Obrigatório:** Opcional

URL para redirecionar após a validação bem-sucedida.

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

Flag que indica se a autenticação de dois fatores é necessária.

#### `ipAddress`

**Tipo:** String
**Obrigatório:** Opcional

Endereço IP do usuário que realiza a validação.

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

Timestamp de quando a validação de telefone foi criada.

#### `updatedAt`

**Tipo:** Date
**Obrigatório:** Obrigatório

Timestamp de quando a validação de telefone foi atualizada pela última vez.

#### `validatedAt`

**Tipo:** Date
**Obrigatório:** Opcional

Timestamp de quando a validação de telefone foi concluída com sucesso.

### Objeto de exemplo

```json
{
  "_id": "66f0a1b2c3d4e5f678901234",
  "client": "66f0a1b2c3d4e5f678900000",
  "source": "manual",
  "status": "sent",
  "countryCode": "+57",
  "phone": "3001234567",
  "phoneGateway": "whatsapp",
  "type": "validation",
  "phoneData": {
    "title": "Company ABC"
  },
  "language": "en",
  "expiresAt": "2026-07-29T22:50:00.000Z",
  "createdAt": "2026-07-29T22:40:00.000Z",
  "updatedAt": "2026-07-29T22:40:00.000Z"
}
```
