# Criar uma Validação de Telefone de App Registration

> Crie uma validação de telefone para um app registration para verificar números de telefone de usuários

> Canonical docs: https://docs.verifik.co/verifik-pt/resources/phone-validations/create-an-app-registration-phone-validation/
### Endpoint

```
POST https://api.verifik.co/v2/phone-validations/app-registration
```

Uma Validação de Telefone é uma instância no sistema da Verifik que permite processar e validar números de telefone durante o processo de app registration. Esse processo garante a autenticidade dos números de telefone dos usuários e oferece verificação segura por meio de métodos de entrega SMS ou WhatsApp.

> **WARNING**
O token JWT que você deve usar ao criar `App Registration Phone Validations` é fornecido na criação do `App Registration`. Você deve usar o token retornado ao criar um [App Registration](https://docs.verifik.co/resources/app-registrations/create-an-app-registration) para autenticar esta requisição.

### Headers

| Name | Value |
| --- | --- |
| Content-Type | `application/json` |
| Authorization | `Bearer <token>` |

### Params

| Name | Type | Required | Description |
| --- | --- | --- | --- |
| `project` | string | Yes | O identificador único do projeto em que esta validação de telefone será usada |
| `validationMethod` | string | Yes | O método de validação. Deve ser `verificationCode` |
| `phone` | string | Yes | O número de telefone que será validado. Espaços serão removidos automaticamente durante o processamento |
| `countryCode` | string | Yes | O código do país do número de telefone no formato `+XXX` (ex.: `+507` para o Panamá, `+1` para os Estados Unidos). Deve corresponder ao formato `+` seguido de 1 a 3 dígitos |
| `type` | string | Yes | Tipo de validação. Deve ser um de: `validation`, `login`, `onboarding` ou `oneTimeLink` |
| `expiresAt` | string | No | Data de expiração opcional para o código de validação. Se não for fornecida, um tempo de expiração padrão será definido. Formato: ISO 8601 (ex.: `2024-12-31T23:59:59.000Z`) |
| `redirectUrl` | string | No | URL opcional para redirecionamento após a validação |
| `webhookUrl` | string | No | URL de webhook opcional para notificações de validação |
| `identityUrl` | string | No | URL opcional de verificação de identidade |
| `requires2FA` | boolean | No | Flag opcional que indica se a autenticação de dois fatores é necessária. O padrão é `false` |
| `ipAddress` | string | No | Endereço IP opcional do usuário |

#### Valores de Validation Method

| Value | Description |
| --- | --- |
| `verificationCode` | Envia uma senha de uso único (OTP) ao número de telefone para verificação |

#### Valores de Type

| Value | Description |
| --- | --- |
| `onboarding` | Verificação de telefone durante o cadastro do usuário (recomendado para app registrations) |
| `validation` | Validação geral de número de telefone |
| `login` | Verificação de telefone durante o login do usuário |
| `oneTimeLink` | Validação por link de uso único |

### Request

#### Node.js

```javascript
const fetch = require("node-fetch");

async function run() {
  const res = await fetch("https://api.verifik.co/v2/phone-validations/app-registration", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${process.env.VERIFIK_TOKEN}`,
    },
    body: JSON.stringify({
      project: "507f1f77bcf86cd799439011",
      validationMethod: "verificationCode",
      phone: "62647737",
      countryCode: "+507",
      type: "onboarding"
    }),
  });
  console.log(await res.json());
}

run();
```

#### PHP

```php
<?php
$ch = curl_init("https://api.verifik.co/v2/phone-validations/app-registration");
curl_setopt($ch, CURLOPT_HTTPHEADER, [
    "Content-Type: application/json",
    "Authorization: Bearer " . getenv("VERIFIK_TOKEN")
]);
$body = json_encode([
    "project" => "507f1f77bcf86cd799439011",
    "validationMethod" => "verificationCode",
    "phone" => "62647737",
    "countryCode" => "+507",
    "type" => "onboarding"
]);
curl_setopt($ch, CURLOPT_POSTFIELDS, $body);
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

