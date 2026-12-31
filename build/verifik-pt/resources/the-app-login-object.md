# O objeto App Login

> Canonical docs: https://docs.verifik.co/verifik-pt/resources/the-app-login-object/
### Visão geral

O objeto App Login representa sessões de autenticação de usuários na Verifik. Ele acompanha as tentativas de login e as vincula a métodos de validação específicos (e-mail, telefone ou biometria).

### Atributos

#### `client`
**Tipo:** string (id de referência)
**Obrigatório:** Sim

ID do cliente associado a esta solicitação de login.

#### `name`
**Tipo:** String
**Obrigatório:** Não

Nome opcional da sessão de login.

#### `status`
**Tipo:** String
**Obrigatório:** Não

Status da solicitação de login (por exemplo, pending, completed, failed).

#### `project`
**Tipo:** string (id de referência)
**Obrigatório:** Sim

ID do projeto vinculado a esta solicitação de login.

#### `projectFlow`
**Tipo:** string (id de referência)
**Obrigatório:** Sim

ID do ProjectFlow que define a configuração do fluxo deste login.

#### `type`
**Tipo:** String
**Obrigatório:** Sim

Tipo de login em andamento. Deve ser um dos seguintes:
* `email`
* `phone`
* `faceLiveness`

#### `emailValidation`
**Tipo:** string (id de referência)
**Obrigatório:** Não

Referência ao objeto EmailValidation quando o login é feito por e-mail.

#### `phoneValidation`
**Tipo:** string (id de referência)
**Obrigatório:** Não

Referência ao objeto PhoneValidation quando o login é feito por telefone.

#### `biometricValidation`
**Tipo:** string (id de referência)
**Obrigatório:** Não

Referência ao objeto BiometricValidation quando o login é biométrico.

#### `face`
**Tipo:** string (id de referência)
**Obrigatório:** Não

Referência ao objeto IdentityImage, usado para reconhecimento facial ou verificações de prova de vida.

#### `accessControlLog`
**Tipo:** string (id de referência)
**Obrigatório:** Não

Referência ao objeto AccessControlLog, usado para registrar ações de controle de acesso relacionadas a este login.

### Objeto de exemplo

```json
{
  "_id": "66e464acbad79f3a380d408f",
  "client": "5f43a1b5e4b0d51d5b6f3e57",
  "name": "Login for Project A",
  "status": "completed",
  "project": "5f43a1b5e4b0d51d5b6f3e58",
  "projectFlow": "5f43a1b5e4b0d51d5b6f3e59",
  "type": "email",
  "emailValidation": "5f43a1b5e4b0d51d5b6f3e60",
  "phoneValidation": null,
  "biometricValidation": null,
  "face": null,
  "accessControlLog": "5f43a1b5e4b0d51d5b6f3e61",
  "createdAt": "2024-09-13T16:13:32.942Z",
  "updatedAt": "2024-09-13T16:13:32.942Z"
}
```
