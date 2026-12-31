# O objeto Project Flow

> Canonical docs: https://docs.verifik.co/verifik-pt/resources/project-flows/the-project-flow-object/
### Visão geral

O objeto Project Flow representa as configurações de fluxo dos projetos na Verifik. Os fluxos de projeto definem vários dados que a Verifik usará para realizar validações com tecnologias de autenticação sem senha e de prova de vida.

### Atributos

#### `project`
**Tipo:** string (id de referência)
**Obrigatório:** Sim

O projeto é o `_id` gerado quando um projeto é criado corretamente.

#### `type`
**Tipo:** String
**Obrigatório:** Sim

O tipo determina que serviço você deseja gerar neste fluxo de projeto. Pode ser:
* `"login"` - Para usuários existentes acessarem o seu sistema
* `"onboarding"` - Para novos usuários se cadastrarem e criarem contas

#### `status`
**Tipo:** String
**Obrigatório:** Sim

O status atual do fluxo de projeto. Pode ser:
* `"draft"` - O fluxo de projeto está em modo de rascunho
* `"active"` - O fluxo de projeto está ativo e pode ser usado
* `"paused"` - O fluxo de projeto está pausado

Somente projetos "active" podem ser usados.

#### `version`
**Tipo:** Number
**Obrigatório:** Não

Número da versão do fluxo de projeto. O padrão é 1.

#### `name`
**Tipo:** String
**Obrigatório:** Sim

Nome do fluxo de projeto para fins de identificação.

#### `description`
**Tipo:** String
**Obrigatório:** Não

Descrição do fluxo de projeto e de sua finalidade.

#### `configuration`
**Tipo:** Object
**Obrigatório:** Sim

Objeto de configuração com as definições específicas do fluxo:
* `emailVerification` - Configurações de verificação de e-mail
* `phoneVerification` - Configurações de verificação de telefone
* `biometricVerification` - Configurações de verificação biométrica
* `documentVerification` - Configurações de verificação de documento
* `securityThresholds` - Configurações dos limiares de segurança
* `searchModes` - Configurações dos modos de busca

#### `steps`
**Tipo:** Array
**Obrigatório:** Sim

Array de etapas que define a sequência do fluxo:
* `stepType` - Tipo da etapa (por exemplo, "email", "phone", "biometric", "document")
* `order` - Ordem da etapa no fluxo
* `required` - Indica se a etapa é obrigatória
* `config` - Configuração específica da etapa

#### `client`
**Tipo:** string (id de referência)
**Obrigatório:** Sim

Referência ao cliente proprietário deste fluxo de projeto.

#### `createdAt`
**Tipo:** Date
**Obrigatório:** Sim

Data e hora de criação do fluxo de projeto.

#### `updatedAt`
**Tipo:** Date
**Obrigatório:** Sim

Data e hora da última atualização do fluxo de projeto.

#### `documents`
**Tipo:** Object
**Obrigatório:** Não

Configurações de captura e verificação de documentos, incluindo `attemptLimit`, `verificationMethods`, `documentTypes`, `informationVerification`, `criminalHistoryVerification`, `screening`, `colombianBarcodeValidation` e **`documentLiveness`** (`{ enabled, validateScreenReplay, validatePrintedCopy, validatePortraitSubstitution, validateDigitalManipulation, screenReplayCalibration, printedCopyCalibration, portraitSubstitutionCalibration, digitalManipulationCalibration, includeForensicReport, saveImage }`).

#### `liveness`
**Tipo:** Object
**Obrigatório:** Não

Configurações de prova de vida biométrica: `attemptLimit` (`1`–`5`), `minScore` (`0.52`–`0.9`), `searchMinScore` (`0.7`–`0.95`), `searchMode` (`"FAST" | "ACCURATE"`) e **`kycType`** (define entre KYC biométrico padrão e captura biométrica HumanID unificada).

#### `humanAuthn`
**Tipo:** Object
**Obrigatório:** Não

Configuração unificada do **HumanID (HumanAuthn)** incorporada aos fluxos do SmartEnroll:
* `enabled` (`Boolean`) — Ativa a emissão de credenciais HumanID de conhecimento zero ao concluir o onboarding.
* `mode` (`String`) — Modo da credencial (por exemplo, `"human_id"`, `"zk_face_proof"`).
* `outputFormat` (`String`) — Formato de saída (por exemplo, `"qr_code"`, `"raw"`).
* `tolerance` (`String`) — Tolerância da descriptografia biométrica (`"REGULAR"`, `"SOFT"`, `"HARD"`).
* `publicDataKeys` (`String[]`) — Campos não sensíveis incorporados como metadados públicos no artefato HumanID.
* `livenessAtCreation` (`Boolean`) — Exige prova de vida biométrica antes de gerar a credencial HumanID.

