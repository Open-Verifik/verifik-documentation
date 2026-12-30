# Colômbia — Código de barras da cédula (PDF417)

> Decodifique e, opcionalmente, confira o código de barras PDF417 do verso de uma cédula colombiana a partir de uma imagem do verso via POST /v2/co/cedula/barcode.
> Canonical docs: https://docs.verifik.co/verifik-pt/identity-validation/colombia/colombian-cedula-barcode/

### Endpoint

**POST** `https://api.verifik.co/v2/co/cedula/barcode`

Mesmo caminho no host do app: POST https://verifik.app/v2/co/cedula/barcode.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `backImage` | `string` | Yes | — | Verso da cédula em base64 (com ou sem prefixo data:) ou URL HTTPS pública da imagem. O código de barras deve estar visível e em foco. Example: `https://example.com/sample-cedula-back.jpg`. |
| `documentType` | `string` | No | `s` | Tipo de documento. O padrão é CC. |
| `documentNumber` | `string` | No | — | Conferência: NUIP / número do documento a comparar com os dados do código de barras. |
| `firstName` | `string` | No | — | Conferência: nome(s) a comparar. |
| `lastName` | `string` | No | — | Conferência: sobrenome(s) a comparar. |
| `gender` | `string` | No | — | Conferência: código ou descrição do gênero a comparar. |
| `dateOfBirth` | `string` | No | — | Conferência: data de nascimento a comparar (use o mesmo formato armazenado para a pessoa, ex.: DD/MM/YYYY). |
| `bloodType` | `string` | No | — | Conferência: tipo sanguíneo a comparar. |
| `crossCheck` | `object` | No | — | Alternativa aos campos de conferência no nível superior. Mesmas chaves: documentNumber, firstName, lastName, gender, dateOfBirth, bloodType. Se ambos forem enviados, a API os combina e os campos explícitos do corpo têm precedência. |
| `barcodeReadAttempts` | `number` | No | `retry` | Limite opcional de tentativas internas de leitura quando a imagem é difícil (reflexo, desfoque). Quando omitido, o serviço usa o número padrão de tentativas. |

### Example Request Body

```json
{
  "backImage": "https://example.com/sample-cedula-back.jpg",
  "documentType": "CC",
  "crossCheck": {
    "documentNumber": "1234567890",
    "firstName": "MARIA",
    "lastName": "LOPEZ GARCIA",
    "gender": "F",
    "dateOfBirth": "15/03/1992",
    "bloodType": "O+"
  }
}
```

### Sample Responses

#### 200 (decoded)

```json
{
  "data": {
    "verdict": "decoded",
    "attempts": 1,
    "decoded": {
      "documentNumber": "1234567890",
      "primerNombre": "MARIA",
      "segundoNombre": "ELENA",
      "primerApellido": "LOPEZ",
      "segundoApellido": "GARCIA",
      "gender": "F",
      "dateOfBirth": "15/03/1992",
      "bloodType": "O+",
      "fullName": "MARIA ELENA LOPEZ GARCIA"
    },
    "barcode": {
      "documentNumber": "1234567890",
      "primerNombre": "MARIA",
      "segundoNombre": "ELENA",
      "primerApellido": "LOPEZ",
      "segundoApellido": "GARCIA",
      "gender": "F",
      "dateOfBirth": "15/03/1992",
      "bloodType": "O+",
      "fullName": "MARIA ELENA LOPEZ GARCIA"
    }
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "October 21, 2026 2:30 PM"
  },
  "id": "BC9A2"
}
```

#### 200 (cross-check confirmed)

```json
{
  "data": {
    "verdict": "confirmed",
    "attempts": 2,
    "barcode": {
      "documentNumber": "1234567890",
      "primerNombre": "MARIA",
      "segundoNombre": "ELENA",
      "primerApellido": "LOPEZ",
      "segundoApellido": "GARCIA",
      "gender": "F",
      "dateOfBirth": "15/03/1992",
      "bloodType": "O+",
      "fullName": "MARIA ELENA LOPEZ GARCIA"
    },
    "matchScores": {
      "documentNumber": 1,
      "firstName": 0.98,
      "lastName": 0.97,
      "gender": 1,
      "dateOfBirth": 1,
      "bloodType": 1
    },
    "disagreements": []
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "October 21, 2026 2:31 PM"
  },
  "id": "BC9A3"
}
```

#### 200 (cross-check mismatch)

```json
{
  "data": {
    "verdict": "mismatch",
    "attempts": 1,
    "barcode": {
      "documentNumber": "1234567890",
      "primerNombre": "MARIA",
      "segundoNombre": "ELENA",
      "primerApellido": "LOPEZ",
      "segundoApellido": "GARCIA",
      "gender": "F",
      "dateOfBirth": "15/03/1992",
      "bloodType": "O+",
      "fullName": "MARIA ELENA LOPEZ GARCIA"
    },
    "matchScores": {
      "documentNumber": 1,
      "lastName": 0.42
    },
    "disagreements": [
      "lastName"
    ]
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "October 21, 2026 2:32 PM"
  },
  "id": "BC9A4"
}
```

#### 200 (unreadable)

```json
{
  "data": {
    "verdict": "unreadable",
    "attempts": 3,
    "reason": "Barcode could not be read from the supplied image."
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "October 21, 2026 2:33 PM"
  },
  "id": "BC9A5"
}
```

#### 409

```json
{
  "code": "MissingParameter",
  "message": "backImage is required"
}
```

