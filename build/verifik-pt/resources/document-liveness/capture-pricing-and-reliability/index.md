# Diretrizes de captura, preços, sandbox e confiabilidade

> Regras de entrada de imagem, boas práticas de UX de captura, avisos de qualidade, preços por plano, testes no modo sandbox, garantia de falha rápida em 25 s e retenção de dados para a Vivacidade de documentos.
> Canonical docs: https://docs.verifik.co/verifik-pt/resources/document-liveness/capture-pricing-and-reliability/

Tudo o que suas equipes de engenharia, produto e conformidade precisam para configurar a Vivacidade de documentos com altas taxas de aprovação, cobrança previsível e comportamento resiliente em produção.

---

## 1. Requisitos de imagem e pré-processamento

| Regra | Especificação | Erro em caso de violação |
| :--- | :--- | :--- |
| **Tipos de entrada** | String Base64 pura, URI de dados `data:image/...;base64,...` ou URL HTTPS da Verifik na lista de permissões (`cdn.verifik.co`, `storage.verifik.co`, DigitalOcean Spaces da Verifik) | `400:invalid_image_url` (URLs fora da lista de permissões ou sem HTTPS são rejeitadas para proteção contra SSRF) |
| **Formatos aceitos** | `JPEG`, `PNG`, `WebP`, `HEIC` / `HEIF` | `400:INVALID_IMAGE_FORMAT` |
| **Tamanho máximo do payload** | **`8 MB`** de bytes de imagem brutos decodificados | `413:IMAGE_TOO_LARGE` |
| **Tratamento da resolução** | Imagens com `<= 1536 px` no lado mais longo são mantidas intactas para não borrar detalhes finos de moiré, retícula e emendas; fotos maiores são reduzidas automaticamente para `<= 1536 px` | Tratada automaticamente |
| **Tempo limite de download por URL** | Limite rígido de **10 segundos** que abrange conexão, cabeçalhos e corpo completo da resposta (0 redirecionamentos) | `400:image_fetch_failed` |

### Boas práticas de experiência de captura

Uma captura de alta qualidade minimiza rejeições falsas e mantém alta a taxa de detecção de fraudes:

- **Preencha de 65 a 85% do quadro** com o documento sobre uma superfície plana, fosca e contrastante (evite papel branco atrás de um cartão branco).
- **Mantenha os 4 cantos dentro do quadro**: bordas muito cortadas acionam `DOCUMENT_CROPPED` e escondem os indícios de espessura das bordas necessários para detectar cópias impressas.
- **Use iluminação uniforme e difusa**: evite o flash direto da câmera sobre a área do retrato ou do holograma.
- **Evite a compressão de aplicativos de mensagens** — envie os JPEGs originais da câmera diretamente, em vez de cópias recomprimidas pelo WhatsApp/Telegram, que borram microtexturas.
- **Nunca oriente os usuários a fotografar uma captura de tela ou um PDF em um monitor**: a detecção de reprodução de tela é calibrada justamente para identificar isso.

---

## 2. Avisos de qualidade informativos e opções para ignorá-los

Além das quatro verificações de fraude, a Vivacidade de documentos avalia duas verificações de qualidade da captura:

| Código do aviso | Significado | Opção de supressão |
| :--- | :--- | :--- |
| `DOCUMENT_CROPPED` | Um ou mais cantos/bordas do documento de identidade aparecem cortados ou enquadrados de forma muito justa | `ignoreDocumentCroppedValidation: true` |
| `COLORLESS_DOCUMENT` | A imagem parece monocromática ou em escala de cinza (comum em fotocópias em preto e branco ou digitalizações de baixa saturação) | `ignoreColourLessValidation: true` |
| `FORENSIC_REPORT_UNAVAILABLE` | `includeForensicReport: true` foi solicitado e a decisão de vivacidade foi concluída, mas a etapa do relatório forense falhou sem interromper a requisição | N/A (informativo) |