#### `storage`
**Tipo:** Object
**Obrigatório:** Não

Backend de armazenamento das credenciais HumanID geradas:
* `provider` (`"ipfs" | "cloud" | "none"`) — Mantém a prova criptografada no IPFS (`"ipfs"`), no armazenamento em nuvem gerenciado pela Verifik (`"cloud"`) ou a retorna de forma efêmera, sem armazenamento (`"none"`).

#### `onboardingSettings`
**Tipo:** Object
**Obrigatório:** Não

Comportamento da UX de onboarding hospedado, opções para pular o KYC, links de retomada e preferências de redirecionamento ao concluir.

#### `emailTemplates`
**Tipo:** Object (mapa indexado pelo código do idioma)
**Obrigatório:** Não

Textos personalizados do e-mail de OTP por idioma (por exemplo, `en`, `es`). Cada entrada pode incluir campos como `subject`, `message` e `greeting`. Editar um idioma no editor de modelos de e-mail do painel salva os textos personalizados nessa chave; isso **não** define um idioma de envio padrão. Os e-mails de OTP reais usam o `language` da solicitação de registro ou de validação de e-mail (o SDK hospedado envia o idioma da interface da pessoa que se registra). A prévia e **Enviar teste** usam o idioma selecionado no editor.

#### `emailTemplateDesign`
**Tipo:** String
**Obrigatório:** Não

Variante de layout do e-mail de OTP (por exemplo, `standard` ou `custom`). Aplica-se à forma como os campos do modelo são renderizados; a seleção de idioma continua vindo do `language` da requisição.

### Objeto de exemplo

```json
{
  "_id": "project_flow_123456789",
  "project": "project_123456789",
  "type": "onboarding",
  "status": "active",
  "version": 3,
  "name": "Complete Onboarding Flow",
  "description": "Full onboarding flow with email, phone, and biometric verification",
  "configuration": {
    "emailVerification": {
      "enabled": true,
      "required": true,
      "method": "verificationCode"
    },
    "phoneVerification": {
      "enabled": true,
      "required": true,
      "method": "sms",
      "countryCode": "+1"
    },
    "biometricVerification": {
      "enabled": true,
      "required": true,
      "livenessDetection": true,
      "antiSpoofing": true
    },
    "documentVerification": {
      "enabled": true,
      "required": true,
      "documentTypes": ["id", "passport", "driver_license"]
    },
    "securityThresholds": {
      "livenessScore": 0.8,
      "biometricScore": 0.85,
      "documentScore": 0.9
    }
  },
  "steps": [
    {
      "stepType": "email",
      "order": 1,
      "required": true,
      "config": {
        "verificationMethod": "verificationCode"
      }
    },
    {
      "stepType": "phone",
      "order": 2,
      "required": true,
      "config": {
        "verificationMethod": "sms"
      }
    },
    {
      "stepType": "biometric",
      "order": 3,
      "required": true,
      "config": {
        "livenessDetection": true
      }
    },
    {
      "stepType": "document",
      "order": 4,
      "required": true,
      "config": {
        "documentTypes": ["id", "passport"]
      }
    }
  ],
  "documents": {
    "attemptLimit": 3,
    "documentLiveness": {
      "enabled": true,
      "validateScreenReplay": true,
      "validatePrintedCopy": true,
      "validatePortraitSubstitution": true,
      "validateDigitalManipulation": true,
      "screenReplayCalibration": "REGULAR",
      "includeForensicReport": true
    }
  },
  "liveness": {
    "attemptLimit": 3,
    "minScore": 0.7,
    "kycType": "standard"
  },
  "humanAuthn": {
    "enabled": true,
    "mode": "human_id",
    "outputFormat": "qr_code",
    "tolerance": "REGULAR",
    "publicDataKeys": ["documentType", "country"],
    "livenessAtCreation": true
  },
  "storage": {
    "provider": "cloud"
  },
  "onboardingSettings": {
    "allowResume": true
  },
  "client": "client_123456789",
  "createdAt": "2024-01-15T10:30:00Z",
  "updatedAt": "2024-01-15T10:30:00Z"
}
```