Leia o **código de barras PDF417** impresso no **verso** de uma *cédula de ciudadanía* (CC) colombiana. Use este endpoint quando já tiver uma captura do verso do documento e quiser obter do código de barras campos de identidade legíveis por máquina, com correspondência aproximada opcional em relação a valores coletados em outra fonte (OCR, entrada do usuário ou uma consulta anterior a `/v2/co/cedula`).

Esta **não** é uma consulta de identidade na Registraduría ou na Procuraduría. Para obter o nome oficial pelo número do documento, use [Cidadão colombiano](/verifik-pt/identity/colombia) (`GET/POST /v2/co/cedula`). Para validar o código de barras em fluxos do SmartScan, consulte [Scan Agent — Código de barras colombiano](/verifik-pt/ocr-engines/scan-agent#colombian-barcode-validation).

:::important Antifraude e detecção de adulteração de documentos
Este endpoint foi projetado especificamente como um **mecanismo antifraude essencial**. Em cenários reais de fraude, criminosos costumam modificar o texto impresso ou a foto na frente da cédula, mas não conseguem falsificar o código de barras 2D PDF417 proprietário no verso. Comparar o código de barras com o OCR da frente expõe imediatamente a adulteração física (**`verdict: "mismatch"`**). Além disso, qualquer tentativa de adulterar ou borrar o próprio código de barras corrompe suas palavras-código de correção de erros Reed-Solomon, fazendo a leitura falhar por completo (**`verdict: "unreadable"`**).

## Prevenção de fraudes: como detecta cédulas adulteradas

Na fraude de identidade colombiana, golpistas raramente falsificam do zero um código de barras 2D válido. Em vez disso, costumam adulterar o texto impresso ou a foto na frente de um documento roubado ou sintético, usando software gráfico ou alterações físicas (por exemplo, mudando o número do documento ou substituindo os nomes do titular).

### Dois principais vetores de ataque e como eles falham

1. **Adulteração da frente (nomes ou NUIP alterados)**
   - O fraudador modifica o texto da frente, mas o **código de barras PDF417 do verso permanece inalterado**, mantendo os dados legítimos do cidadão codificados pela *Registraduría Nacional del Estado Civil*.
   - Quando você informa os valores de OCR da frente via `crossCheck` (ou ativa a validação do código de barras no SmartScan / SmartEnroll), a Verifik compara os valores da frente com o código de barras decodificado.
   - Qualquer divergência resulta em **`verdict: "mismatch"`** e aponta exatamente os campos adulterados em **`disagreements`** (por exemplo, `["documentNumber", "firstName"]`). No SmartEnroll e nos fluxos de registro hospedados, isso interrompe automaticamente o onboarding automatizado e sinaliza o registro para verificação manual (`NEEDS_MANUAL_VERIFICATION`).

2. **Adulteração do código de barras ou inserção de código de barras sintético**
   - Se um fraudador tentar alterar fisicamente, borrar ou remendar a matriz do código de barras para ocultar sua identidade ou fazê-la coincidir com uma frente falsificada, as palavras-código de **correção de erros Reed-Solomon do PDF417** falham.
   - O mecanismo de decodificação não consegue reconstruir o símbolo e retorna **`verdict: "unreadable"`** com `reason: "barcode_not_detected"`.
   - Se um fraudador tentar gerar um código de barras arbitrário, o parser da Verifik valida a estrutura de bytes oficial da Registraduría. Qualquer formato inválido é rejeitado ou resulta em `mismatch` na comparação com os campos da frente.

> **TIP: Boa prática antifraude**
Para onboarding automatizado e avaliação de risco KYC, capture sempre as imagens da **frente** e do **verso** da Cédula colombiana. Qualquer resultado com `verdict: "mismatch"` deve ser tratado como indicador explícito de documento alterado, falsificado ou fraudulento.

### Cobrança

- As respostas **HTTP 200** são **cobradas**, inclusive quando `data.verdict` é **`unreadable`** (o serviço tentou uma leitura faturável do código de barras).
- Os erros de validação **HTTP 409** (`backImage` ausente, payload inválido e semelhantes) **não** são cobrados, de acordo com a [Política de faturamento e consumo de créditos](/verifik-pt/legal/billing-policy).
- A quantidade de créditos depende do **preço configurado por recurso** (painel do cliente, coleção do Postman ou gerente de conta). Esta página não informa um preço fixo.

### Notas

- Use uma imagem do **verso** com o código de barras PDF417 totalmente visível; capturas apenas da frente retornarão **`unreadable`**.
- `backImage` aceita os mesmos formatos **base64** ou **URL HTTPS** dos demais endpoints de visão da Verifik (por exemplo, [Detecção facial](/verifik-biometrics-apis/liveness/face-detection)).
- A verificação cruzada compara os valores informados por você com o conteúdo do código de barras; ela **não** consulta `/v2/co/cedula` nem a Registraduría em seu nome.
- Relacionado: [Guia de documentos de identidade da Colômbia](/verifik-pt/identity-validation/colombia/colombia-identity-documents-guide) · [SmartScan Scan Agent](/verifik-pt/ocr-engines/scan-agent) · [Validação de documento do registro de aplicativo](/verifik-pt/resources/document-validations/create-an-app-registration-document-validation).

Referência Markdown em texto simples

### Endpoint

```
POST https://api.verifik.co/v2/co/cedula/barcode
```

- Parâmetros do corpo: `backImage`, `documentType`, `documentNumber`, `firstName`, `lastName`, `gender`, `dateOfBirth`, `bloodType`, `crossCheck`, `barcodeReadAttempts`
