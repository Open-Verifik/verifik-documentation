# Acesso à chave de API por e-mail

> Solicite e confirme um OTP por e-mail para obter seu token de acesso JWT
> Canonical docs: https://docs.verifik.co/verifik-pt/authentication/api-key-access-via-email/

Obtenha um token de acesso JWT da Verifik de forma programática em duas etapas: solicite uma senha de uso único (OTP) para o e-mail cadastrado na sua conta e confirme o OTP para receber seu `accessToken`.

> **TIP: Opção mais rápida pelo painel**
Já está conectado ao Smart-Agent? Você pode criar ou copiar um token de API diretamente em [**Settings → API Keys**](https://ai.verifik.co/settings/api-key).

## Etapa 1: solicitar um OTP por e-mail

### Endpoint

```
POST https://api.verifik.co/v2/projects/email-login
```

Solicite o envio de um OTP para o e-mail de um cliente cadastrado.

### Cabeçalhos

| Nome | Valor |
| --- | --- |
| Accept | `application/json` |

### Parâmetros

| Nome | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- |
| `email` | string | Sim | E-mail do cliente que receberá o OTP. |

### Requisição

#### cURL

```bash
curl -X POST "https://api.verifik.co/v2/projects/email-login?email=user@example.com" \
  -H "Accept: application/json"
```

#### Node.js

```javascript
import axios from "axios";

const { data } = await axios.post("https://api.verifik.co/v2/projects/email-login", null, {
  params: { email: "user@example.com" },
  headers: { Accept: "application/json" },
});
console.log(data);
```

#### PHP

```php
<?php
$ch = curl_init("https://api.verifik.co/v2/projects/email-login?email=user@example.com");
curl_setopt($ch, CURLOPT_HTTPHEADER, ["Accept: application/json"]);
curl_setopt($ch, CURLOPT_POST, true);
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

#### Python

```python
import requests

r = requests.post("https://api.verifik.co/v2/projects/email-login", params={"email": "user@example.com"}, headers={"Accept": "application/json"})
print(r.json())
```

#### Go

```go
package main

import ("net/http"; "fmt")

func main() {
    url := "https://api.verifik.co/v2/projects/email-login?email=user@example.com"
    req, _ := http.NewRequest("POST", url, nil)
    req.Header.Set("Accept", "application/json")
    resp, _ := http.DefaultClient.Do(req)
    defer resp.Body.Close()
    fmt.Println(resp.Status)
}
```

### Resposta

#### 200

```json
{
  "data": {
    "status": "sent",
    "email": "user@example.com",
    "expiresAt": "2025-06-13T17:24:58.000Z"
  },
  "signature": {"message": "Certified by Verifik.co", "dateTime": "January 16, 2024 3:44 PM"},
  "id": "EML01"
}
```

#### 404

```json
{
  "code": "NotFound",
  "message": "invalid_email"
}
```

---

## Etapa 2: confirmar o OTP e receber o JWT

### Endpoint

```
POST https://api.verifik.co/v2/projects/email-login/confirm
```

Confirme o OTP e obtenha um token de acesso JWT.

### Cabeçalhos

| Nome | Valor |
| --- | --- |
| Accept | `application/json` |

### Parâmetros

| Nome | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- |
| `email` | string | Sim | E-mail usado na solicitação do OTP. |
| `otp` | string | Sim | OTP recebido por e-mail. |

### Requisição

#### cURL

```bash
curl -X POST "https://api.verifik.co/v2/projects/email-login/confirm" \
  -H "Accept: application/json" \
  -H "Content-Type: application/json" \
  -d '{"email":"user@example.com","otp":"123456"}'
```

#### Node.js

```javascript
import axios from "axios";

const { data } = await axios.post("https://api.verifik.co/v2/projects/email-login/confirm", { email: "user@example.com", otp: "123456" }, { headers: { Accept: "application/json" } });
console.log(data);
```

#### PHP

```php
<?php
$ch = curl_init("https://api.verifik.co/v2/projects/email-login/confirm");
curl_setopt($ch, CURLOPT_HTTPHEADER, ["Accept: application/json", "Content-Type: application/json"]);
curl_setopt($ch, CURLOPT_POSTFIELDS, json_encode(["email"=>"user@example.com", "otp"=>"123456"]));
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

#### Python

```python
import requests

r = requests.post("https://api.verifik.co/v2/projects/email-login/confirm", json={"email": "user@example.com", "otp": "123456"}, headers={"Accept": "application/json"})
print(r.json())
```

#### Go

```go
package main

import ("bytes"; "net/http"; "fmt")

func main() {
    body := bytes.NewBufferString(`{"email":"user@example.com","otp":"123456"}`)
    req, _ := http.NewRequest("POST", "https://api.verifik.co/v2/projects/email-login/confirm", body)
    req.Header.Set("Accept", "application/json")
    req.Header.Set("Content-Type", "application/json")
    resp, _ := http.DefaultClient.Do(req)
    defer resp.Body.Close()
    fmt.Println(resp.Status)
}
```

### Resposta

#### 200

```json
{
  "data": {
    "accessToken": "<jwt>",
    "tokenType": "bearer"
  }
}
```

#### 400

```json
{
  "message": "invalid_otp",
  "code": "ERROR"
}
```
