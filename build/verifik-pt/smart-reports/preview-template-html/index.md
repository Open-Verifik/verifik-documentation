# Pré-visualizar HTML do template

> Renderize um template de Smart Report em HTML na memória sem salvar no banco de dados nem iniciar o Chromium
> Canonical docs: https://docs.verifik.co/verifik-pt/smart-reports/preview-template-html/

### Endpoint

**POST** `https://api.verifik.co/v2/smart-report-templates/preview-html`

O proxy do Smart-Agent (https://ai.verifik.co) expõe os mesmos caminhos /v2/... e exige o seu próprio cabeçalho Authorization: Bearer ...</head><body>...</body></html>",
    "verificationScore": {
      "profile": "cabify_driver",
      "scale": "percent",
      "score": 92
    }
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

#### 409 (unknown_score_profile)

```json
{
  "message": "unknown_score_profile",
  "code": "Conflict"
}
```

#### 409 (MissingParameter)

```json
{
  "message": "\"pageSize\" must be one of [A4, Letter, Legal]",
  "code": "MissingParameter"
}
```

Renderize qualquer definição de template de Smart Report em um documento HTML autônomo completamente em memória. Nenhum registro de banco de dados é criado ou atualizado, e o Chromium não é iniciado durante a renderização de pré-visualização, mantendo os tempos de resposta rápidos para editores interativos de templates, verificações de CI e ciclos de design com IA.

Em pipelines headless e de IA, use este endpoint para iterar sobre `sections`, `reportTheme`, margens e configurações de pontuação de verificação (`score`, `scoreProfile`, `scoreScale`) antes de persistir o template com [Criar um template de relatório](/verifik-pt/smart-reports/create-a-report-template) ou [Atualizar um template de relatório](/verifik-pt/smart-reports/update-a-report-template). Se você renderizar um template com tema ou pontuação sem fornecer `steps` ou `results` dentro de `sampleData`, o renderizador injeta automaticamente dados sintéticos de exemplo de motorista para que sua pré-visualização fique completa.

### Notas

- `verificationScore` é incluído em `data` apenas quando a pontuação de verificação está ativa (`score: true` ou habilitada em `reportTheme`).
- Como este endpoint renderiza puramente em memória sem escrita no banco de dados nem inicialização do Chromium, é ideal para iteração rápida de layout antes de chamar [Baixar amostra do template](/verifik-pt/smart-reports/download-template-sample) para inspeção final da paginação do PDF.
- Ao persistir um design pré-visualizado via [Criar um template de relatório](/verifik-pt/smart-reports/create-a-report-template) ou [Atualizar um template de relatório](/verifik-pt/smart-reports/update-a-report-template), coloque os auxiliares de pré-visualização de nível superior (`scoreScale`, `themeTokens`, `scoreSettings`) dentro de `reportTheme` (`reportTheme.scoreScale`, `reportTheme.tokens`, `reportTheme.scoreEnabled`/`reportTheme.scoreProfile`).

### Relacionados

- [Visão geral do SmartReports](/verifik-pt/smart-reports)
- [Guia da API Headless](/verifik-pt/smart-reports/headless-api-guide)
- [MCP e Agentes de IA](/verifik-pt/smart-reports/mcp-and-ai-agents)
- [Webhooks do SmartReports](/verifik-pt/resources/smart-reports-webhooks)
- [Listar perfis de pontuação](/verifik-pt/smart-reports/list-score-profiles)
- [Gerar layout do template](/verifik-pt/smart-reports/generate-template-layout)
- [Baixar amostra do template](/verifik-pt/smart-reports/download-template-sample)
- [Criar um template de relatório](/verifik-pt/smart-reports/create-a-report-template)

Referência Markdown em texto simples

### Endpoint

```
POST https://api.verifik.co/v2/smart-report-templates/preview-html
```

- Body params: `name`, `preview`, `score`, `scoreProfile`, `scoreScale`, `themeTokens`, `scoreSettings`, `sections`, `reportTheme`, `sampleData`, `pageSize`, `orientation`, `margins`
