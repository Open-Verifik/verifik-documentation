# Pontuação, calibrações e análise forense

> Análise detalhada das probabilidades da Vivacidade de documentos, limiares SOFT/REGULAR/HARD, aggregatedScore, decisionConfidence e relatórios forensicAnalysis por IA opcionais.
> Canonical docs: https://docs.verifik.co/verifik-pt/resources/document-liveness/scoring-and-forensics/

A Vivacidade de documentos separa a **probabilidade de autenticidade calibrada** dos **limiares de decisão** e da **explicação forense qualitativa**, dando à sua equipe de risco controle total sobre o equilíbrio entre atrito e prevenção de fraudes.

---

## 1. Significado das probabilidades e pontuações

Cada pipeline habilitado produz uma **probabilidade de vivacidade** entre `0.0000` e `1.0000`:

- **`1.0000`** → Forte evidência de um documento físico genuíno e inalterado nessa verificação.
- **`0.0000`** → Forte evidência de ataque de apresentação ou adulteração nessa verificação.
- Em `rawResponse.pipeline_results[]`, cada pipeline também informa `fraud_probability`, que é o complemento exato (`1 - liveness_probability`).

### Como cada pipeline é aprovado ou reprovado

Para cada pipeline habilitado `p`:

```text
pipeline_is_live(p) = (liveness_probability(p) >= threshold(calibration(p)))
```

### Como `isLive` e `aggregatedScore` gerais são calculados

A Vivacidade de documentos usa a **agregação pelo elo mais fraco** entre todos os pipelines habilitados:

1. **`aggregatedScore`** é a **menor** `liveness_probability` entre todos os pipelines habilitados (`Math.min(...)`), arredondada para 4 casas decimais.
2. **`isLive`** é `true` **se, e somente se, todos os pipelines habilitados passarem no próprio limiar de calibração**.

> **INFO: Por que agregar pelo elo mais fraco?**
Um documento que claramente não é uma cópia impressa (`0.97`) e não tem edições digitais de texto (`0.95`), mas foi fotografado na tela de um iPhone (`0.14`), continua sendo fraudulento. Usar o mínimo garante que uma única verificação reprovada nunca seja diluída na média pelas aprovadas.

---

## 2. Níveis de calibração (`SOFT`, `REGULAR`, `HARD`)

Cada um dos quatro pipelines aceita seu próprio parâmetro de calibração independente (`screenReplayCalibration`, `printedCopyCalibration`, `portraitSubstitutionCalibration`, `digitalManipulationCalibration`):

| Calibração | Pontuação mínima de prova de vida (`isLive = true`) | Tolerância a fraudes | Caso de uso recomendado |
| :--- | :--- | :--- | :--- |
| **`SOFT`** | `>= 0.35` | Maior conveniência, menor taxa de rejeição falsa | Onboarding de consumidores com alta conversão, câmeras de celular com ruído e pouca luz ou fluxos com revisão manual de pontuações limítrofes |
| **`REGULAR`** *(padrão)* | `>= 0.50` | Equilíbrio entre conversão e taxa de detecção de fraudes | KYC geral, marketplaces, economia de bicos (gig economy) e onboarding regulado padrão |
| **`HARD`** | `>= 0.70` | Critério antifraude mais rigoroso | Bancos, pagamentos de cripto/fintech, empréstimos de alto valor e programas de conformidade rigorosos |

### Combinar calibrações por pipeline

Você não precisa aplicar o mesmo limiar a todos os vetores de ataque. Um padrão comum em produção é endurecer as verificações de adulteração digital e de retrato, mantendo equilibradas as que são sensíveis à captura:

```json
{
  "image": "<base64-or-allowlisted-url>",
  "validateScreenReplay": true,
  "validatePrintedCopy": true,
  "validatePortraitSubstitution": true,
  "validateDigitalManipulation": true,
  "screenReplayCalibration": "REGULAR",
  "printedCopyCalibration": "SOFT",
  "portraitSubstitutionCalibration": "HARD",
  "digitalManipulationCalibration": "HARD"
}
```

> **NOTE: Alias retrocompatível**
Tanto `screenReplayCalibration` (canônico) quanto a grafia antiga `sreenReplayCalibration` são aceitos. Se ambos forem enviados, `screenReplayCalibration` tem precedência.

---

## 3. Confiança calibrada (`decisionConfidence`)

Além da probabilidade de autenticidade, a resposta inclui `decisionConfidence`:

```json
"decisionConfidence": {
  "screenReplay": 0.9412,
  "printedCopy": 0.8841,
  "portraitSubstitution": 0.9688,
  "digitalManipulation": 0.9521,
  "overall": 0.8841
}
```

