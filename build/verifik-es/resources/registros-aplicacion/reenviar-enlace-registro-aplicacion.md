# Reenviar enlace de registro de aplicación

> Genera una URL hospedada nueva para continuar un App Registration incompleto de SmartEnroll

> Canonical docs: https://docs.verifik.co/verifik-es/resources/registros-aplicacion/reenviar-enlace-registro-aplicacion/
### Endpoint

```
POST https://api.verifik.co/v2/app-registrations/{id}/resend-link
```

Genera una URL de continuación de SmartEnroll hospedado para un App Registration existente e incompleto. Redirige al usuario final a `data.link` para que retome el paso actual en lugar de iniciar un registro nuevo.

Es la API que usa la acción **Reenviar enlace** del admin de Verifik (copiar enlace o enviar correo). Guía de producto: [Reanudar un enrollment incompleto](/verifik-es/smartenroll/reanudar).

Autentica con el **token de API del cliente dueño del proyecto**. No uses el JWT de sesión del enrollee que devolvió create o un `link` anterior.

### Headers

| Name          | Value              |
| ------------- | ------------------ |
| Content-Type  | `application/json` |
| Authorization | `Bearer <token>`   |

### Params

| Name             | Type    | Required | Description                                                                                                                                              |
| ---------------- | ------- | -------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `id`             | string  | Yes      | `_id` del App Registration a reanudar. Parámetro de ruta.                                                                                                |
| `sendEmail`      | boolean | No       | Si es `true` (o `"true"`), envía el enlace al correo del enrollee. Si se omite o es `false`, solo devuelve `token` y `link`.                             |
| `recipientEmail` | string  | No       | Sobrescribe el destinatario. **Solo super-admin.** Los tokens de cliente deben omitir este campo; se usa el email del registro.                          |

El JWT de continuación caduca en **30 minutos**. `expiresInMinutes` no es un parámetro de cliente en este endpoint.

### Request

#### Node.js

```javascript
const fetch = require("node-fetch");

async function run() {
	const appRegistrationId = "6a98727a47eb5690a7f0b68f";
	const res = await fetch(`https://api.verifik.co/v2/app-registrations/${appRegistrationId}/resend-link`, {
		method: "POST",
		headers: {
			"Content-Type": "application/json",
			Authorization: `Bearer ${process.env.VERIFIK_TOKEN}`,
		},
		body: JSON.stringify({
			sendEmail: false,
		}),
	});
	console.log(await res.json());
}

run();
```

#### PHP

```php
<?php
$appRegistrationId = "6a98727a47eb5690a7f0b68f";
$ch = curl_init("https://api.verifik.co/v2/app-registrations/" . $appRegistrationId . "/resend-link");
curl_setopt($ch, CURLOPT_HTTPHEADER, [
    "Content-Type: application/json",
    "Authorization: Bearer " . getenv("VERIFIK_TOKEN")
]);
curl_setopt($ch, CURLOPT_POST, true);
curl_setopt($ch, CURLOPT_POSTFIELDS, json_encode([
    "sendEmail" => false
]));
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

#### Python

```python
import os, requests

app_registration_id = "6a98727a47eb5690a7f0b68f"
url = f"https://api.verifik.co/v2/app-registrations/{app_registration_id}/resend-link"
headers = {
    "Content-Type": "application/json",
    "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"
}
payload = {"sendEmail": False}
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
    appRegistrationId := "6a98727a47eb5690a7f0b68f"
    url := fmt.Sprintf("https://api.verifik.co/v2/app-registrations/%s/resend-link", appRegistrationId)
    payload := map[string]interface{}{
        "sendEmail": false,
    }
    b, _ := json.Marshal(payload)
    req, _ := http.NewRequest("POST", url, bytes.NewBuffer(b))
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
		"token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
		"link": "https://access.verifik.co/sign-up/6266193db77ccc8111730c90?token=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
		"firstName": "Robert",
		"lastName": "Sánchez",
		"fullName": "Robert Sánchez",
		"email": "robert_196@verifik.co",
		"step": "signUpForm",
		"steps": {
			"signUpForm": "mandatory",
			"basicInformation": "skip",
			"document": "optional",
			"liveness": "optional",
			"form": "skip"
		},
		"appRegistrationId": "6a98727a47eb5690a7f0b68f",
		"status": "ONGOING",
		"expiresAt": "2026-09-09 22:14:14",
		"accessType": "app_registration_initiated",
		"issuedAt": 1788990254,
		"emailSent": null
	}
}
```

Cuando `sendEmail` es `true` y el enrollee tiene email, `emailSent` se ve así:

```json
{
	"sent": true,
	"email": "robert_196@verifik.co",
	"mailgunId": "<message-id>"
}
```

#### 403

```json
{
	"code": "access_denied",
	"message": "403:access_denied"
}
```

#### 404

```json
{
	"code": "AppRegistration_not_found",
	"message": "404:AppRegistration_not_found"
}
```

#### 409

```json
{
	"code": "cannot_resend_link_for_this_status",
	"message": "409:cannot_resend_link_for_this_status"
}
```

Los tokens de cliente reciben este error cuando el estado es `COMPLETED`, `COMPLETED_WITHOUT_KYC` o `FAILED`. También se responde `409` con `MissingParameter` si `sendEmail` es true y no hay email del enrollee.

### Notes

-   **URL hospedada**: `data.link` es `{accessAppUrl}/sign-up/{projectId}?token={token}`. En producción el host es `https://access.verifik.co`.
-   **Reanudar, no recrear**: No vuelvas a llamar `POST /v2/app-registrations` con el mismo email o teléfono. Eso responde `409:email_is_registered_already` o `409:phone_is_registered_already`.
-   **Ventana del token de creación**: El JWT de create es válido **120 minutos**. Cuando caduca, genera un enlace nuevo aquí en lugar de reutilizar la URL original.
-   **No es una URL de resume**: [`GET /v2/app-registrations/{id}`](/verifik-es/resources/registros-aplicacion/recuperar-un-registro-aplicacion) y [`PUT /{id}/sync`](/verifik-es/resources/registros-aplicacion/sincronizar-estado-registro-aplicacion) no generan una URL de continuación hospedada. `smartLink` en el objeto App Registration es el producto OneTimeLink (`link.verifik.co`), no este flujo.
-   **Autorización**: Los tokens de sesión del enrollee no pueden llamar este endpoint. Usa el token de API del cliente dueño del proyecto.
