# Registros de aplicativo

> Gerencie sessões de registro e fluxos de onboarding de usuários

> Canonical docs: https://docs.verifik.co/verifik-pt/resources/app-registrations/app-registrations/
### Visão geral

Os registros de aplicativo (App Registrations) são sessões individuais de usuários no sistema da Verifik que permitem às pessoas passar pelo **processo de onboarding e verificação** configurado no seu fluxo de projeto. Pense neles como a jornada real do usuário pelo seu sistema de cadastro de novos usuários.

### Como funcionam os registros de aplicativo

Cada registro de aplicativo representa a tentativa de um único usuário de **criar uma conta e verificar sua identidade** usando o fluxo de projeto configurado. Quando alguém deseja **se cadastrar no seu sistema pela primeira vez**, a Verifik cria um registro de aplicativo para acompanhar o progresso nas etapas de verificação.

Atualmente, os registros de aplicativo são destinados a:

* **onboarding** - Para que novos usuários se cadastrem e criem contas

### O que os registros de aplicativo acompanham

Os registros de aplicativo são sistemas abrangentes de acompanhamento dos processos de verificação de novos usuários:

#### Progresso do usuário:
* Preenchimento do formulário de registro
* Status da verificação de documentos (identidade, passaporte, carteira de motorista)
* Resultados da verificação biométrica (selfie + prova de vida)
* Progresso da coleta de informações básicas
* Formulários personalizados e assinaturas
* Resultados da verificação de antecedentes criminais

#### Monitoramento de segurança:
* Sinais de alerta e preocupações de segurança
* Tentativas de validação com falha
* Controle de acesso e acompanhamento de tentativas
* Detecção e prevenção de fraudes

### Endpoints da API

#### Criar um registro de aplicativo
```
POST https://api.verifik.co/v2/app-registrations
```

#### Listar todos os registros de aplicativo
```
GET https://api.verifik.co/v2/app-registrations
```

#### Consultar um registro de aplicativo
```
GET https://api.verifik.co/v2/app-registrations/{id}
```

#### Sincronizar o status de um registro de aplicativo
```
PUT https://api.verifik.co/v2/app-registrations/{id}/sync
```

#### Reenviar um link de registro de aplicativo
```
POST https://api.verifik.co/v2/app-registrations/{id}/resend-link
```

Use esta chamada para gerar uma nova URL hospedada do SmartEnroll quando o usuário tiver saído no meio do fluxo. Veja [Retomar um cadastro incompleto](/verifik-pt/smartenroll/resume).

### Estrutura do objeto de registro de aplicativo

```json
{
  "id": "reg_123456789",
  "userId": "user_123456789",
  "projectId": "proj_123456789",
  "flowId": "flow_123456789",
  "status": "completed",
  "steps": [
    {
      "type": "personal_info",
      "status": "completed",
      "timestamp": "2024-01-15T10:30:00Z"
    },
    {
      "type": "document_verification",
      "status": "completed",
      "timestamp": "2024-01-15T10:32:00Z"
    },
    {
      "type": "biometric_verification",
      "status": "completed",
      "timestamp": "2024-01-15T10:35:00Z"
    }
  ],
  "verificationResults": {
    "documentVerification": "passed",
    "biometricVerification": "passed",
    "livenessDetection": "passed"
  },
  "createdAt": "2024-01-15T10:30:00Z",
  "completedAt": "2024-01-15T10:35:00Z"
}
```

### Casos de uso

- **Onboarding de usuários**: registro e verificação completos de novos usuários
- **Verificação de identidade**: verifique a identidade do usuário por vários métodos
- **Conformidade**: atenda às exigências regulatórias de verificação de usuários
- **Prevenção de fraudes**: detecte e previna registros fraudulentos
