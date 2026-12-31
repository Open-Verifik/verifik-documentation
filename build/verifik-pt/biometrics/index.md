# Biometria, HumanID, Document Liveness e OCR

> Pilha antifraude de identidade de ponta a ponta combinando HumanID de conhecimento zero, biometria facial iBeta Nível 2, Document Liveness e SmartScan OCR com APIs CRUD completas.

> Canonical docs: https://docs.verifik.co/verifik-pt/biometrics/
const palettes = {
    GET: { accent: "#10b981", bg: "rgba(16, 185, 129, 0.14)", border: "rgba(16, 185, 129, 0.34)" },
    POST: { accent: "#3b82f6", bg: "rgba(59, 130, 246, 0.14)", border: "rgba(59, 130, 246, 0.34)" },
    PUT: { accent: "#f59e0b", bg: "rgba(245, 158, 11, 0.14)", border: "rgba(245, 158, 11, 0.36)" },
    DELETE: { accent: "#ef4444", bg: "rgba(239, 68, 68, 0.14)", border: "rgba(239, 68, 68, 0.34)" },
    GUIDE: { accent: "#8b5cf6", bg: "rgba(139, 92, 246, 0.14)", border: "rgba(139, 92, 246, 0.34)" },
    OBJECT: { accent: "#64748b", bg: "rgba(100, 116, 139, 0.14)", border: "rgba(100, 116, 139, 0.32)" },
  };
  const p = palettes[kind] || palettes.GET;
  return (

      {kind}

  );
};

## URL base e autenticação
- URL base: https://api.verifik.co
- Cabeçalhos: Authorization: Bearer , Content-Type: application/json
- Nunca exponha VERIFIK_TOKEN no código frontend ou mobile.

## Pipeline recomendado de verificação em 3 camadas

### Camada 1: HumanID e biometria facial
- Prova de vida facial passiva iBeta Nível 2: POST /v2/face-recognition/liveness
  Corpo: { os: "DESKTOP"|"IOS"|"ANDROID", image, liveness_min_score: 0.6 }
- Prova de vida + comparação facial 1:1 com documento: POST /v2/face-recognition/compare-with-liveness
  Corpo: { probe, gallery: [idPortraitBase64], search_mode: "ACCURATE", liveness_min_score: 0.6, compare_min_score: 0.75 }
- Busca de deduplicação 1:N: POST /v2/face-recognition/search (ou /search-live-face)
- HumanID / HumanAuthn de conhecimento zero (sem armazenamento de templates biométricos):
  - POST /v2/human-id/encrypt | POST /v2/human-id/encrypt-qr-code
  - POST /v2/human-id/decrypt | POST /v2/human-id/preview
- CRUD de recursos:
  - Persons: POST/GET /v2/face-recognition/persons, GET /v2/face-recognition/persons/{id}, GET /v2/face-recognition/persons/lookup
  - Collections: POST/GET /v2/face-recognition/collections, GET /v2/face-recognition/collections/{id}
  - Biometric Validations: POST/GET /v2/biometric-validations, GET/PUT/DELETE /v2/biometric-validations/{id}

### Camada 2: Document Liveness (antifraude documental)
- Criar validação: POST /v2/document-liveness
  Corpo: {
    image: "<base64-ou-url-https-permitida>",
    validateScreenReplay: true,
    validatePrintedCopy: true,
    validatePortraitSubstitution: true,
    validateDigitalManipulation: true,
    screenReplayCalibration: "REGULAR",
    printedCopyCalibration: "REGULAR",
    portraitSubstitutionCalibration: "HARD",
    digitalManipulationCalibration: "HARD",
    includeForensicReport: true
  }
- Limiares de calibração: SOFT >= 0.35, REGULAR >= 0.50, HARD >= 0.70.
- includeForensicReport adiciona forensicAnalysis estruturada por IA sem cobrança adicional (~6s vs ~1s).
- Se a Verifik não consegue consultar a fonte principal (4xx, 503, timeout), os créditos são devolvidos ($0); depois que a verificação é solicitada, os créditos são cobrados.
- CRUD forense imutável: POST /v2/document-liveness, GET /v2/document-liveness/{id}, GET /v2/document-liveness, DELETE /v2/document-liveness/{id}.

### Camada 3: Digitalização de documentos e OCR (SmartScan)
- Scan Studio v3 (OCR treinado recomendado): POST /v3/ocr/scan-studio
- Scan Agent (OCR por fluxo + verificação antifraude de código de barras PDF417): POST /v2/ocr/scan-agent
- Scan Prompt (extração flexível por esquema): POST /v2/ocr/scan-prompt (+ POST /v2/ocr/scan-prompt/template)
- Document Validations CRUD: POST/GET /v2/document-validations, GET/PUT/DELETE /v2/document-validations/{id}, PUT /v2/document-validations/{id}/validate

