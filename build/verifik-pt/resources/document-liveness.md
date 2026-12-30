# Vivacidade de documento

> Detecção de ataques de apresentação (PAD) em documentos e análise de adulteração em tempo real. Detecte reproduções de tela, cópias impressas, substituições de retrato e edições digitais em uma única chamada de API.
> Canonical docs: https://docs.verifik.co/verifik-pt/resources/document-liveness/

**A Vivacidade de documentos verifica se a imagem enviada de um documento de identidade vem de um documento físico real e sem alterações**, e não de uma foto de tela, uma fotocópia ou impressão, um cartão físico com retrato colado ou um modelo editado digitalmente.

Em uma única requisição `POST /v2/document-liveness`, você escolhe qualquer combinação de **quatro pipelines antispoofing independentes**, ajusta a sensibilidade de cada um (`SOFT`, `REGULAR`, `HARD`), recebe probabilidades `0–1` calibradas e pontuações de confiança e, opcionalmente, anexa um relatório estruturado de **Análise forense** por IA (`includeForensicReport: true`) sem custo adicional.

    **Tudo pronto para executar sua primeira verificação?**
    Envie uma única imagem em base64 ou uma URL permitida para <code>POST /v2/document-liveness</code>, ou conheça o schema com segurança pelo MCP da Verifik.

  [Criar uma verificação →](/verifik-pt/resources/create-a-document-liveness)

## O que a Vivacidade de documentos detecta

Cada requisição avalia a imagem do documento enviada com um a quatro pipelines de detecção independentes. Você paga **somente pelos pipelines que habilitar**.

| Pipeline | Parâmetro | Vetor de ataque | O que o detector examina |
| :--- | :--- | :--- | :--- |
| **Reprodução de tela** | `validateScreenReplay` | Fotografar um documento exibido em um celular, tablet, laptop ou monitor | Padrões de interferência moiré, grades de subpixels RGB, brilho de retroiluminação LCD/OLED, faixas de atualização da tela, molduras do monitor e reflexos na superfície da tela |
| **Cópia impressa** | `validatePrintedCopy` | Apresentar uma fotocópia colorida ou em preto e branco, ou uma reprodução impressa em casa, no lugar do cartão original | Matrizes de pontos de retícula, granulação das fibras do papel, faixas de jato de tinta/toner, reflexo especular de superfície plana sem laminação, ausência de espessura/bordas do cartão e artefatos de digitalização |
| **Substituição de retrato** | `validatePortraitSubstitution` | Colar ou sobrepor fisicamente, ou trocar digitalmente, a foto do rosto em um documento genuíno | Emendas nas bordas da caixa do retrato, diferenças de ruído/resolução/compressão entre o rosto e o fundo, marcas-d'água/hologramas interrompidos no limite da foto e incompatibilidades na direção da iluminação |
| **Manipulação digital** | `validateDigitalManipulation` | Editar campos de texto (nome, data de nascimento, número do documento, validade) ou gerar modelos sintéticos de documentos | Inconsistências de fonte/kerning/linha de base, borrões de copiar e mover/clonagem, suavização artificial do fundo atrás do texto alterado, desvios de alinhamento e fundos de segurança adulterados |

> **TIP: Inspeção de vários ataques em uma única imagem**
Todos os pipelines habilitados são executados juntos em uma única imagem enviada em **~0.5–1.5 segundo** (ou **~5–6.5 segundos** quando `includeForensicReport: true` é solicitado). Não é necessário gravar vídeo nem pedir uma ação ativa do usuário.

## Como se encaixa em um pipeline de KYC de ponta a ponta

A Vivacidade de documentos barra documentos falsificados ou reproduzidos **antes** que você gaste créditos nas etapas seguintes, com consultas a bases governamentais ou revisão manual de conformidade:

```text
  [1. Capture ID Photo]
            │
            ▼
  [2. Document Liveness] ──► Rejects screen replays, printouts, swapped portraits & edits
            │                (optional Forensic Analysis for REVIEW / audit queues)
            ▼
  [3. SmartScan / OCR]   ──► Extracts structured fields (name, ID number, DOB, MRZ)
            │
            ▼
  [4. Face Liveness &    ──► Confirms live selfie (iBeta Level 2) matches ID portrait
      1:1 Comparison]
            │
            ▼
  [5. SmartCheck / Gov   ──► Validates extracted identity against official registries
      Registry Lookup]
```

