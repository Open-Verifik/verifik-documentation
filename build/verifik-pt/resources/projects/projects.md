# Projetos

> Canonical docs: https://docs.verifik.co/verifik-pt/resources/projects/projects/
### Visão geral

Os projetos são a base do seu sistema Verifik: eles contêm todas as informações essenciais sobre a sua empresa ou organização, que serão usadas em todos os seus serviços de verificação. Pense neles como o perfil da sua empresa, que garante que a sua marca seja representada de forma correta e legal ao usar os serviços da Verifik.

### Como funcionam os projetos

Cada projeto reúne a identidade, a marca e as informações legais da sua empresa. Quando os usuários passam por processos de verificação, a Verifik usa as configurações do projeto para exibir a sua marca, enviar comunicações e garantir a conformidade com os requisitos legais.

### O que os projetos armazenam

Os projetos são perfis completos de empresa que definem todos os aspectos de como a sua marca aparece para os usuários:

#### Identidade da empresa
* Nome e informações de contato da sua empresa
* Endereços legais e dados da empresa
* E-mail de contato para suporte e comunicações
* Links para a política de privacidade e os termos de serviço

#### Marca e design
* Logotipo e identidade visual da empresa
* Esquemas de cores para botões, texto e fundos
* Imagens personalizadas e posicionamento
* Aparência geral da sua interface de verificação

#### Jurídico e conformidade
* Requisitos da política de privacidade
* Links para os termos e condições
* Informações do encarregado de proteção de dados
* Configurações de conformidade regulatória

### Endpoints da API

#### Criar um projeto
```
POST https://api.verifik.co/v2/projects
```

#### Listar todos os projetos
```
GET https://api.verifik.co/v2/projects
```

#### Obter um projeto
```
GET https://api.verifik.co/v2/projects/{projectId}
```

#### Atualizar um projeto
```
PUT https://api.verifik.co/v2/projects/{projectId}
```

### Estrutura do objeto de projeto

```json
{
  "id": "proj_123456789",
  "name": "My Company",
  "description": "Company verification project",
  "logo": "https://example.com/logo.png",
  "primaryColor": "#0066CC",
  "secondaryColor": "#FFFFFF",
  "contactEmail": "support@mycompany.com",
  "privacyPolicyUrl": "https://mycompany.com/privacy",
  "termsOfServiceUrl": "https://mycompany.com/terms",
  "dataProtectionOfficer": {
    "name": "John Doe",
    "email": "dpo@mycompany.com",
    "address": "123 Main St, City, State"
  },
  "createdAt": "2024-01-15T10:30:00Z",
  "updatedAt": "2024-01-15T10:30:00Z"
}
```

### Casos de uso

- **Consistência da marca**: garanta que a sua marca apareça corretamente em todos os fluxos de verificação
- **Conformidade legal**: atenda aos requisitos regulatórios de proteção de dados
- **Experiência do usuário**: ofereça aos seus usuários uma experiência fluida e com a sua marca
- **Suporte multi-tenant**: gerencie vários projetos para diferentes unidades de negócio
