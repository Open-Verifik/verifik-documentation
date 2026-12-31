# O objeto App Registration

> Canonical docs: https://docs.verifik.co/verifik-pt/resources/the-app-registration-object/
### Visão geral

O objeto App Registration representa os processos de registro de usuários nos seus projetos Verifik. Ele contém todas as informações necessárias para acompanhar e gerenciar as solicitações de registro e os processos de validação associados.

### Atributos

#### `client`
**Tipo:** string (id de referência)
**Obrigatório:** Sim

O cliente associado a este registro.

#### `project`
**Tipo:** string (id de referência)
**Obrigatório:** Sim

O projeto ao qual este registro pertence.

#### `projectFlow`
**Tipo:** string (id de referência)
**Obrigatório:** Sim

A configuração de fluxo específica deste registro.

#### `smartLink`
**Tipo:** String
**Obrigatório:** Não

Referência a um **OneTimeLink** (`link.verifik.co`) quando o registro foi criado por meio desse produto. Esta **não** é a URL de continuação do SmartEnroll hospedado. Para retomar uma sessão `/verify/{projectId}` incompleta, chame [Reenviar um link de registro de aplicativo](/verifik-pt/resources/app-registrations/resend-an-app-registration-link).

#### `status`
**Tipo:** String
**Obrigatório:** Sim

O status atual do processo de registro. Pode ser:
* `STARTED` - Solicitação de registro criada, mas ainda não processada
* `ONGOING` - O registro está em andamento
* `COMPLETED` - Registro concluído com sucesso
* `COMPLETED_WITHOUT_KYC` - Registro concluído sem verificação KYC
* `FAILED` - Falha no registro
* `NEEDS_MANUAL_VERIFICATION` - O registro exige revisão manual
* `EXPIRED` - A sessão de registro expirou

#### `email`
**Tipo:** String
**Obrigatório:** Não

O endereço de e-mail do usuário a ser registrado. É obrigatório informar `email` ou `phone`.

#### `phone`
**Tipo:** String
**Obrigatório:** Não

O número de telefone do usuário a ser registrado. É obrigatório informar `email` ou `phone`.

#### `countryCode`
**Tipo:** String
**Obrigatório:** Não

O código do país associado ao número de telefone. Obrigatório se `phone` for informado. Formato: `+123`

#### `fullName`
**Tipo:** String
**Obrigatório:** Não

O nome completo da pessoa que está sendo registrada. Como alternativa, use `firstName` e `lastName`.

#### `firstName`
**Tipo:** String
**Obrigatório:** Não

O primeiro nome da pessoa a ser registrada.

#### `lastName`
**Tipo:** String
**Obrigatório:** Não

O sobrenome da pessoa a ser registrada.

#### `language`
**Tipo:** String
**Obrigatório:** Não

Idioma usado no OTP e nos e-mails relacionados a este registro (valores comuns: `en`, `es`; o backend também aceita `fr`, `br`, `ja` e outros). O SDK do SmartEnroll hospedado define este valor com base no idioma ativo da interface da pessoa que se registra. Editar uma aba de idioma no editor de modelos de e-mail do fluxo de projeto apenas salva os textos personalizados daquele idioma; não altera o idioma enviado. Padrão: `"en"`.

#### `currentStep`
**Tipo:** String
**Obrigatório:** Sim

A etapa atual do processo de registro.

#### `informationValidation`
**Tipo:** string (id de referência)
**Obrigatório:** Não

Referência ao objeto Information Validation, caso informações básicas tenham sido coletadas.

#### `emailValidation`
**Tipo:** string (id de referência)
**Obrigatório:** Não

Referência ao objeto Email Validation, caso a validação de e-mail tenha sido realizada.

#### `phoneValidation`
**Tipo:** string (id de referência)
**Obrigatório:** Não

Referência ao objeto Phone Validation, caso a validação de telefone tenha sido realizada.

#### `biometricValidation`
**Tipo:** string (id de referência)
**Obrigatório:** Não

Referência ao objeto Biometric Validation, caso a validação biométrica tenha sido realizada.

#### `documentValidation`
**Tipo:** string (id de referência)
**Obrigatório:** Não

Referência ao objeto Document Validation, caso a validação de documento tenha sido realizada.

#### `person`
**Tipo:** string (id de referência)
**Obrigatório:** Não

Referência ao objeto Person criado durante a validação biométrica.

#### `assignedCollection`
**Tipo:** string (id de referência)
**Obrigatório:** Não

Referência à Collection atribuída para armazenar os dados biométricos.

#### `zelfKey`
**Tipo:** Object ou null
**Obrigatório:** Não

Preenchido quando o **HumanID (`humanAuthn`)** unificado está habilitado no `ProjectFlow`. Contém os metadados da credencial HumanID gerada (`enabled`, `mode`, `outputFormat`, `storageProvider` `"ipfs" | "cloud" | "none"` e a URI da prova ou referência do QR). Também é incluído no payload do webhook `onboarding_app_registration_completed`.

#### `manualReviewLog`
**Tipo:** Array de Object
**Obrigatório:** Não

Trilha de auditoria imutável das decisões de verificação manual da equipe e das transições de status `adminOverride` (ID do revisor, status anterior, novo status, motivo/observação e data e hora).

#### `createdAt`
**Tipo:** Date
**Obrigatório:** Sim

Data e hora de criação do registro de aplicativo.

#### `updatedAt`
**Tipo:** Date
**Obrigatório:** Sim

Data e hora da última atualização do registro de aplicativo.

### Objeto de exemplo

```json
{
  "_id": "app_registration_123456789",
  "client": "client_123456789",
  "project": "project_123456789",
  "projectFlow": "flow_123456789",
  "smartLink": "smart_link_123456789",
  "status": "COMPLETED",
  "email": "user@example.com",
  "phone": "1234567890",
  "countryCode": "+1",
  "fullName": "John Doe",
  "language": "en",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "emailValidation": "email_validation_123456789",
  "phoneValidation": "phone_validation_123456789",
  "biometricValidation": "biometric_validation_123456789",
  "documentValidation": "document_validation_123456789",
  "zelfKey": {
    "enabled": true,
    "mode": "human_id",
    "outputFormat": "qr_code",
    "storageProvider": "cloud"
  },
  "manualReviewLog": [],
  "ipAddress": "192.168.1.1",
  "userAgent": "Mozilla/5.0...",
  "expiresAt": "2024-01-15T11:30:00Z",
  "createdAt": "2024-01-15T10:30:00Z",
  "updatedAt": "2024-01-15T10:32:00Z",
  "completedAt": "2024-01-15T10:32:00Z"
}
```
