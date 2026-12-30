# Accès à la clé API par e-mail

> Demandez et confirmez un OTP par e-mail pour obtenir votre jeton d'accès JWT
> Canonical docs: https://docs.verifik.co/verifik-fr/authentication/api-key-access-via-email/

Obtenez un jeton d'accès JWT Verifik par programmation en deux étapes : demandez un mot de passe à usage unique (OTP) envoyé à l'e-mail enregistré de votre compte, puis confirmez l'OTP pour recevoir votre `accessToken`.

> **TIP: Option plus rapide via le tableau de bord**
Déjà connecté à Smart-Agent ? Vous pouvez créer ou copier un jeton API directement dans [**Settings → API Keys**](https://ai.verifik.co/settings/api-key).

## Étape 1 : demander un OTP par e-mail

### Endpoint

```
POST https://api.verifik.co/v2/projects/email-login
```

Demandez l'envoi d'un OTP à l'e-mail d'un client enregistré.

### En-têtes

| Nom | Valeur |
| --- | --- |
| Accept | `application/json` |

### Paramètres

| Nom | Type | Requis | Description |
| --- | --- | --- | --- |
| `email` | string | Oui | E-mail du client qui recevra l'OTP. |

### Requête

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

### Réponse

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

## Étape 2 : confirmer l'OTP et recevoir le JWT

### Endpoint

```
POST https://api.verifik.co/v2/projects/email-login/confirm
```

Confirmez l'OTP et obtenez un jeton d'accès JWT.

### En-têtes

| Nom | Valeur |
| --- | --- |
| Accept | `application/json` |

### Paramètres

| Nom | Type | Requis | Description |
| --- | --- | --- | --- |
| `email` | string | Oui | E-mail utilisé dans la demande d'OTP. |
| `otp` | string | Oui | OTP reçu par e-mail. |

### Requête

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

### Réponse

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
