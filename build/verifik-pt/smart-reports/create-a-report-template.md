# Criar um template de relatório

> Crie um template de Smart Report personalizado com identidade visual, seções de layout, configuração de tema e definições de PDF
> Canonical docs: https://docs.verifik.co/verifik-pt/smart-reports/create-a-report-template/

### Endpoint

**POST** `https://api.verifik.co/v2/smart-report-templates`

O proxy do Smart-Agent (https://ai.verifik.co) expõe os mesmos caminhos /v2/... e exige o seu próprio cabeçalho Authorization: Bearer .

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `name` | `string` | Yes | — | Nome de exibição do template. Máximo de 150 caracteres. Example: `Colombia Driver Onboarding Report`. |
| `description` | `string` | No | — | Descrição legível do template. Máximo de 500 caracteres. Example: `Themed driver verification report for fleet onboarding`. |
| `batchConfiguration` | `string` | No | — | ObjectId de uma configuração SmartBatch associada. |
| `country` | `string` | No | — | Identificador ou rótulo do país. Máximo de 60 caracteres. Example: `CO`. |
| `category` | `string` | No | — | Domínio de verificação: "citizen", "company" ou "vehicle". |
| `isActive` | `boolean` | No | — | Se o template está ativo. O padrão é true. |
| `logo` | `string` | No | — | URL do logotipo da marca ou data URI em base64. |
| `primaryColor` | `string` | No | — | Cor hexadecimal de destaque principal da marca. O padrão é "#4F46E5". |
| `identityColor` | `string` | No | — | Cor hexadecimal de destaque secundário/identidade. O padrão é "#000000". Example: `#111827`. |
| `pageBackgroundColor` | `string` | No | — | Cor hexadecimal do fundo da página. O padrão é "#ffffff". |
| `header` | `object` | No | — | Configuração personalizada de layout e conteúdo do cabeçalho. |
| `footer` | `object` | No | — | Configuração personalizada de layout e conteúdo do rodapé. |
| `legend` | `string` | No | — | Texto de legenda no rodapé ou aviso de conformidade. Máximo de 2000 caracteres. |
| `legendPosition` | `string` | No | — | Alinhamento da legenda: "left", "center" ou "right". |
| `termsAndConditions` | `string` | No | — | Texto dos termos e condições legais. Máximo de 4000 caracteres. |
| `termsPosition` | `string` | No | — | Alinhamento dos termos: "left", "center" ou "right". |
| `sections` | `object[]` | No | — | Array ordenado de objetos ReportSection que definem blocos de conteúdo e vinculações de dados (veja Propriedades de ReportSection). |
| `pageSize` | `string` | No | — | Tamanho do papel do PDF: "A4", "Letter" ou "Legal". O padrão é "A4". |
| `layoutVersion` | `integer` | No | — | Versão do renderizador de layout: 1 ou 2. |
| `orientation` | `string` | No | — | Orientação da página: "portrait" ou "landscape". O padrão é "portrait". |
| `margins` | `object` | No | — | Objeto de margens ` { "top": 40, "right": 40, "bottom": 40, "left": 40 } . O padrão é 40` nos quatro lados. |
| `pdfEngine` | `string` | No | — | Motor de renderização de PDF: "puppeteer" ou "pdfkit". O padrão é "puppeteer". |
| `showPageNumbers` | `boolean` | No | — | Exibe números de página nos PDFs renderizados. Example: `true`. |
| `pageNumberPosition` | `string` | No | — | Posição do número de página: "top-left", "top-center", "top-right", "bottom-left", "bottom-center" ou "bottom-right". |
| `pageNumberDivider` | `boolean / string` | No | — | Configuração do divisor do número de página. |
| `watermark` | `object` | No | — | Configurações da camada de marca d'água. |
| `security` | `object` | No | — | Configurações de criptografia de PDF ` { "enabled": true, "password": "..." } `. |
| `signature` | `object` | No | — | Configuração do bloco de assinatura. |
| `logoSettings` | `object` | No | — | Configuração de tamanho e posicionamento do logotipo. |
| `sheetImages` | `object[]` | No | — | Recursos de imagem incorporados ao template. Máximo de 12 itens. |
| `customFonts` | `object[]` | No | — | Declarações de fontes personalizadas (Google Fonts, URL externa ou arquivo enviado). Máximo de 6 itens. |
| `headerLogos` | `object[]` | No | — | Logotipos adicionais exibidos no cabeçalho. Máximo de 16 itens. |
| `bodyTopPadding` | `number` | No | — | Espaçamento superior aplicado ao corpo do documento, de 0 a 600. |
| `sampleData` | `object` | No | — | Payload de verificação de exemplo (inputData, results, batchName, rowIndex) usado como conjunto de dados de fallback para pré-visualizações e downloads de amostra. |
| `endpointDesign` | `object` | No | — | Metadados de apresentação específicos do endpoint. |
| `reportTheme` | `string / object` | No | — | ID da predefinição de tema ("premium_dark", "light_cards", "editorial", "dashboard") ou objeto completo de configuração do tema (veja Configuração de tema). |

### Example Request Body

```json
{
  "name": "Colombia Driver Onboarding Report",
  "description": "Relatório temático de verificação de motoristas para cadastro na frota",
  "country": "CO",
  "category": "citizen",
  "isActive": true,
  "pageSize": "A4",
  "layoutVersion": 2,
  "orientation": "portrait",
  "margins": {
    "top": 40,
    "right": 40,
    "bottom": 40,
    "left": 40
  },
  "pdfEngine": "puppeteer",
  "primaryColor": "#4F46E5",
  "identityColor": "#111827",
  "pageBackgroundColor": "#ffffff",
  "showPageNumbers": true,
  "pageNumberPosition": "bottom-right",
  "reportTheme": {
    "id": "light_cards",
    "scoreEnabled": true,
    "scoreProfile": "cabify_driver",
    "scoreScale": "percent",
    "locale": "en",
    "showVerifiedBadge": true
  },
  "sections": [
    {
      "id": "sec-header",
      "type": "header",
      "order": 0,
      "label": "Relatório de verificação de motorista"
    },
    {
      "id": "sec-score",
      "type": "scoreGauge",
      "order": 1,
      "label": "Pontuação da verificação"
    },
    {
      "id": "sec-subject",
      "type": "keyValueGrid",
      "order": 2,
      "label": "Dados da pessoa",
      "dataPath": "inputData",
      "columnsPerRow": 2
    }
  ]
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "_id": "67c1f94b2d8a1c0012a4b301",
    "client": "507f1f77bcf86cd799439013",
    "name": "Colombia Driver Onboarding Report",
    "description": "Themed driver verification report for fleet onboarding",
    "country": "CO",
    "category": "citizen",
    "isActive": true,
    "pageSize": "A4",
    "layoutVersion": 2,
    "orientation": "portrait",
    "margins": {
      "top": 40,
      "right": 40,
      "bottom": 40,
      "left": 40
    },
    "pdfEngine": "puppeteer",
    "primaryColor": "#4F46E5",
    "identityColor": "#111827",
    "pageBackgroundColor": "#ffffff",
    "showPageNumbers": true,
    "pageNumberPosition": "bottom-right",
    "reportTheme": {
      "id": "light_cards",
      "scoreEnabled": true,
      "scoreProfile": "cabify_driver",
      "scoreScale": "percent",
      "locale": "en",
      "showVerifiedBadge": true
    },
    "sections": [
      {
        "id": "sec-header",
        "type": "header",
        "order": 0,
        "label": "Driver Verification Report"
      },
      {
        "id": "sec-score",
        "type": "scoreGauge",
        "order": 1,
        "label": "Verification Score"
      },
      {
        "id": "sec-subject",
        "type": "keyValueGrid",
        "order": 2,
        "label": "Subject Details",
        "dataPath": "inputData",
        "columnsPerRow": 2
      }
    ],
    "createdAt": "2026-09-10T03:32:00.000Z",
    "updatedAt": "2026-09-10T03:32:00.000Z"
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

#### 409

```json
{
  "message": "\"name\" is required",
  "code": "MissingParameter"
}
```

#### 422

```json
{
  "message": "Validation failed",
  "code": "UnprocessableEntity"
}
```

Crie um template de Smart Report personalizado pertencente ao cliente autenticado. Apenas `name` é obrigatório; todas as opções de identidade visual, `sections` de layout, `reportTheme`, `sampleData` e motor de PDF são opcionais e podem ser atualizadas posteriormente com [Atualizar um template de relatório](/verifik-pt/smart-reports/update-a-report-template).

Em pipelines headless e orientados por IA, use este endpoint para persistir layouts produzidos por [Gerar layout do template](/verifik-pt/smart-reports/generate-template-layout), clonar e personalizar um modelo inicial integrado de [Listar temas iniciais](/verifik-pt/smart-reports/list-theme-starters) ou provisionar templates PDF específicos por ambiente para pipelines `SmartBatch` via código. Salvar um template dispara a geração assíncrona de miniatura e retorna **HTTP `200`** (não `201`) com o documento criado em `{ "data": ... }`.

#### Propriedades de `ReportSection` {/* #reportsection-properties */}

Cada elemento em `sections` descreve um bloco no relatório. Propriedades comuns incluem `id`, `type`, `order`, `dataPath`, `label`, `staticContent`, `columns`, `columnsPerRow`, `keyOverrides`, `valueRules`, `chartKind`, `style`, `condition` e `frame`.

Valores de `type` suportados incluem:

- **Layout principal**: `header`, `text`, `table`, `field`, `image`, `divider`, `spacer`, `shape`
- **Blocos estruturados**: `dataTable`, `card`, `badge`, `keyValueGrid`, `repeater`, `reportBlocks`, `themeBlock`
- **Blocos de verificação com tema**: `coverPage`, `scoreGauge`, `categoryBreakdown`, `checkTable`, `findings`, `sources`, `sourceCards`

#### Configuração de tema {/* #theme-configuration */}

`reportTheme` aceita uma string de predefinição (`"premium_dark"`, `"light_cards"`, `"editorial"`, `"dashboard"`) ou um objeto contendo:

`{ id, scoreScale, scoreEnabled, scoreProfile, locale, density, eyebrow, coverTitle, headlines, legalNote, showVerifiedBadge, showWeights, showDeductions, showFields, showHowItWorks, blocks, tokens }`

Ao migrar um payload testado em [Pré-visualizar HTML do template](/verifik-pt/smart-reports/preview-template-html), mova os auxiliares de pré-visualização de nível superior (`scoreScale`, `themeTokens`, `scoreSettings`) para dentro de `reportTheme` (`reportTheme.scoreScale`, `reportTheme.tokens`, `reportTheme.scoreEnabled` e `reportTheme.scoreProfile`) antes de salvar.

### Notas

- A criação bem-sucedida retorna HTTP **`200`** (não `201`) e dispara a geração assíncrona de miniatura em segundo plano.
- Os auxiliares de pré-visualização de nível superior (`scoreScale`, `themeTokens`, `scoreSettings`) usados por [Pré-visualizar HTML do template](/verifik-pt/smart-reports/preview-template-html) não são armazenados como campos de nível superior do template. Coloque-os dentro de `reportTheme` (`scoreScale`, `tokens`, `scoreEnabled`/`scoreProfile`) ao persistir um template.
- Salve o `_id` retornado para renderizar PDFs de amostra, enviar pré-visualizações às partes interessadas ou anexar o template a tarefas automatizadas de `SmartBatch`.

### Relacionados

- [Visão geral do SmartReports](/verifik-pt/smart-reports)
- [Guia da API Headless](/verifik-pt/smart-reports/headless-api-guide)
- [MCP e Agentes de IA](/verifik-pt/smart-reports/mcp-and-ai-agents)
- [Webhooks do SmartReports](/verifik-pt/resources/smart-reports-webhooks)
- [Listar templates de relatório](/verifik-pt/smart-reports/list-report-templates)
- [Gerar layout do template](/verifik-pt/smart-reports/generate-template-layout)
- [Pré-visualizar HTML do template](/verifik-pt/smart-reports/preview-template-html)
- [Listar temas iniciais](/verifik-pt/smart-reports/list-theme-starters)

Referência Markdown em texto simples

### Endpoint

```
POST https://api.verifik.co/v2/smart-report-templates
```

- Body params: `name`, `description`, `batchConfiguration`, `country`, `category`, `isActive`, `logo`, `primaryColor`, `identityColor`, `pageBackgroundColor`, `header`, `footer`, `legend`, `legendPosition`, `termsAndConditions`, `termsPosition`, `sections`, `pageSize`, `layoutVersion`, `orientation`, `margins`, `pdfEngine`, `showPageNumbers`, `pageNumberPosition`, `pageNumberDivider`, `watermark`, `security`, `signature`, `logoSettings`, `sheetImages`, `customFonts`, `headerLogos`, `bodyTopPadding`, `sampleData`, `endpointDesign`, `reportTheme`