- Combine com o **[SmartScan](/verifik-pt/smart-scan)** para extração OCR estruturada depois que a autenticidade for confirmada, ou execute novamente a Vivacidade de documentos diretamente sobre qualquer registro armazenado do SmartScan enviando `documentValidationId` em `POST /v2/document-liveness` (o que vincula e atualiza `DocumentValidation.documentLiveness` e pode emitir os webhooks independentes `document_liveness_completed` / `document_liveness_failed`).
- Combine com a **[prova de vida facial](/verifik-pt/biometrics/liveness)** e a **[comparação facial](/verifik-pt/biometrics/compare-with-liveness)** para provar que a pessoa que segura o documento corresponde ao retrato autêntico.
- Ou execute toda a jornada pronta para uso com o **[SmartEnroll](/verifik-pt/smartenroll)**. Quando `projectFlow.documents.documentLiveness.enabled` está ativado na Etapa 2 do SmartEnroll:
  - Verificações reprovadas emitem o webhook **`onboarding_document_liveness_failed`** (com o resumo forense) **antes** de retornar HTTP `409 document_liveness_failed`.
  - Verificações aprovadas anexam o resumo **`documentLiveness`** preenchido ao registro `DocumentValidation` e ao payload do webhook `onboarding_document_validation_created`.

## Guias detalhados

    - [Pontuação, calibrações e análise forense](/verifik-pt/resources/document-liveness/scoring-and-forensics): Entenda as probabilidades de vivacidade de 0 a 1, os limiares SOFT/REGULAR/HARD, decisionConfidence e os relatórios forensicAnalysis opcionais.

    - [Captura, preços, sandbox e confiabilidade](/verifik-pt/resources/document-liveness/capture-pricing-and-reliability): Requisitos de imagem (limite de 8 MB), avisos de qualidade, preços por plano ($0.04–$0.24 por documento), modo sandbox, garantia de falha rápida em 25 s e retenção.

## Referência da API

| Endpoint | Método | Finalidade |
| :--- | :--- | :--- |
| `https://api.verifik.co/v2/document-liveness` | `POST` | Execute a Vivacidade de documentos em 1 a 4 pipelines habilitados, com relatório forense opcional |
| `https://api.verifik.co/v2/document-liveness/{id}` | `GET` | Obtenha um único registro armazenado de Vivacidade de documentos (com URL pré-assinada da imagem, se salva) |
| `https://api.verifik.co/v2/document-liveness` | `GET` | Liste e filtre as validações de Vivacidade de documentos da sua conta com paginação |
| `https://api.verifik.co/v2/document-liveness/{id}` | `DELETE` | Exclua um registro de Vivacidade de documentos e elimine a imagem armazenada do armazenamento de objetos |

    - [O objeto Document Liveness](/verifik-pt/resources/the-document-liveness-object): Referência completa, campo a campo, de pontuações, probabilidades, calibrações, avisos de qualidade, confiança e forensicAnalysis.

    - [Criar uma validação](/verifik-pt/resources/create-a-document-liveness): Execute uma verificação real ou em sandbox com exemplos em cURL, Node.js, Python, PHP e Go, além de todos os códigos de erro.

    - [Obter uma validação](/verifik-pt/resources/retrieve-a-document-liveness): Obtenha uma validação individual pelo ID de 24 caracteres, restrita à sua conta e com URLs de imagem pré-assinadas de validade limitada.

    - [Listar todas as validações](/verifik-pt/resources/list-all-document-liveness): Consulte validações anteriores com paginação, filtros de status/veredito e relacionamentos populados opcionalmente.

    - [Excluir uma validação](/verifik-pt/resources/delete-a-document-liveness): Exclua permanentemente um registro e remova automaticamente qualquer imagem de documento salva no armazenamento privado.

    - [Usar com o MCP da Verifik](/verifik-pt/ai/mcp): Consulte com segurança as entradas de document-liveness e o preço do plano específico da sua conta via verifik_get_feature antes de chamar.

## Exemplo de resposta real

Abaixo, um exemplo resumido de um payload `200 OK` real retornado por `POST /v2/document-liveness` com os quatro pipelines habilitados e `includeForensicReport: true`:

```json
{
  "id": "DL9X2",
  "data": {
    "_id": "69001b0d3440483cbaae2d68",
    "isLive": true,
    "aggregatedScore": 0.7764,
    "chargesCount": 4,
    "screenReplayProbability": 0.9412,
    "printedCopyProbability": 0.7764,
    "portraitSubstitutionProbability": 0.9688,
    "digitalManipulationProbability": 0.9521,
    "aggregateWarnings": [],
    "decisionConfidence": {
      "screenReplay": 0.9412,
      "printedCopy": 0.8841,
      "portraitSubstitution": 0.9688,
      "digitalManipulation": 0.9521,
      "overall": 0.8841
    },
    "forensicAnalysis": {
      "summary": "Document surface exhibits natural physical card texture, consistent typography, and an intact portrait region with no signs of screen replay or digital tampering.",
      "suspiciousRegions": [],
      "visualIndicators": [
        "Natural paper/polycarbonate specular reflections",
        "Consistent typography and baseline alignment across fields"
      ],
      "recommendation": "APPROVE"
    }
  },
  "signature": {
    "dateTime": "December 8, 2026 5:30 PM",
    "message": "Certified by Verifik.co"
  }
}
```