- A confiança de cada pipeline (`0–1`) reflete quão conclusiva foi a evidência visual naquela verificação (alta quando os elementos são claros e inequívocos; mais baixa com muito desfoque de movimento, reflexo extremo ou recortes minúsculos de baixa resolução).
- `decisionConfidence.overall` é a menor confiança entre todos os pipelines habilitados.

### Uso da confiança para eliminar pontos cegos

Não dependa apenas do booleano `isLive` em fluxos de alto risco. Combine `isLive`, `aggregatedScore` e `decisionConfidence.overall` em uma política de roteamento com três caminhos:

| Condição | Ação recomendada |
| :--- | :--- |
| `isLive === true` **e** `decisionConfidence.overall >= 0.75` **e** nenhum aviso crítico | **Aprovação automática** — continue para OCR / comparação facial / consulta a registros |
| `isLive === true` **e** (`decisionConfidence.overall < 0.75` **ou** `aggregatedScore` a até `+0.10` do limiar) | **Revisão manual ou nova captura** — peça uma foto mais nítida ao usuário ou encaminhe para a fila de revisão |
| `isLive === false` **e** `aggregatedScore < 0.30` | **Rejeição automática** — ataque de apresentação ou falsificação evidente |
| `isLive === false` **e** `aggregatedScore >= 0.30` | **Nova captura ou revisão** — rejeição limítrofe; inspecione `forensicAnalysis` ou permita 1 nova tentativa de captura |

---

## 4. Análise forense por IA opcional (`includeForensicReport: true`)

Defina `"includeForensicReport": true` para anexar um objeto **`forensicAnalysis`** estruturado e pronto para revisão, que explica *por que* o documento foi aprovado ou reprovado:

```json
"forensicAnalysis": {
  "summary": "The submitted image displays a horizontal moire interference grid and specular bezel reflection along the upper edge consistent with photographing a backlit LCD display.",
  "suspiciousRegions": [
    {
      "region": "Upper-right border and display frame",
      "finding": "Visible dark monitor bezel and backlit edge bloom",
      "severity": "HIGH"
    },
    {
      "region": "Central background field",
      "finding": "Repeating diagonal RGB moire grid across light card surfaces",
      "severity": "HIGH"
    }
  ],
  "visualIndicators": [
    "LCD subpixel moire grid",
    "Screen bezel visible along upper edge",
    "Uniform planar backlight glare"
  ],
  "recommendation": "REJECT"
}
```

### Campos do relatório forense

| Campo | Tipo | Descrição |
| :--- | :--- | :--- |
| `summary` | `string` | Narrativa forense concisa que resume a evidência visual (nunca repete dados pessoais sensíveis do cartão) |
| `suspiciousRegions` | `Array<{ region, finding, severity }>` | Áreas específicas do documento com anomalias, cada uma marcada como `LOW`, `MEDIUM` ou `HIGH` |
| `visualIndicators` | `string[]` | Lista curta de indícios forenses observados na imagem |
| `recommendation` | `"APPROVE" \| "REVIEW" \| "REJECT"` | Recomendação voltada ao revisor, alinhada ao veredito dos pipelines |

### Custo, privacidade, latência e comportamento em falhas parciais

- **Custo**: sem cobrança separada; você paga pelos pipelines que habilitar.
- **Privacidade**: processado sem nenhuma retenção no servidor da imagem do documento ou do prompt forense.
- **Latência**: verificações padrão terminam em **~0.5–1.5 s**; adicionar `includeForensicReport: true` executa uma segunda etapa sequencial de inspeção, elevando a latência total para **~5–6.5 s**.
  - Se a sua UX móvel impõe um tempo limite rígido de captura `< 3s`, use `includeForensicReport: false` durante a captura ou um tempo limite de cliente `>= 15s` ao solicitar relatórios forenses.
- **Falha parcial sem interrupção**: se a decisão de vivacidade for concluída, mas a etapa forense opcional encontrar um erro temporário (sem ultrapassar o prazo total de 25 s), a API **ainda retorna `200 OK`** com todas as pontuações dos pipelines intactas, define `forensicAnalysis: null` e adiciona `"FORENSIC_REPORT_UNAVAILABLE"` a `aggregateWarnings`.

---

## Próximos passos

- Consulte [Orientações de captura, preços, sandbox e confiabilidade](/verifik-pt/resources/document-liveness/capture-pricing-and-reliability) antes de entrar em produção.
- Veja a referência completa dos campos em [O objeto Document Liveness](/verifik-pt/resources/the-document-liveness-object).
- Envie uma requisição de teste em [Criar uma validação de Vivacidade de documentos](/verifik-pt/resources/create-a-document-liveness).