## Segurança e descoberta
- Inspecione esquemas e custos em créditos primeiro via Verifik MCP (verifik_list_catalog -> verifik_get_feature em https://mcp.verifik.co/mcp) ou leia https://docs.verifik.co/skills/verifik-biometrics-liveness.md.
- Solicite aprovação humana explícita antes de executar qualquer chamada que consuma créditos.`;

# Biometria, HumanID, Document Liveness e OCR

Bloqueie ataques de apresentação, deepfakes, fotos de telas, retratos substituídos e documentos adulterados com uma pilha unificada que combina **HumanID de conhecimento zero e biometria facial iBeta Nível 2**, **Document Liveness em 4 pipelines** e **SmartScan OCR** com APIs CRUD completas.

    - [HumanID e biometria facial](/verifik-pt/biometrics/humanauthn/): Provas faciais HumanAuthn sem templates armazenados, prova de vida passiva iBeta Nível 2, comparação 1:1, deduplicação 1:N e CRUD de Persons, Collections e Biometric Validations.

    - [Vivacidade de documentos](/verifik-pt/resources/document-liveness/): Detecte fotos de tela, fotocópias, substituição de retrato e edição digital com calibrações SOFT/REGULAR/HARD, laudo forense de IA opcional e devolução de créditos quando a fonte não responde.

    - [Digitalização de documentos e OCR](/verifik-pt/ocr-engines/scan-studio/): Extraia campos normalizados, MRZ e códigos de barras antifraude PDF417 via Scan Studio v3, Scan Agent e Scan Prompt — integrados ao CRUD de Document Validations.

---

## Por que combinar as três camadas

Quadrilhas de fraude raramente dependem de um único vetor. Executar OCR, Document Liveness e biometria facial em conjunto fecha todas as brechas da captura à autenticação contínua:

| Camada de defesa | Vetores de ataque bloqueados | Garantias principais |
| :--- | :--- | :--- |
| **1. HumanID e biometria facial** | Fraude de selfie, máscaras impressas, vídeos retransmitidos, impostores, criação de múltiplas contas e vazamento de bases biométricas | PAD passivo **iBeta Nível 2** em quadro único (`ISO 30107 L1/L2`), comparação 1:1 e 1:N, e **HumanID de conhecimento zero** sem armazenamento central de templates |
| **2. Vivacidade de documentos** | Fotos de telas de celular/monitor, cópias coloridas, retratos colados ou editados no Photoshop, campos textuais adulterados | Limiares independentes `SOFT` (`0.35`) / `REGULAR` (`0.50`) / `HARD` (`0.70`), **laudo forense IA** opcional sem cobrança adicional e **devolução de créditos** quando a fonte não responde (`4xx`/`503`/timeout) |
| **3. Digitalização e OCR** | Erros de digitação, frente adulterada divergente do código de barras traseiro, datas e tipos não normalizados | **Scan Studio v3** especializado, **Scan Agent** com cruzamento PDF417, modelos flexíveis **Scan Prompt** e registros auditáveis `DocumentValidation` |

### Pipeline antifraude ponta a ponta

```mermaid
flowchart LR
  A["1. Captura: Documento frente/verso + Selfie ao vivo"] --> B["2. OCR do SmartScan: Scan Studio v3 / Scan Agent"]
  B --> C["3. Document Liveness: 4 pipelines PAD + Forense IA"]
  C --> D["4. Biometria facial: PAD iBeta N2 + Match 1:1 / 1:N"]
  D --> E["5. HumanID / Identidade verificada"]
```

---

## Camada 1 — HumanID e biometria facial

### HumanID / HumanAuthn (Provas faciais de conhecimento zero)

Autentique pessoas reais diretamente a partir da presença biométrica ao vivo sem armazenar templates biométricos ou vetores faciais em servidores centrais.

| Método | Endpoint / Guia | Recurso |
| :--- | :--- | :--- |
|  | Visão geral e comparação WebAuthn | [Visão geral HumanAuthn](/verifik-pt/biometrics/humanauthn/) |
|  | Comparação de arquitetura | [HumanAuthn vs. UR Codes](/verifik-pt/biometrics/humanauthn-vs-ur-codes/) |
|  | `POST /v2/human-id/encrypt` | [Criptografar prova HumanID](/verifik-pt/biometrics/humanID-encrypt/) |
|  | `POST /v2/human-id/encrypt-qr-code` | [Criptografar QR Code HumanID](/verifik-pt/biometrics/humanID-encrypt-qr-code/) |
|  | `POST /v2/human-id/decrypt` | [Descriptografar e verificar HumanID](/verifik-pt/biometrics/humanID-decrypt/) |
|  | `POST /v2/human-id/preview` | [Pré-visualizar metadados HumanID](/verifik-pt/biometrics/humanID-preview/) |

### Prova de vida facial, comparação 1:1 e busca 1:N

Detecção de prova de vida **iBeta Nível 2** em imagem única, correspondência entre foto do documento e selfie e deduplicação em coleções.

| Método | Endpoint / Guia | Recurso |
| :--- | :--- | :--- |
|  | Regras de qualidade de captura e códigos de rejeição | [Requisitos de imagem facial](/verifik-pt/biometrics/face-image-requirements/) |
|  | `POST /v2/face-recognition/liveness` | [Detecção de prova de vida facial](/verifik-pt/biometrics/liveness/) |
|  | `POST /v2/face-recognition/liveness-score` | [Pontuação de prova de vida facial](/verifik-pt/biometrics/liveness-score/) |
|  | `POST /v2/face-recognition/compare` | [Comparar rostos (1:1)](/verifik-pt/biometrics/compare/) |
|  | `POST /v2/face-recognition/compare-live` | [Comparar rosto ao vivo](/verifik-pt/biometrics/compare-live/) |
|  | `POST /v2/face-recognition/compare-with-liveness` | [Comparar com prova de vida](/verifik-pt/biometrics/compare-with-liveness/) |
|  | `POST /v2/face-recognition/search` | [Buscar rostos (1:N)](/verifik-pt/biometrics/search/) |
|  | `POST /v2/face-recognition/search-live-face` | [Buscar rosto ao vivo (1:N + PAD)](/verifik-pt/biometrics/search-live-face/) |
|  | `POST /v2/face-recognition/search-active-user` | [Buscar usuário ativo](/verifik-pt/biometrics/search-active-user/) |
|  | `POST /v2/face-recognition/search/crops` | [Buscar recortes faciais](/verifik-pt/biometrics/search-crops/) |
|  | `POST /v2/face-recognition/face-validation` | [Validação facial](/verifik-pt/biometrics/face-validation/) |

### CRUD de Persons

Cadastre, consulte, pesquise e liste identidades biométricas registradas.

| Método | Endpoint | Recurso |
| :--- | :--- | :--- |
|  | Visão geral do recurso | [Visão geral de Persons](/verifik-pt/resources/persons/) |
|  | Referência de esquema | [O objeto Person](/verifik-pt/resources/the-person-object/) |
|  | `POST /v2/face-recognition/persons` | [Criar uma Person](/verifik-pt/resources/create-a-person/) |
|  | `GET /v2/face-recognition/persons/{id}` | [Recuperar uma Person](/verifik-pt/resources/retrieve-a-person/) |
|  | `GET /v2/face-recognition/persons` | [Listar todas as Persons](/verifik-pt/resources/list-all-persons/) |
|  | `GET /v2/face-recognition/persons/lookup` | [Pesquisar uma Person](/verifik-pt/resources/lookup-a-person/) |

### CRUD de Collections

Segmente perfis `Person` por tenant, país ou nível de risco para buscas 1:N rápidas.

| Método | Endpoint | Recurso |
| :--- | :--- | :--- |
|  | Referência de esquema | [O objeto Collection](/verifik-pt/resources/the-collection-object/) |
|  | `POST /v2/face-recognition/collections` | [Criar uma Collection](/verifik-pt/resources/create-a-collection/) |
|  | `GET /v2/face-recognition/collections/{id}` | [Recuperar uma Collection](/verifik-pt/resources/retrieve-a-collection/) |
|  | `GET /v2/face-recognition/collections` | [Listar todas as Collections](/verifik-pt/resources/list-all-collections/) |

### CRUD de Biometric Validations

Persista e gerencie sessões de verificação biométrica auditáveis no SmartEnroll e em chamadas de API independentes.

| Método | Endpoint | Recurso |
| :--- | :--- | :--- |
|  | Visão geral do recurso | [Visão geral de Biometric Validations](/verifik-pt/resources/biometric-validations/) |
|  | Referência de esquema | [O objeto Biometric Validation](/verifik-pt/resources/the-biometric-validation-object/) |
|  | `POST /v2/biometric-validations` | [Criar uma Biometric Validation](/verifik-pt/resources/create-a-biometric-validation/) |
|  | `GET /v2/biometric-validations/{id}` | [Recuperar uma Biometric Validation](/verifik-pt/resources/retrieve-a-biometric-validation/) |
|  | `GET /v2/biometric-validations` | [Listar Biometric Validations](/verifik-pt/resources/list-all-biometric-validations/) |
|  | `PUT /v2/biometric-validations/{id}` | [Atualizar uma Biometric Validation](/verifik-pt/resources/update-a-biometric-validation/) |
|  | `DELETE /v2/biometric-validations/{id}` | [Excluir uma Biometric Validation](/verifik-pt/resources/delete-a-biometric-validation/) |

---

## Camada 2 — Document Liveness (Antifraude documental)

Confirme que a foto de um documento foi capturada de um **documento físico autêntico** — e não de uma tela de celular/monitor, fotocópia colorida, retrato trocado ou imagem manipulada digitalmente. Os registros forenses são imutáveis (`POST`, `GET`, `GET ALL`, `DELETE`).

| Método | Endpoint / Guia | Recurso |
| :--- | :--- | :--- |
|  | Visão geral e capacidades | [Visão geral de Document Liveness](/verifik-pt/resources/document-liveness/) |
|  | Limiares `SOFT` / `REGULAR` / `HARD` e forense IA | [Pontuação e forense](/verifik-pt/resources/document-liveness/scoring-and-forensics/) |
|  | Preços por documento, laudo forense e quando os créditos são devolvidos | [Captura, preços e confiabilidade](/verifik-pt/resources/document-liveness/capture-pricing-and-reliability/) |
|  | Referência de esquema | [O objeto Document Liveness](/verifik-pt/resources/the-document-liveness-object/) |
|  | `POST /v2/document-liveness` | [Criar validação Document Liveness](/verifik-pt/resources/create-a-document-liveness/) |
|  | `GET /v2/document-liveness/{id}` | [Recuperar validação Document Liveness](/verifik-pt/resources/retrieve-a-document-liveness/) |
|  | `GET /v2/document-liveness` | [Listar validações Document Liveness](/verifik-pt/resources/list-all-document-liveness/) |
|  | `DELETE /v2/document-liveness/{id}` | [Excluir validação Document Liveness](/verifik-pt/resources/delete-a-document-liveness/) |

---

## Camada 3 — Digitalização de documentos e OCR (SmartScan)

### Motores de OCR

Escolha **Scan Studio v3** para modelos treinados de alta precisão, **Scan Agent** para OCR orientado por fluxo de projeto com validação antifraude de código de barras PDF417, ou **Scan Prompt** para modelos de extração personalizados.

| Método | Endpoint | Recurso |
| :--- | :--- | :--- |
|  | `POST /v3/ocr/scan-studio` | [Scan Studio (OCR v3)](/verifik-pt/ocr-engines/scan-studio/) |
|  | `POST /v2/ocr/scan-agent` | [Scan Agent](/verifik-pt/ocr-engines/scan-agent/) |
|  | `POST /v2/ocr/scan-prompt` | [Scan Prompt](/verifik-pt/ocr-engines/scan-prompt/) |
|  | `POST /v2/ocr/scan-prompt/template` | [Criar modelo Scan Prompt](/verifik-pt/ocr-engines/scan-prompt/create-a-scan-prompt-template/) |

### CRUD de Document Validations

Armazene, atualize, valide nomes/campos extraídos contra registros oficiais e remova registros de validação documental.

| Método | Endpoint | Recurso |
| :--- | :--- | :--- |
|  | Visão geral do recurso | [Visão geral de Document Validations](/verifik-pt/resources/document-validations/) |
|  | Referência de esquema | [O objeto Document Validation](/verifik-pt/resources/the-document-validation-object/) |
|  | `POST /v2/document-validations` | [Criar uma Document Validation](/verifik-pt/resources/create-a-document-validation/) |
|  | `GET /v2/document-validations/{id}` | [Recuperar uma Document Validation](/verifik-pt/resources/retrieve-a-document-validation/) |
|  | `GET /v2/document-validations` | [Listar Document Validations](/verifik-pt/resources/list-all-document-validations/) |
|  | `PUT /v2/document-validations/{id}` | [Atualizar uma Document Validation](/verifik-pt/resources/update-a-document-validation/) |
|  | `PUT /v2/document-validations/{id}/validate` | [Validar nome e registro oficial](/verifik-pt/resources/create-a-name-validation/) |
|  | `DELETE /v2/document-validations/{id}` | [Excluir uma Document Validation](/verifik-pt/resources/delete-a-document-validation/) |

---

## Início rápido para agentes de IA e laboratório interativo

Copie o prompt abaixo diretamente no **Cursor**, **Claude Code**, **VS Code Copilot** ou **Codex** para estruturar o pipeline em 3 camadas sem inventar rotas:

    - [Laboratório de calibração Document Liveness](/verifik-pt/demos/): Ative os 4 pipelines antifraude, ajuste limiares SOFT/REGULAR/HARD e inspecione payloads JSON forenses de IA de exemplo.

    - [Demos ao vivo de Biometria e HumanID](https://ai.verifik.co/smart-enroll/demos): Teste prova de vida facial iBeta Nível 2, comparação 1:1, busca 1:N e provas HumanID de conhecimento zero no Smart-Agent.

    - [Conectar Verifik MCP ao seu IDE](/verifik-pt/ai/mcp/): Consulte esquemas de biometria, liveness e OCR e custos em créditos diretamente no Cursor ou Claude Code antes de gastar créditos.
