# Acceso con API Key por email

> Solicita y confirma un OTP por correo para obtener tu token de acceso JWT
> Canonical docs: https://docs.verifik.co/verifik-es/autenticacion/acceso-con-llave-por-email/

Obtén un token de acceso JWT de Verifik por código en dos pasos: solicita una contraseña de un solo uso (OTP) al correo registrado de tu cuenta y confírmala para recibir tu `accessToken`.

> **TIP: Opción más rápida desde el panel**
¿Ya iniciaste sesión en Smart-Agent? Puedes crear o copiar un token de API directamente en [**Settings → API Keys**](https://ai.verifik.co/settings/api-key).

## Paso 1: solicita un OTP por correo

### Endpoint

```
POST https://api.verifik.co/v2/projects/email-login
```

Solicita el envío de un OTP al correo de un cliente registrado.

### Encabezados

| Nombre | Valor |
| --- | --- |
| Accept | `application/json` |

### Parámetros

| Nombre | Tipo | Requerido | Descripción |
| --- | --- | --- | --- |
| `email` | string | Sí | Correo del cliente que recibirá el OTP. |

### Solicitud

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

### Respuesta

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

## Paso 2: confirma el OTP y recibe el JWT

### Endpoint

```
POST https://api.verifik.co/v2/projects/email-login/confirm
```

Confirma el OTP y obtén un token de acceso JWT.

### Encabezados

| Nombre | Valor |
| --- | --- |
| Accept | `application/json` |

### Parámetros

| Nombre | Tipo | Requerido | Descripción |
| --- | --- | --- | --- |
| `email` | string | Sí | Correo usado en la solicitud del OTP. |
| `otp` | string | Sí | OTP recibido por correo. |

### Solicitud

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

### Respuesta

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
