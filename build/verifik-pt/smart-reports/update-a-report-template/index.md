# Atualizar um template de relatório

> Atualize os metadados, seções, configuração de tema ou definições de PDF de um template de Smart Report personalizado
> Canonical docs: https://docs.verifik.co/verifik-pt/smart-reports/update-a-report-template/

### Endpoint

**PUT** `https://api.verifik.co/v2/smart-report-templates/{id}`

O proxy do Smart-Agent (https://ai.verifik.co) expõe os mesmos caminhos /v2/... e exige o seu próprio cabeçalho Authorization: Bearer .

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | ObjectId do template de Smart Report. |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `name` | `string` | No | — | Nome de exibição atualizado do template. Máximo de 150 caracteres. Example: `Colombia Driver Onboarding Report v2`. |
| `description` | `string` | No | — | Descrição atualizada do template. Máximo de 500 caracteres. |
| `batchConfiguration` | `string` | No | — | ObjectId de uma configuração SmartBatch associada. |
| `country` | `string` | No | — | Identificador ou rótulo do país. Máximo de 60 caracteres. |
| `category` | `string` | No | — | Domínio de verificação: "citizen", "company" ou "vehicle". |
| `isActive` | `boolean` | No | — | Ativa ou desativa o template. Example: `true`. |
| `logo` | `string` | No | — | URL do logotipo da marca ou data URI em base64. |
| `primaryColor` | `string` | No | — | Cor hexadecimal de destaque principal da marca. Example: `#0F766E`. |
| `identityColor` | `string` | No | — | Cor hexadecimal de destaque secundário/identidade. |
| `pageBackgroundColor` | `string` | No | — | Cor hexadecimal do fundo da página. |
| `header` | `object` | No | — | Configuração personalizada de layout e conteúdo do cabeçalho. |
| `footer` | `object` | No | — | Configuração personalizada de layout e conteúdo do rodapé. |
| `legend` | `string` | No | — | Texto de legenda no rodapé ou aviso de conformidade. Máximo de 2000 caracteres. |
| `legendPosition` | `string` | No | — | Alinhamento da legenda: "left", "center" ou "right". |
| `termsAndConditions` | `string` | No | — | Texto dos termos e condições legais. Máximo de 4000 caracteres. |
| `termsPosition` | `string` | No | — | Alinhamento dos termos: "left", "center" ou "right". |
| `sections` | `object[]` | No | — | Array de objetos ReportSection (id, type, order, dataPath, label, staticContent, columns, columnsPerRow, keyOverrides, valueRules, chartKind, style, condition, frame, etc.). |
| `pageSize` | `string` | No | — | Tamanho do papel do PDF: "A4", "Letter" ou "Legal". |
| `layoutVersion` | `integer` | No | — | Versão do renderizador de layout: 1 ou 2. |
| `orientation` | `string` | No | — | Orientação da página: "portrait" ou "landscape". |
| `margins` | `object` | No | — | Objeto de margens ` { "top": 40, "right": 40, "bottom": 40, "left": 40 } `. |
| `pdfEngine` | `string` | No | — | Motor de renderização de PDF: "puppeteer" ou "pdfkit". |
| `showPageNumbers` | `boolean` | No | — | Exibe números de página nos PDFs renderizados. |
| `pageNumberPosition` | `string` | No | — | Posição do número de página: "top-left", "top-center", "top-right", "bottom-left", "bottom-center" ou "bottom-right". |
| `pageNumberDivider` | `boolean / string` | No | — | Configuração do divisor do número de página. |
| `watermark` | `object` | No | — | Configurações da camada de marca d'água. |
| `security` | `object` | No | — | Configurações de proteção do PDF ` { "enabled": true, "password": "..." } . Enviar "******" ou omitir password` preserva a senha criptografada existente. |
| `signature` | `object` | No | — | Configuração do bloco de assinatura. |
| `logoSettings` | `object` | No | — | Configuração de tamanho e posicionamento do logotipo. |
| `sheetImages` | `object[]` | No | — | Recursos de imagem incorporados ao template. Máximo de 12 itens. |
| `customFonts` | `object[]` | No | — | Declarações de fontes personalizadas (Google Fonts, URL externa ou arquivo enviado). Máximo de 6 itens. |
| `headerLogos` | `object[]` | No | — | Logotipos adicionais exibidos no cabeçalho. Máximo de 16 itens. |
| `bodyTopPadding` | `number` | No | — | Espaçamento superior aplicado ao corpo do documento, de 0 a 600. |
| `sampleData` | `object` | No | — | Payload de verificação de exemplo armazenado com o template para pré-visualizações e downloads de amostra. |
| `endpointDesign` | `object` | No | — | Metadados de apresentação específicos do endpoint. |
| `reportTheme` | `string / object` | No | — | ID da predefinição de tema ("premium_dark", "light_cards", "editorial", "dashboard") ou objeto (id, scoreScale, scoreEnabled, scoreProfile, locale, density, eyebrow, coverTitle, headlines, legalNote, showVerifiedBadge, showWeights, showDeductions, showFields, showHowItWorks, blocks, tokens). |

### Example Path Parameters

```json
{
  "id": "id_123456"
}
```

### Example Request Body

```json
{
  "name": "Colombia Driver Onboarding Report v2",
  "primaryColor": "#0F766E",
  "isActive": true,
  "security": {
    "enabled": true,
    "password": "******"
  },
  "reportTheme": {
    "id": "light_cards",
    "scoreEnabled": true,
    "scoreProfile": "cabify_driver",
    "scoreScale": "percent",
    "density": "compact"
  }
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "_id": "67c1f94b2d8a1c0012a4b301",
    "client": "507f1f77bcf86cd799439013",
    "name": "Colombia Driver Onboarding Report v2",
    "primaryColor": "#0F766E",
    "isActive": true,
    "security": {
      "enabled": true
    },
    "reportTheme": {
      "id": "light_cards",
      "scoreEnabled": true,
      "scoreProfile": "cabify_driver",
      "scoreScale": "percent",
      "density": "compact"
    },
    "updatedAt": "2026-09-10T04:10:00.000Z"
  }
}
```

#### 401

```json
{
  "message": "Unauthorized",
  "code": "Unauthorized"
}
```

#### 403

```json
{
  "message": "system_template_readonly",
  "code": "Forbidden"
}
```

#### 404

```json
{
  "message": "not_found",
  "code": "NotFound"
}
```

#### 409

```json
{
  "message": "\"pageSize\" must be one of [A4, Letter, Legal]",
  "code": "MissingParameter"
}
```

Atualize um template de Smart Report personalizado pertencente à sua conta de cliente. Envie qualquer subconjunto de metadados atualizáveis, `sections` de layout, `reportTheme`, `sampleData` ou opções de renderização de PDF; os campos omitidos no payload mantêm seus valores atuais.

Em pipelines headless e de IA, use este endpoint para iterar sobre layouts gerados por [Gerar layout do template](/verifik-pt/smart-reports/generate-template-layout), atualizar ativos da marca (`logo`, `primaryColor`, `customFonts`), atualizar vínculos do `SmartBatch` ou alternar `isActive`. Templates `"System"` integrados são somente leitura e retornam `403` (`system_template_readonly`) caso sejam alvo de atualização.

### Notas

- Passar `security.password: "******"` ou omitir `security.password` preserva a senha criptografada existente do template em vez de sobrescrevê-la.
- Templates `"System"` integrados não podem ser atualizados (`403` `system_template_readonly`). Crie uma cópia personalizada via [Criar um template de relatório](/verifik-pt/smart-reports/create-a-report-template) ao personalizar um modelo inicial de sistema.
- Armazene auxiliares de pré-visualização (`scoreScale`, `themeTokens`, `scoreSettings`) dentro de `reportTheme` (`scoreScale`, `tokens`, `scoreEnabled`/`scoreProfile`) ao salvar alterações.

### Relacionados

- [Visão geral do SmartReports](/verifik-pt/smart-reports)
- [Guia da API Headless](/verifik-pt/smart-reports/headless-api-guide)
- [MCP e Agentes de IA](/verifik-pt/smart-reports/mcp-and-ai-agents)
- [Webhooks do SmartReports](/verifik-pt/resources/smart-reports-webhooks)
- [Consultar um template de relatório](/verifik-pt/smart-reports/retrieve-a-report-template)
- [Gerar layout do template](/verifik-pt/smart-reports/generate-template-layout)
- [Pré-visualizar HTML do template](/verifik-pt/smart-reports/preview-template-html)
- [Excluir um template de relatório](/verifik-pt/smart-reports/delete-a-report-template)

Referência Markdown em texto simples

### Endpoint

```
PUT https://api.verifik.co/v2/smart-report-templates/{id}
```

- Parâmetros de caminho: `id`
- Body params: `name`, `description`, `batchConfiguration`, `country`, `category`, `isActive`, `logo`, `primaryColor`, `identityColor`, `pageBackgroundColor`, `header`, `footer`, `legend`, `legendPosition`, `termsAndConditions`, `termsPosition`, `sections`, `pageSize`, `layoutVersion`, `orientation`, `margins`, `pdfEngine`, `showPageNumbers`, `pageNumberPosition`, `pageNumberDivider`, `watermark`, `security`, `signature`, `logoSettings`, `sheetImages`, `customFonts`, `headerLogos`, `bodyTopPadding`, `sampleData`, `endpointDesign`, `reportTheme`
