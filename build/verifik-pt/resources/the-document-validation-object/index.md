# O objeto Document Validation

> Canonical docs: https://docs.verifik.co/verifik-pt/resources/the-document-validation-object/
### Visão geral

O objeto Document Validation representa o processo de verificação de documentos nos seus projetos Verifik. Ele contém todas as informações necessárias para acompanhar e gerenciar solicitações de verificação de documentos, incluindo digitalização, processamento OCR e resultados da validação.

### Atributos

#### `appRegistration`

Tipo: string (id de referência)
Obrigatório: não

Referência ao objeto AppRegistration associado a esta validação de documento.

#### `client`

Tipo: string (id de referência)
Obrigatório: não

Referência ao objeto Client associado a esta validação de documento.

#### `project`

Tipo: string (id de referência)
Obrigatório: não

Referência ao objeto Project associado a esta validação de documento.

#### `projectFlow`

Tipo: string (id de referência)
Obrigatório: não

Referência ao objeto ProjectFlow associado a esta validação de documento.

#### `status`

Tipo: String
Obrigatório: sim

O status atual do processo de validação de documento. Pode ser:

* `"new"` - Solicitação de validação criada, mas ainda não processada (padrão)
* `"pending"` - O documento está sendo processado
* `"completed"` - Validação do documento concluída com sucesso
* `"failed"` - Falha na validação do documento
* `"expired"` - A sessão de validação expirou

#### `documentType`

Tipo: String
Obrigatório: sim

O tipo de documento validado:

* `"id"` - Documento nacional de identidade
* `"passport"` - Passaporte
* `"driver_license"` - Carteira de motorista
* `"other"` - Outro tipo de documento

#### `country`

Tipo: String
Obrigatório: sim

O código do país onde o documento foi emitido (por exemplo, "US", "CO", "MX").

#### `documentData`

Type: Object
Obrigatório: não

Contém os dados extraídos do documento:

* `firstName` - Nome no documento
* `lastName` - Sobrenome no documento
* `middleName` - Nome do meio no documento
* `documentNumber` - Número do documento
* `birthDate` - Data de nascimento
* `expirationDate` - Data de validade do documento
* `issueDate` - Data de emissão do documento
* `gender` - Gênero
* `nationality` - Nacionalidade

#### `ocrResults`

Type: Object
Obrigatório: não

Contém os resultados do processamento de OCR:

* `confidence` - Pontuação de confiança do OCR
* `rawText` - Texto bruto extraído
* `fields` - Resultados da extração estruturada de campos

#### `validationResults`

Type: Object
Obrigatório: não

Contém os resultados da validação:

* `documentAuthenticity` - Resultado da verificação de autenticidade do documento
* `dataConsistency` - Resultado da verificação de consistência dos dados
* `livenessDetection` - Resultado da prova de vida
* `antiSpoofing` - Resultado da detecção antifraude (anti-spoofing)

#### `images`

Type: Object
Obrigatório: não

Contém as imagens do documento:

* `frontImage` - Imagem da frente (base64)
* `backImage` - Imagem do verso (base64)
* `selfieImage` - Selfie para comparação

#### `riskScore`

Tipo: Number
Obrigatório: não

Pontuação de avaliação de risco da validação.

#### `age`

Tipo: String
Obrigatório: não

Idade calculada a partir da data de nascimento.

#### `backUrl`

Tipo: String
Obrigatório: não

URL de retorno após a validação.

#### `frontUrl`

Tipo: String
Obrigatório: não

URL de redirecionamento para o front após a validação.

#### `documentLiveness`

Type: string (reference id) | Object
Obrigatório: não

Referência (ou objeto de resumo populado) ao registro [`DocumentLiveness`](/verifik-pt/resources/the-document-liveness-object) vinculado, criado automaticamente na Etapa 2 do SmartEnroll (`projectFlow.documents.documentLiveness.enabled`) ou anexado por uma nova execução do SmartScan (`POST /v2/document-liveness` com `documentValidationId`). Inclui `isLive`, `aggregatedScore`, probabilidades por pipeline, `decisionConfidence` e `forensicAnalysis` opcional.

#### `manualReviewLog`

Type: Array of Object
Obrigatório: não

Histórico de auditoria das ações de verificação manual de documentos e revisão manual de nomes (`PUT /v2/document-validations/:id/manual-verification` e `PUT /v2/document-validations/:id/manual-name-review`), registrando revisor, `namesMatch`, `note` e `reviewedAt`.

#### `createdAt`

Tipo: Date
Obrigatório: sim

Data e hora de criação da validação de documento.

#### `updatedAt`

Tipo: Date
Obrigatório: sim

Data e hora da última atualização da validação de documento.

#### `completedAt`

Tipo: Date
Obrigatório: não

Data e hora em que a validação de documento foi concluída com sucesso.

### Objeto de exemplo

```json
{
  "_id": "document_validation_123456789",
  "appRegistration": "reg_123456789",
  "client": "client_123456789",
  "project": "project_123456789",
  "projectFlow": "flow_123456789",
  "status": "VALIDATED",
  "documentType": "CC",
  "country": "CO",
  "documentData": {
    "firstName": "John",
    "lastName": "Doe",
    "middleName": "Michael",
    "documentNumber": "123456789",
    "birthDate": "1990-01-15",
    "expirationDate": "2030-01-15",
    "issueDate": "2020-01-15",
    "gender": "M",
    "nationality": "CO"
  },
  "ocrResults": {
    "confidence": 0.95,
    "rawText": "REPUBLICA DE COLOMBIA...",
    "fields": {
      "firstName": "John",
      "lastName": "Doe"
    }
  },
  "documentLiveness": {
    "_id": "69001b0d3440483cbaae2d68",
    "isLive": true,
    "aggregatedScore": 0.8921,
    "screenReplayScore": 0.9412
  },
  "manualReviewLog": [],
  "riskScore": 0.05,
  "age": "34",
  "createdAt": "2026-10-30T10:30:00Z",
  "updatedAt": "2026-10-30T10:32:00Z",
  "completedAt": "2026-10-30T10:32:00Z"
}
```

### Recursos

- **Identificação única**: cada validação tem um ID único para referência
- **Vários estados**: suporte a diferentes estados do processo de validação
- **Tipos de documento**: suporte a identidades, passaportes, carteiras de habilitação e outros
- **Dados extraídos**: informações completas extraídas do documento
- **Processamento de OCR**: resultados do reconhecimento óptico de caracteres
- **Resultados da validação**: verificação de autenticidade e consistência
- **Imagens**: frente, verso e selfie em base64
- **Avaliação de risco**: pontuação de risco da validação
- **Registro completo de datas**: criação, atualização e conclusão
- **Informações de contexto**: dados de cliente, projeto e fluxo de projeto