#### Python

```python
import os, requests

url = "https://api.verifik.co/v2/phone-validations/app-registration"
headers = {
    "Content-Type": "application/json",
    "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"
}
payload = {
    "project": "507f1f77bcf86cd799439011",
    "validationMethod": "verificationCode",
    "phone": "62647737",
    "countryCode": "+507",
    "type": "onboarding"
}
r = requests.post(url, json=payload, headers=headers)
print(r.json())
```

#### Go

```go
package main

import (
    "bytes"
    "encoding/json"
    "fmt"
    "net/http"
    "os"
)

func main() {
    payload := map[string]interface{}{
        "project": "507f1f77bcf86cd799439011",
        "validationMethod": "verificationCode",
        "phone": "62647737",
        "countryCode": "+507",
        "type": "onboarding",
    }
    b, _ := json.Marshal(payload)
    req, _ := http.NewRequest("POST", "https://api.verifik.co/v2/phone-validations/app-registration", bytes.NewBuffer(b))
    req.Header.Set("Content-Type", "application/json")
    req.Header.Set("Authorization", "Bearer "+os.Getenv("VERIFIK_TOKEN"))
    resp, _ := http.DefaultClient.Do(req)
    defer resp.Body.Close()
    var out map[string]interface{}
    json.NewDecoder(resp.Body).Decode(&out)
    fmt.Println(out)
}
```

### Response

#### 200

```json
{
    "data": {
        "client": "507f1f77bcf86cd799439013",
        "project": "507f1f77bcf86cd799439011",
        "projectFlow": "507f1f77bcf86cd799439015",
        "status": "sent",
        "countryCode": "+507",
        "phone": "62647737",
        "phoneGateway": "whatsapp",
        "otp": "$2a$10$/v55.1QmwlCdX6zD1jy51OF87POIDZzj30.UmTtp13pZv6uKm.a.m",
        "expiresAt": "2024-12-02T17:15:35.000Z",
        "phoneData": {},
        "type": "validation",
        "redirectUrl": "https://api.verifik.co",
        "requires2FA": false,
        "ipAddress": "172.17.0.1",
        "language": "en",
        "_id": "674de8df21c72be3cc42b8a7",
        "updatedAt": "2024-12-02T17:05:36.788Z",
        "createdAt": "2024-12-02T17:05:36.788Z",
        "__v": 0,
        "new": true
    }
}
```

#### 409

```json
{
    "code": "MissingParameter",
    "message": "missing project\n. missing validationMethod\n. missing phone\n. missing countryCode\n. missing type"
}
```

#### 409 (Invalid Country Code Format)

```json
{
    "code": "MissingParameter",
    "message": "Invalid countryCode format. CountryCode should be in the format + followed by 1 to 3 digits."
}
```

#### 404 (Project Not Found)

```json
{
    "code": "project_not_found",
    "message": "404:project_not_found"
}
```

#### 404 (Project Flow Not Found)

```json
{
    "code": "projectFlow_not_found",
    "message": "404:projectFlow_not_found"
}
```

### Observações

- **Formato do Country Code**: O `countryCode` deve estar no formato `+XXX`, em que X são dígitos (máximo de 1 a 3 dígitos). Por exemplo: `+1`, `+507`, `+52`.
- **Número de telefone**: Espaços nos números de telefone são removidos automaticamente durante o processamento.
- **Segurança do OTP**: O OTP é criptografado com bcrypt antes do armazenamento, por segurança.
- **Gateway padrão**: As validações de telefone usam WhatsApp como método de entrega padrão, com base na configuração do fluxo do projeto.
- **Vinculação automática**: Quando criada pelo endpoint de app-registration, a validação de telefone é vinculada automaticamente ao registro de app registration do usuário.
- **Cobrança de créditos**: Este endpoint cobra automaticamente créditos do seu plano SmartEnroll.
- **App Registration obrigatório**: Este endpoint exige uma sessão ativa de app registration. Você deve usar o token retornado ao criar um App Registration.