> **INFO: Os avisos são apenas orientativos**
`DOCUMENT_CROPPED` e `COLORLESS_DOCUMENT` aparecem em `aggregateWarnings` e nos arrays de avisos de cada pipeline, **e por si só não mudam `isLive` para `false`**. Use-os para sugerir gentilmente uma nova captura na sua interface ou sinalizar casos limítrofes aos revisores.

---

## 3. Preços por documento e por plano

A Vivacidade de documentos tem **um preço único por documento**, que cobre os quatro pipelines de validação. Cada pipeline habilitado custa um quarto desse preço (`chargesCount` = `1` a `4`). O preço se adapta automaticamente ao seu plano Verifik Smart ativo:

| Plano | Preço / documento | 1 verificação | 2 verificações | 3 verificações | As 4 verificações |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Pagamento conforme o uso (preço de tabela)** | `$0.24` | `$0.06` | `$0.12` | `$0.18` | `$0.24` |
| **SmartBasic** *(mensal / anual)* | `$0.19` | `$0.0475` | `$0.095` | `$0.1425` | `$0.19` |
| **SmartPlus** *(mensal / anual)* | `$0.14` | `$0.035` | `$0.07` | `$0.105` | `$0.14` |
| **SmartBusiness** *(mensal / anual)* | `$0.09` | `$0.0225` | `$0.045` | `$0.0675` | `$0.09` |
| **SmartEnterprise** *(mensal / anual)* | `$0.04` | `$0.01` | `$0.02` | `$0.03` | `$0.04` |

### Regras de cobrança

- **`includeForensicReport: true` não tem cobrança separada**: você paga pelos pipelines que habilitar.
- **Verificação prévia de saldo**: antes da avaliação, a API confere se os créditos da sua conta (e o limite de orçamento da subequipe, se aplicável) cobrem o preço de um documento completo, mesmo que você habilite menos pipelines. Você só paga pelos pipelines habilitados. Se o saldo for insuficiente, a requisição é rejeitada imediatamente com `409:insufficient_credits` (`$0` cobrado).
- **Créditos devolvidos quando a verificação não pode ser executada**: se a Verifik não conseguir consultar a fonte principal (por exemplo, um `503` ou o tempo limite de 25 s), ou se a requisição for rejeitada antes de chegar à fonte (`400`, `409`, `413`, `422`), os créditos são devolvidos e a chamada custa `$0`. Depois que a verificação é solicitada à fonte, os créditos são cobrados.
- **Pelo menos um pipeline é obrigatório**: chamar o endpoint com os quatro booleanos `validate*` definidos como `false` retorna `409:At least one validation must be selected`.

---

## 4. Modo sandbox (testes de integração sem custo)

Quando sua conta ou token opera no **modo sandbox** (`sandboxMode` / `mode: "sandbox"`), `POST /v2/document-liveness` responde diretamente, de forma determinística:

- **Dedução de `$0.00` em créditos**: não exige saldo e não cria lançamento no registro de créditos.
- **Nenhuma gravação em banco de dados ou armazenamento de objetos**: nenhum documento `DocumentLiveness` é salvo e nenhuma imagem é enviada.
- **Fidelidade total ao contrato**: retorna pontuações `200 OK` realistas, calibrações, `chargesCount`, `decisionConfidence`, `rawResponse.sandbox: true` e um payload `forensicAnalysis` estruturado e completo quando `includeForensicReport: true` é enviado.
- Ainda valida os parâmetros obrigatórios (`image`, pelo menos um sinalizador `validate*` e o formato de URL permitido quando uma URL HTTP/HTTPS é informada), para que seus testes de CI detectem bugs reais de integração.

---

## 5. Latência, limites de falha rápida e estratégia de novas tentativas

A Vivacidade de documentos aplica limites rígidos de tempo real, para que um serviço upstream degradado nunca trave sua tela de checkout ou onboarding:

