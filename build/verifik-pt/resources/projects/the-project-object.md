# O objeto Project

> Canonical docs: https://docs.verifik.co/verifik-pt/resources/projects/the-project-object/
### Visão geral

O objeto Project representa os projetos da sua conta Verifik. É no projeto que ficam armazenadas todas as informações sobre a empresa ou entidade que usará os serviços de autenticação e validação gerados pela Verifik. Isso garante que a sua marca seja representada corretamente ao usar os serviços da Verifik.

### Atributos

#### `name`
**Tipo:** String
**Obrigatório:** Sim

Nome do projeto.

#### `allowedCountries`
**Tipo:** Array de String
**Obrigatório:** Sim

Países onde o cadastro é permitido (lista de permissão geográfica). Use nomes de países específicos (por exemplo `"Colombia"`, `"United States"`) ou `"All"` para permitir todos os países. Isso **não** configura automaticamente os tipos de documento aceitos: eles são definidos por país na etapa Documentos do fluxo de projeto.

#### `contactEmail`
**Tipo:** String
**Obrigatório:** Sim

E-mail principal do proprietário do projeto.

#### `privacyUrl`
**Tipo:** String
**Obrigatório:** Sim

Link para a sua política de privacidade.

#### `termsAndConditionsUrl`
**Tipo:** String
**Obrigatório:** Sim

Link para os seus termos e condições.

#### `client`
**Tipo:** string (id de referência)
**Obrigatório:** Sim

Referência ao cliente dono deste projeto.

#### `status`
**Tipo:** String
**Obrigatório:** Não

Status do projeto. Pode ser:
* `active` - O projeto está ativo
* `inactive` - O projeto está inativo
* `pending` - O projeto aguarda aprovação

#### `branding`
**Tipo:** Object
**Obrigatório:** Não

Informações de marca do projeto:
* `logo` - URL do logotipo do projeto
* `primaryColor` - Cor primária da marca
* `secondaryColor` - Cor secundária da marca
* `customDomain` - Domínio personalizado do projeto

#### `settings`
**Tipo:** Object
**Obrigatório:** Não

Configurações específicas do projeto (objeto aninhado legado em alguns exemplos da documentação):
* `timezone` - Fuso horário do projeto
* `webhookUrl` - URL de webhook padrão para notificações

#### `defaultLanguage`
**Tipo:** String
**Obrigatório:** Não

Idioma padrão da interface e dos e-mails de OTP no SmartEnroll / SmartAccess quando a requisição omite `language` e o usuário não salvou outra preferência no navegador. Valores comuns: `en`, `es`, `br`, `fr`, `ja`, `kr`, `cn`. Padrão: `"en"`. O usuário ainda pode mudar pelo seletor de idioma do fluxo; o SDK então envia esse `language` nas requisições de OTP.

#### `createdAt`
**Tipo:** Date
**Obrigatório:** Sim

Data e hora de criação do projeto.

#### `updatedAt`
**Tipo:** Date
**Obrigatório:** Sim

Data e hora da última atualização do projeto.

### Países permitidos

Use `"All"` para permitir o cadastro de todos os países. Entre os países mais usados estão:

| País | País | País |
|---------|---------|---------|
| "Argentina" | "Germany" | "Portugal" |
| "Australia" | "Guatemala" | "Puerto Rico" |
| "Austria" | "Honduras" | "Russia" |
| "Belgium" | "Ireland" | "Spain" |
| "Brazil" | "Italy" | "Sweden" |
| "Canada" | "Mexico" | "Switzerland" |
| "Chile" | "Netherlands" | "Trinidad and Tobago" |
| "Colombia" | "Nicaragua" | "United Kingdom" |
| "Costa Rica" | "Norway" | "United States" |
| "Ecuador" | "Panama" | "Uruguay" |
| "El Salvador" | "Paraguay" | "Venezuela" |
| "France" | "Peru" | "Vietnam" |
| "Yemen" | "Uzbekistan" | |

### Objeto de exemplo

```json
{
  "_id": "project_123456789",
  "name": "Example Project",
  "allowedCountries": ["Colombia", "United States"],
  "defaultLanguage": "en",
  "contactEmail": "test@verifik.co",
  "privacyUrl": "https://example.com/privacy",
  "termsAndConditionsUrl": "https://example.com/terms",
  "client": "client_123456789",
  "status": "active",
  "branding": {
    "logo": "https://example.com/logo.png",
    "primaryColor": "#007bff",
    "secondaryColor": "#6c757d",
    "customDomain": "auth.example.com"
  },
  "settings": {
    "timezone": "UTC",
    "webhookUrl": "https://example.com/webhook"
  },
  "createdAt": "2024-01-15T10:30:00Z",
  "updatedAt": "2024-01-15T10:30:00Z"
}
```
