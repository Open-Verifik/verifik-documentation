# Validações de documentos

> Sistema central de verificação que processa e valida os documentos de identidade dos usuários

> Canonical docs: https://docs.verifik.co/verifik-pt/resources/document-validations/
### Visão geral

As validações de documentos são o sistema central de verificação da Verifik, que processa e valida os documentos de identidade dos usuários durante o registro de aplicativo. Pense nelas como o controle de qualidade que garante que os documentos são autênticos, legíveis e correspondem à identidade declarada pelo usuário.

### Como funcionam as validações de documentos

Cada validação de documento representa uma única sessão de verificação que processa os documentos de identidade enviados pelo usuário. Quando alguém envia ou digitaliza sua identidade, passaporte ou habilitação, a Verifik cria uma validação de documento para analisar o documento, extrair informações e verificar sua autenticidade.

Atualmente, as validações de documentos aceitam estes tipos:

* **validation** - Processo padrão de verificação de documento
* **login** - Verificação de documento para fluxos de login
* **signup** - Verificação de documento para cadastro de novos usuários
* **ocr** - Processamento de reconhecimento óptico de caracteres
* **demo** - Para fins de demonstração e teste

### O que as validações de documentos acompanham

As validações de documentos são sistemas completos que processam todos os aspectos dos documentos de identidade:

#### Informações do documento

* Tipo e categoria do documento (identidade, passaporte, habilitação)
* Número do documento e dados de identificação
* Verificação de país e nacionalidade
* Extração de informações de idade e gênero

#### Processo de verificação

* Método de entrada (câmera, envio de arquivo ou não definido)
* Avaliação de qualidade e legibilidade do documento
* Extração e validação de texto por OCR
* Verificação de elementos de segurança

#### Resultados da validação

* Verificação da autenticidade do documento
* Validação da exatidão das informações
* Detecção de elementos de segurança
* Avaliação e pontuação de risco

### Endpoints da API

#### Criar uma validação de documento

`POST https://api.verifik.co/v2/document-validations`

#### Listar todas as validações de documentos

`GET https://api.verifik.co/v2/document-validations`

#### Obter uma validação de documento

`GET https://api.verifik.co/v2/document-validations/{validationId}`

#### Atualizar uma validação de documento

`PUT https://api.verifik.co/v2/document-validations/{validationId}`

#### Excluir uma validação de documento

`DELETE https://api.verifik.co/v2/document-validations/{validationId}`

### Estrutura do objeto Document Validation

```json
{
  "id": "validation_123456789",
  "documentType": "passport",
  "status": "completed",
  "documentInfo": {
    "documentNumber": "123456789",
    "country": "US",
    "nationality": "American",
    "firstName": "John",
    "lastName": "Doe",
    "dateOfBirth": "1990-01-15",
    "gender": "Male"
  },
  "verificationResults": {
    "authenticity": "passed",
    "quality": "good",
    "ocrAccuracy": 0.98,
    "securityFeatures": "detected"
  },
  "riskScore": 0.15,
  "createdAt": "2024-01-15T10:30:00Z",
  "completedAt": "2024-01-15T10:32:00Z"
}
```

### Casos de uso

* Verificação de identidade - Verifique a identidade dos usuários por meio da validação de documentos
* Conformidade - Atenda aos requisitos regulatórios de verificação de documentos
* Prevenção de fraudes - Detecte documentos fraudulentos ou manipulados
* Extração de dados - Extraia dados estruturados de documentos de identidade
}
```

## Use Cases

- **Identity Verification**: Verify user identity through document validation
- **Compliance**: Meet regulatory requirements for document verification
- **Fraud Prevention**: Detect fraudulent or manipulated documents
- **Data Extraction**: Extract structured data from identity documents
