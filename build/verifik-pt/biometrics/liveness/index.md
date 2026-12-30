# Prova de vida

> Detecta se um rosto é ao vivo ou vem de uma imagem/vídeo estático
> Canonical docs: https://docs.verifik.co/verifik-pt/biometrics/liveness/

### Endpoint

**POST** `https://api.verifik.co/v2/face-recognition/liveness`

Detecta se uma imagem facial enviada é de uma pessoa viva ou de uma falsificação (foto impressa, reprodução em tela, reprodução de vídeo ou máscara 3D). Retorna uma pontuação de prova de vida para uma única imagem e o resultado aprovado/reprovado com base em liveness_min_score.

- Certificação iBeta Nível 2
- PAD ISO 30107 Níveis 1 e 2
- Verificação passiva com uma única imagem

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `os` | `string` | Yes | — | Origem da captura. Valores sugeridos: `DESKTOP`, `IOS`, `ANDROID`. Values: `DESKTOP`, `IOS`, `ANDROID`. |
| `image` | `string` | Yes | — | Base64 image data (data URI or raw base64). If an `https` URL is provided, it will be downloaded and converted internally. Example: `<base64 or https url>`. |
| `collection_id` | `string` | No | — | ID de coleção opcional (validado para o cliente autenticado) a associar à tentativa de prova de vida. |
| `liveness_min_score` | `number` | No | `0.6` | Limite de aprovação/reprovação. A aprovação é determinada por `liveness_score > min_score`. Example: `0.6`. |

### Example Request Body

```json
{
  "os": "DESKTOP",
  "image": "<base64 or https url>",
  "liveness_min_score": 0.6
}
```

### Sample Responses

#### 200 OK

Rosto vivo detectado com pontuação acima de liveness_min_score.

```json
{
  "id": "JQ4RM",
  "data": {
    "passed": true,
    "min_score": 0.6,
    "liveness_score": 0.98
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "January 16, 2024 3:44 PM"
  }
}
```

#### 401 Unauthorized

Token Bearer do Authorization ausente ou inválido.

```json
{
  "message": "Authentication required",
  "code": "UNAUTHORIZED"
}
```

#### 403 Forbidden

Token Bearer expirado.

```json
{
  "message": "token_expired",
  "code": "FORBIDDEN"
}
```

#### 409 MissingParameter

Parâmetro obrigatório ausente no corpo da requisição.

```json
{
  "message": "\"os\" is required",
  "code": "MissingParameter"
}
```

#### 500 Error

Erro inesperado no servidor.

```json
{
  "message": "internal_error",
  "code": "ERROR"
}
```

Para o endpoint focado na pontuação, consulte [`POST /v2/face-recognition/liveness-score`](/verifik-pt/biometrics/liveness-score).

> **TIP: Procurando antifalsificação de documentos de identidade?**
Este endpoint verifica a **prova de vida facial** (pessoa viva ou selfie falsificada). Para verificar se a **imagem de um documento de identidade** mostra um cartão físico genuíno, e não uma reprodução em tela, cópia impressa, retrato trocado ou edição digital, consulte [Vivacidade de documentos](/verifik-pt/resources/document-liveness).

## Detecção de ataques de apresentação (PAD)

A prova de vida facial da Verifik usa nossa tecnologia biométrica com detecção de ataques de apresentação (PAD). Ela tem **certificação iBeta Level 2** e está alinhada à **ISO 30107 Level 1 e Level 2**. Foi projetada para detectar vetores comuns de falsificação, como **fotos impressas, reprodução de vídeo e máscaras 3D**, com a verificação de uma única imagem.

## Requisitos da imagem

A prova de vida rejeita imagens inutilizáveis antes de pontuá-las; por isso, a qualidade da captura determina sua taxa de aprovação. A imagem deve conter um único rosto totalmente visível, com caixa do rosto de pelo menos `224x224` pixels, pelo menos 25 pixels de margem até as bordas, pelo menos 80 pixels entre as pupilas e no máximo ±30 graus de inclinação ou rotação. Óculos de sol e lentes olho de peixe não são compatíveis.

Consulte os [requisitos de imagem facial](/verifik-pt/biometrics/face-image-requirements) para ver todas as regras, os códigos de motivo de rejeição e a orientação a exibir aos usuários em cada caso.

## Notas

- Verifique se `Authorization: Bearer <token>` está presente; caso contrário, você receberá `401`/`403`.
- `image` pode ser base64 ou uma URL `https`. Se for URL, o serviço busca e converte internamente.
- A aprovação/reprovação é determinada por `liveness_score > min_score` (o padrão de `min_score` é `0.6`, configurável por `liveness_min_score`).
- O `collection_id` opcional é validado para o cliente autenticado.

Referência Markdown em texto simples

### Endpoint

```
POST https://api.verifik.co/v2/face-recognition/liveness
```

- Cabeçalhos: `Content-Type: application/json`, `Authorization: Bearer <token>`
- Parâmetros obrigatórios: `os` (`DESKTOP` | `IOS` | `ANDROID`), `image` (base64 ou URL https).
- Parâmetros opcionais: `collection_id` (string), `liveness_min_score` (number, padrão `0.6`).
