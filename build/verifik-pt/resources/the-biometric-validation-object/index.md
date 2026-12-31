# O objeto Biometric Validation

> Canonical docs: https://docs.verifik.co/verifik-pt/resources/the-biometric-validation-object/
### Visão geral

O objeto Biometric Validation representa o processo de verificação da identidade dos usuários por meio de dados biométricos nos seus projetos Verifik. Ele contém todas as informações necessárias para acompanhar e gerenciar solicitações de verificação biométrica, incluindo reconhecimento facial e prova de vida.

### Atributos

#### `client`
Tipo: string (id de referência)
Required: Read-Only

A conta de cliente proprietária desta validação biométrica. É definida automaticamente com base no seu token de autenticação.

#### `project`
Tipo: string (id de referência)
Obrigatório: não

O projeto em que esta validação biométrica está sendo realizada. É o `_id` gerado na criação do projeto.

#### `projectFlow`
Tipo: string (id de referência)
Obrigatório: sim

O fluxo de projeto em que esta validação biométrica está sendo realizada. É o `_id` gerado na criação do fluxo de projeto.

#### `livenessSession`
Tipo: string (id de referência)
Obrigatório: não

A sessão de prova de vida associada a esta validação biométrica. Ela acompanha o processo de prova de vida do usuário.

#### `appRegistration`
Tipo: string (id de referência)
Obrigatório: não

O registro de aplicativo vinculado a esta validação biométrica. Ele conecta a validação a um processo específico de registro de usuário.

#### `status`
Tipo: String
Obrigatório: sim

O status atual do processo de validação biométrica. Pode ser:

* `"new"` - Solicitação de validação criada, mas ainda não processada (padrão)
* `"pending"` - A validação está em andamento
* `"completed"` - Validação biométrica concluída com sucesso
* `"failed"` - Falha na validação biométrica
* `"expired"` - A sessão de validação expirou

#### `identifier`
Tipo: String
Obrigatório: sim

Um identificador único do usuário ou da sessão (por exemplo, e-mail, telefone ou ID personalizado).

#### `type`
Tipo: String
Obrigatório: sim

O tipo de validação biométrica realizada:

* `"validation"` - Validação biométrica geral de identidade
* `"login"` - Verificação biométrica durante a autenticação do usuário
* `"onboarding"` - Verificação biométrica durante o cadastro do usuário

#### `expiresAt`
Tipo: Date
Obrigatório: não

Data e hora de expiração da sessão de validação.

#### `redirectUrl`
Tipo: String
Obrigatório: não

URL de redirecionamento após a validação bem-sucedida.

#### `webhookUrl`
Tipo: String
Obrigatório: não

URL de webhook para notificações de status da validação.

#### `requires2FA`
Type: Boolean
Obrigatório: não

Indicador que define se a autenticação de dois fatores é obrigatória.

#### `ipAddress`
Tipo: String
Obrigatório: não

Endereço IP do usuário que faz a validação.

#### `sendViaEmail`
Type: Boolean
Obrigatório: não

Sinalizador para enviar o link de validação por e-mail.

#### `email`
Tipo: String
Obrigatório: não

Endereço de e-mail para envio do link de validação (obrigatório se sendViaEmail for true).

#### `language`
Tipo: String
Obrigatório: não

Idioma dos modelos de e-mail (en/es). O padrão é "en".

#### `biometricData`
Type: Object
Obrigatório: não

Contém os dados biométricos e os resultados da verificação:

* `faceImage` - Imagem facial codificada em base64
* `template` - Dados do template biométrico
* `quality` - Pontuação de qualidade da imagem
* `livenessScore` - Pontuação de prova de vida

#### `verificationResults`
Type: Object
Obrigatório: não

Contém os resultados da verificação:

* `livenessDetection` - Resultado da prova de vida
* `identityMatch` - Resultado da correspondência de identidade
* `qualityScore` - Pontuação geral de qualidade
* `antiSpoofing` - Resultado da detecção antifraude (anti-spoofing)

#### `riskScore`
Tipo: Number
Obrigatório: não

Pontuação de avaliação de risco da validação.

#### `createdAt`
Tipo: Date
Obrigatório: sim

Data e hora de criação da validação biométrica.

#### `updatedAt`
Tipo: Date
Obrigatório: sim

Data e hora da última atualização da validação biométrica.

#### `completedAt`
Tipo: Date
Obrigatório: não

Data e hora em que a validação biométrica foi concluída com sucesso.

### Objeto de exemplo

```json
{
  "_id": "biometric_validation_123456789",
  "client": "client_123456789",
  "project": "project_123456789",
  "projectFlow": "flow_123456789",
  "livenessSession": "liveness_123456789",
  "appRegistration": "reg_123456789",
  "status": "completed",
  "identifier": "user@example.com",
  "type": "validation",
  "expiresAt": "2024-01-15T11:30:00Z",
  "redirectUrl": "https://example.com/success",
  "webhookUrl": "https://example.com/webhook",
  "requires2FA": false,
  "ipAddress": "192.168.1.1",
  "sendViaEmail": true,
  "email": "user@example.com",
  "language": "en",
  "biometricData": {
    "faceImage": "base64_encoded_image",
    "template": "biometric_template_data",
    "quality": "good",
    "livenessScore": 0.95
  },
  "verificationResults": {
    "livenessDetection": "passed",
    "identityMatch": "passed",
    "qualityScore": 0.95,
    "antiSpoofing": "passed"
  },
  "riskScore": 0.05,
  "createdAt": "2024-01-15T10:30:00Z",
  "updatedAt": "2024-01-15T10:32:00Z",
  "completedAt": "2024-01-15T10:32:00Z"
}
```
