# Fluxos de projeto

> Canonical docs: https://docs.verifik.co/verifik-pt/resources/project-flows/project-flows/
### Visão geral

Os fluxos de projeto são os modelos que definem como os usuários verificarão a identidade no seu sistema. Pense neles como o manual de instruções que diz à Verifik exatamente quais etapas seguir, quais informações coletar e quão rigorosa ser durante a verificação.

### Como funcionam os fluxos de projeto

Cada fluxo de projeto é um modelo de configuração que define toda a jornada de verificação do usuário. Quando alguém quer usar o seu sistema, a Verifik segue o fluxo de projeto passo a passo para garantir que a pessoa atenda aos seus requisitos de segurança e conformidade.

Atualmente, os fluxos de projeto aceitam estes tipos:

* **onboarding** - Para que novos usuários se cadastrem e criem contas
* **login** - Para usuários existentes acessarem o seu sistema

### O que os fluxos de projeto configuram

Os fluxos de projeto são sistemas de configuração completos que definem todos os aspectos do seu processo de verificação:

#### Experiência do usuário
* Quais formulários exibir e em que ordem
* Quais informações são obrigatórias e quais são opcionais
* Como os usuários podem enviar documentos
* Se são necessárias assinaturas

#### Configurações de segurança
* Quem pode acessar o seu sistema (lista de permissões/lista de bloqueio)
* O nível de rigor da verificação de identidade
* Quais verificações de segurança realizar
* Como lidar com atividades suspeitas

#### Opções de integração
* Quais bases de dados consultar
* Quais serviços externos usar
* Como lidar com falhas de verificação
* Lógica e regras de negócio personalizadas

### Endpoints da API

#### Criar um fluxo de projeto
```
POST https://api.verifik.co/v2/project-flows
```

#### Listar todos os fluxos de projeto
```
GET https://api.verifik.co/v2/project-flows
```

#### Obter um fluxo de projeto
```
GET https://api.verifik.co/v2/project-flows/{flowId}
```

#### Atualizar um fluxo de projeto
```
PUT https://api.verifik.co/v2/project-flows/{flowId}
```

### Estrutura do objeto de fluxo de projeto

```json
{
  "id": "flow_123456789",
  "name": "Standard Onboarding Flow",
  "type": "onboarding",
  "projectId": "proj_123456789",
  "steps": [
    {
      "type": "form",
      "name": "personal_info",
      "required": true,
      "fields": ["firstName", "lastName", "email", "phone"]
    },
    {
      "type": "document_verification",
      "name": "id_verification",
      "required": true,
      "documentTypes": ["passport", "drivers_license"]
    },
    {
      "type": "biometric_verification",
      "name": "selfie_verification",
      "required": true,
      "livenessDetection": true
    }
  ],
  "securitySettings": {
    "whitelistEnabled": false,
    "blacklistEnabled": true,
    "strictMode": true
  },
  "createdAt": "2024-01-15T10:30:00Z",
  "updatedAt": "2024-01-15T10:30:00Z"
}
```

### Casos de uso

- **Onboarding personalizado**: defina etapas de verificação específicas para novos usuários
- **Requisitos de conformidade**: atenda aos requisitos regulatórios de verificação de identidade
- **Gestão de riscos**: configure diferentes níveis de segurança conforme o tipo de usuário
- **Flexibilidade de integração**: personalize fluxos de verificação para diferentes necessidades de negócio
