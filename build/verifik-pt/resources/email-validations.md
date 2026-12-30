# Validações por e-mail

> Sistema central de verificação que processa e valida os endereços de e-mail dos usuários

> Canonical docs: https://docs.verifik.co/verifik-pt/resources/email-validations/
### Visão geral

As validações de e-mail são o sistema central de verificação da Verifik, que processa e valida os endereços de e-mail dos usuários durante a autenticação e o cadastro. Pense nelas como o ponto de controle que garante que os usuários são quem dizem ser, verificando a titularidade do e-mail por meio de códigos seguros.

### Como funcionam as validações por e-mail

Cada validação de e-mail representa uma única sessão de verificação que processa o endereço de e-mail enviado pelo usuário. Quando alguém informa o e-mail no cadastro, no login ou na verificação da conta, a Verifik cria uma validação de e-mail para enviar um código de verificação seguro e confirmar a titularidade do e-mail.

Atualmente, as validações por e-mail aceitam estes tipos:

* **validation** - Processo padrão de verificação de e-mail
* **login** - Verificação de e-mail para autenticação de usuários
* **onboarding** - Verificação de e-mail para cadastro de novos usuários
* **oneTimeLink** - Verificação por link de acesso de uso único

### O que as validações por e-mail acompanham

As validações de e-mail são sistemas completos que processam todos os aspectos da verificação de e-mail:

#### Informações do e-mail
* Endereço de e-mail e verificação de titularidade
* Nome e dados de contato do usuário
* Associação com projeto e cliente
* Método de verificação e configurações de segurança

#### Processo de verificação
* Geração e envio de senhas de uso único (OTP)
* Status de envio do e-mail e confirmação de entrega
* Validação do código e tentativas de verificação
* Gestão de expiração e segurança

#### Recursos de segurança
* Limitação de taxa e prevenção de abuso
* Geração e validação seguras de códigos
* Rastreamento e confirmação de entrega
* Detecção e prevenção de fraudes

### Endpoints da API

#### Criar uma validação de e-mail
```http
POST https://api.verifik.co/v2/email-validations
```

#### Listar todas as validações de e-mail
```http
GET https://api.verifik.co/v2/email-validations
```

#### Obter uma validação de e-mail
```http
GET https://api.verifik.co/v2/email-validations/{validationId}
```

#### Confirmar uma validação de e-mail
```http
POST https://api.verifik.co/v2/email-validations/{validationId}/validate
```

### Estrutura do objeto de validação por e-mail

```json
{
  "id": "email_validation_123456789",
  "email": "user@example.com",
  "status": "completed",
  "type": "validation",
  "verificationCode": "123456",
  "attempts": 1,
  "maxAttempts": 3,
  "expiresAt": "2024-01-15T11:30:00Z",
  "deliveryStatus": "delivered",
  "validatedAt": "2024-01-15T10:32:00Z",
  "createdAt": "2024-01-15T10:30:00Z"
}
```

### Casos de uso

- **Autenticação de usuários**: verifique a titularidade do e-mail para um login seguro
- **Registro de conta**: confirme endereços de e-mail no cadastro
- **Redefinição de senha**: verifique a titularidade do e-mail para recuperação de senha
- **Segurança**: reforce a segurança das contas com a verificação de e-mail