| Métrica / limite | Valor | Comportamento |
| :--- | :--- | :--- |
| **Latência típica (somente decisão)** | `~0.5–1.5 s` | Todos os pipelines habilitados avaliados em uma única requisição |
| **Latência típica (com relatório forense)** | `~5.0–6.5 s` | Chamada de decisão seguida de análise forense estruturada |
| **Limite de busca da URL da imagem** | Interrupção forçada em `10 s` | Abrange conexão, cabeçalhos e corpos de resposta recebidos lentamente |
| **Prazo da verificação de ponta a ponta** | Limite máximo de `25 s` | Fica bem abaixo dos tempos limite dos proxies de borda; falha de forma limpa com `503:document_liveness_unavailable` |
| **Proteção contra desconexão do cliente** | Interrupção imediata | Se o seu cliente fechar a conexão HTTP antes da conclusão, a gravação e a dedução de créditos não são realizadas |

### Política recomendada de novas tentativas do cliente

- **Tente novamente** em caso de `503` (`document_liveness_unavailable`) com backoff exponencial e variação aleatória (ex.: 1–2 novas tentativas após 1 s / 3 s). Como chamadas com falha nunca são cobradas, repetir após um `503` não gera cobrança em dobro.
- **Não tente novamente** em caso de `400`, `401`, `403`, `409`, `413` ou `422`: corrija primeiro a entrada, o tamanho da imagem, o token ou o saldo de créditos.
- Configure o tempo limite do seu cliente HTTP para pelo menos **`15 s`** em verificações padrão e **`30 s`** quando `includeForensicReport: true`.

---

## 6. Privacidade, retenção de dados e armazenamento de imagens

- **`saveImage: false` (padrão)**: a imagem do documento é analisada somente em memória e **nunca é enviada** ao armazenamento de objetos.
- **`saveImage: true`**: a imagem é enviada ao armazenamento de objetos privado **somente após a avaliação ser concluída com sucesso** (evitando dados pessoais órfãos em caso de erro), conforme a política de [retenção de dados](/verifik-pt/smartenroll/data-retention) da sua conta.
- **URLs pré-assinadas privadas**: os valores `imageUrl` armazenados são fornecidos como URLs pré-assinadas com validade limitada em `GET /v2/document-liveness` e `GET /v2/document-liveness/{id}`.
- **Direito ao apagamento**: chamar [`DELETE /v2/document-liveness/{id}`](/verifik-pt/resources/delete-a-document-liveness) exclui tanto o registro no banco de dados quanto o objeto de imagem armazenado.
- **Isolamento por cliente e RBAC**: os registros são estritamente restritos ao cliente proprietário (ou ao `appRegistration` do fluxo ativo). Membros da equipe precisam da permissão `document-liveness` / SmartEnroll / SmartCheck para executar verificações.

---

## 7. Uso da Vivacidade de documentos com agentes de IA (MCP)

O servidor MCP hospedado da Verifik (`https://mcp.verifik.co/mcp`, com autenticação OAuth 2.1 ou Bearer) e o pacote local (`npx -y @verifik/mcp`) oferecem ferramentas selecionadas de Vivacidade de documentos, com validação completa de schema e metadados de preço da sua conta:

- **`verifik_document_liveness`**: executa a Vivacidade de documentos com o `screenReplayCalibration` canônico, calibrações por pipeline (`printedCopyCalibration`, `portraitSubstitutionCalibration`, `digitalManipulationCalibration`), indicadores de qualidade (`ignoreDocumentCroppedValidation`, `ignoreColourLessValidation`), `saveImage`, `includeForensicReport` opcional e `documentValidationId` para executar novamente a verificação sobre um registro existente do SmartScan.
- **`verifik_list_document_liveness`**, **`verifik_get_document_liveness`** e **`verifik_delete_document_liveness`**: liste verificações anteriores, inspecione pontuações e análises forenses detalhadas ou exclua permanentemente um registro (`confirm: true`).
- Primeiro, chame gratuitamente `verifik_account_status` e `verifik_get_feature` (`code: "document-liveness"`) para confirmar o preço por documento do seu plano ativo e obter aprovação humana antes de executar chamadas reais.

Consulte o [guia de configuração de IA e MCP](/verifik-pt/ai/mcp) para conectar Antigravity, Cursor, Claude Code, VS Code ou Zed.
