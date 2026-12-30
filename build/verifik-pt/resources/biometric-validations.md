# Validações biométricas

> Sistema central de verificação que processa e valida os dados biométricos dos usuários

> Canonical docs: https://docs.verifik.co/verifik-pt/resources/biometric-validations/
### Visão geral

As validações biométricas são o sistema central de verificação da Verifik, que processa e valida os dados biométricos dos usuários durante a autenticação e o cadastro. Pense nelas como o ponto de controle que garante que os usuários são quem dizem ser, verificando sua identidade biométrica por reconhecimento facial e prova de vida.

### Como funcionam as validações biométricas

Cada validação biométrica representa uma única sessão de verificação que processa os dados biométricos enviados pelo usuário. Quando alguém tira uma selfie ou fornece dados biométricos no cadastro, no login ou na verificação da conta, a Verifik cria uma validação biométrica para analisar os dados e confirmar a identidade do usuário.

Atualmente, as validações biométricas aceitam estes tipos:

* **validation** - Processo padrão de verificação biométrica
* **login** - Verificação biométrica para autenticação de usuários
* **onboarding** - Verificação biométrica para cadastro de novos usuários
* **liveness** - Prova de vida e antispoofing

### O que as validações biométricas acompanham

As validações biométricas são sistemas completos que processam todos os aspectos da verificação biométrica:

#### Informações biométricas:
* Reconhecimento facial e correspondência de identidade
* Prova de vida e antispoofing
* Avaliação de qualidade e análise de imagem
* Verificação da identidade do usuário

#### Processo de verificação:
* Captura e processamento de imagem
* Geração de templates biométricos
* Correspondência e comparação de identidade
* Detecção e validação de prova de vida

#### Recursos de segurança:
* Antispoofing e detecção de fraudes
* Avaliação e validação de qualidade
* Correspondência e comparação de templates
* Avaliação e pontuação de risco

### Endpoints da API

#### Criar uma validação biométrica
```http
POST https://api.verifik.co/v2/biometric-validations
```

#### Listar todas as validações biométricas
```http
GET https://api.verifik.co/v2/biometric-validations
```

#### Obter uma validação biométrica
```http
GET https://api.verifik.co/v2/biometric-validations/{validationId}
```

### Estrutura do objeto de validação biométrica

```json
{
  "id": "biometric_validation_123456789",
  "userId": "user_123456789",
  "status": "completed",
  "type": "validation",
  "biometricData": {
    "faceImage": "base64_encoded_image",
    "template": "biometric_template_data",
    "quality": "good"
  },
  "verificationResults": {
    "livenessDetection": "passed",
    "identityMatch": "passed",
    "qualityScore": 0.95,
    "antiSpoofing": "passed"
  },
  "riskScore": 0.05,
  "createdAt": "2024-01-15T10:30:00Z",
  "completedAt": "2024-01-15T10:32:00Z"
}
```

### Casos de uso

- **Autenticação de usuários**: verifique a identidade por meio da verificação biométrica
- **Registro de conta**: confirme a identidade do usuário no cadastro
- **Prevenção de fraudes**: detecte e previna ataques de spoofing biométrico
- **Segurança**: reforce a segurança das contas com a verificação biométrica
