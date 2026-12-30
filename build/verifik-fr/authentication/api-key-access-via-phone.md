# Accès à la clé API par téléphone

> Obtenez un jeton d'accès JWT Verifik par programmation grâce à la vérification OTP du téléphone par SMS ou WhatsApp.
> Canonical docs: https://docs.verifik.co/verifik-fr/authentication/api-key-access-via-phone/

Obtenez un jeton d'accès JWT Verifik par programmation en deux étapes : demandez un mot de passe à usage unique (OTP) envoyé au numéro de téléphone enregistré de votre compte, puis confirmez l'OTP pour recevoir votre JWT Bearer.

> **TIP: Option plus rapide via le tableau de bord**
Déjà connecté à Smart-Agent ? Vous pouvez créer ou copier un jeton API directement dans [**Settings → API Keys**](https://ai.verifik.co/settings/api-key).

## Étape 1 : demander un OTP par téléphone

### Endpoint

```
POST https://api.verifik.co/v2/projects/phone-login
```

Envoie un mot de passe à usage unique (OTP) pour vérifier que le numéro de téléphone appartient à votre compte client Verifik enregistré.

### En-têtes

| Nom          | Valeur              |
| ------------- | ------------------ |
| Content-Type  | `application/json` |

### Paramètres

| Nom           | Type   | Requis | Description                                    |
| -------------- | ------ | -------- | ---------------------------------------------- |
| `countryCode`  | string | Oui      | Indicatif du pays pour le numéro de téléphone             |
| `phone`        | number | Oui      | Numéro de téléphone                                   |
| `type`         | string | Oui      | Type de demande. Utilisez "login" pour l'authentification |

### Requête

#### JavaScript

```javascript
import axios from 'axios';

const options = {
  method: 'POST',
  url: 'https://api.verifik.co/v2/projects/phone-login',
  headers: {
    'Content-Type': 'application/json'
  },
  data: {
    countryCode: '+1',
    phone: 1234566663,
    type: 'login'
  }
};

try {
  const { data } = await axios.request(options);
  console.log(data);
} catch (error) {
  console.error(error);
}
```

#### Python

```python
import http.client
import json

conn = http.client.HTTPSConnection("api.verifik.co")

payload = json.dumps({
    "countryCode": "+1",
    "phone": 1234566663,
    "type": "login"
})

headers = {
    'Content-Type': 'application/json'
}

conn.request("POST", "/v2/projects/phone-login", payload, headers)

res = conn.getresponse()
data = res.read()

print(data.decode("utf-8"))
```

#### Swift

```swift
import Foundation

let headers = [
  "Content-Type": "application/json"
]

let parameters = [
    "countryCode": "+1",
    "phone": 1234566663,
    "type": "login"
] as [String : Any]

let postData = try JSONSerialization.data(withJSONObject: parameters, options: [])

let request = NSMutableURLRequest(url: NSURL(string: "https://api.verifik.co/v2/projects/phone-login")! as URL,
                                        cachePolicy: .useProtocolCachePolicy,
                                    timeoutInterval: 10.0)
request.httpMethod = "POST"
request.allHTTPHeaderFields = headers
request.httpBody = postData

let session = URLSession.shared
let dataTask = session.dataTask(with: request as URLRequest, completionHandler: { (data, response, error) -> Void in
  if (error != nil) {
    print(error as Any)
  } else {
    let httpResponse = response as? HTTPURLResponse
    print(httpResponse)
  }
})

dataTask.resume()
```

#### PHP

```php
<?php

$client = new \GuzzleHttp\Client();

$response = $client->request('POST', 'https://api.verifik.co/v2/projects/phone-login', [
  'headers' => [
    'Content-Type' => 'application/json',
  ],
  'json' => [
    'countryCode' => '+1',
    'phone' => 1234566663,
    'type' => 'login'
  ]
]);

echo $response->getBody();
```

### Réponse

#### 200

```json
{
    "data": {
        "client": "613375a1eab2fe08527f81e2",
        "project": "6266193db77ccc8111730c90",
        "projectFlow": "658ed28b0990f300134d7b78",
        "status": "sent",
        "countryCode": "+1",
        "phone": "1234566663",
        "phoneGateway": "whatsapp",
        "otp": "$2a$10$fdoxDgtv6J7E4nnZoCORSOiUbpCGOOE5JWghrvAUNZIoX5h81zJLq",
        "expiresAt": "2024-05-29T03:51:26.000Z",
        "phoneData": {
            "title": "Verifik Client"
        },
        "type": "login",
        "redirectUrl": "https://verifik.co",
        "requires2FA": false,
        "language": "en",
        "_id": "6656a3e6eb43abfd7146abb6",
        "updatedAt": "2024-05-29T03:41:27.009Z",
        "createdAt": "2024-05-29T03:41:27.009Z",
        "__v": 0,
        "new": true,
        "providerConfirmation": {}
    },
    "signature": {
        "dateTime": "May 29, 2024 3:41 AM",
        "message": "Certified by Verifik.co"
    },
    "id": "Y0628"
}
```

#### 400

```json
{
    "code": "BadRequest",
    "message": "Invalid phone number format.",
    "signature": {
        "dateTime": "August 31, 2022 3:24 PM",
        "message": "Certified by Verifik.co"
    }
}
```

#### 409

```json
{
    "code": "MissingParameter",
    "message": "missing countryCode\n. missing phone\n. missing type\n"
}
```

## Confirmation de l'OTP

### Endpoint

```
https://api.verifik.co/v2/projects/phone-login/confirm
```

Les services de confirmation OTP servent à générer une connexion ("login") au compte Verifik en validant que l'OTP transmis correspond à celui envoyé au téléphone. La réponse contient le jeton d'accès, que l'utilisateur peut employer pour ses requêtes.

### Paramètres

| Nom           | Type   | Requis | Description                                    |
| -------------- | ------ | -------- | ---------------------------------------------- |
| `countryCode`  | string | Oui      | Indicatif du pays pour le numéro de téléphone             |
| `phone`        | number | Oui      | Numéro de téléphone                                   |
| `otp`          | string | Oui      | Mot de passe à usage unique reçu par téléphone           |

### Requête

#### JavaScript

```javascript
import axios from 'axios';

const options = {
  method: 'POST',
  url: 'https://api.verifik.co/v2/projects/phone-login/confirm',
  headers: {
    'Content-Type': 'application/json'
  },
  data: {
    countryCode: '+1',
    phone: 1234566663,
    otp: '123456'
  }
};

try {
  const { data } = await axios.request(options);
  console.log(data);
} catch (error) {
  console.error(error);
}
```

#### Python

```python
import http.client
import json

conn = http.client.HTTPSConnection("api.verifik.co")

payload = json.dumps({
    "countryCode": "+1",
    "phone": 1234566663,
    "otp": "123456"
})

headers = {
    'Content-Type': 'application/json'
}

conn.request("POST", "/v2/projects/phone-login/confirm", payload, headers)

res = conn.getresponse()
data = res.read()

print(data.decode("utf-8"))
```

#### Swift

```swift
import Foundation

let headers = [
  "Content-Type": "application/json"
]

let parameters = [
    "countryCode": "+1",
    "phone": 1234566663,
    "otp": "123456"
] as [String : Any]

let postData = try JSONSerialization.data(withJSONObject: parameters, options: [])

let request = NSMutableURLRequest(url: NSURL(string: "https://api.verifik.co/v2/projects/phone-login/confirm")! as URL,
                                        cachePolicy: .useProtocolCachePolicy,
                                    timeoutInterval: 10.0)
request.httpMethod = "POST"
request.allHTTPHeaderFields = headers
request.httpBody = postData

let session = URLSession.shared
let dataTask = session.dataTask(with: request as URLRequest, completionHandler: { (data, response, error) -> Void in
  if (error != nil) {
    print(error as Any)
  } else {
    let httpResponse = response as? HTTPURLResponse
    print(httpResponse)
  }
})

dataTask.resume()
```

#### PHP

```php
<?php

$client = new \GuzzleHttp\Client();

$response = $client->request('POST', 'https://api.verifik.co/v2/projects/phone-login/confirm', [
  'headers' => [
    'Content-Type' => 'application/json',
  ],
  'json' => [
    'countryCode' => '+1',
    'phone' => 1234566663,
    'otp' => '123456'
  ]
]);

echo $response->getBody();
```

### Réponse

#### 200

```json
{
    "data": {
        "accessToken": "eyJhbGcpXVCJ9.eyJjbGllbnR...JZCIYiUzNjEaIWxYShWeBaRs",
        "tokenType": "bearer"
    }
}
```

#### 400

```json
{
    "code": "BadRequest",
    "message": "Invalid OTP code.",
    "signature": {
        "dateTime": "August 31, 2022 3:24 PM",
        "message": "Certified by Verifik.co"
    }
}
```

#### 409

```json
{
    "code": "MissingParameter",
    "message": "missing countryCode\n. missing phone\n. missing otp\n"
}
```

### Fonctionnalités

-   **Authentification par téléphone** : connexion avec un numéro de téléphone et une vérification OTP
-   **Génération de l'OTP** : mot de passe à usage unique sécurisé envoyé par WhatsApp/SMS
-   **Génération du jeton** : jeton d'accès valable 30 jours après une authentification réussie
-   **Réponse structurée** : format de données organisé pour une intégration facile
-   **Plusieurs langages de programmation** : prise en charge de JavaScript, Python, PHP et Swift
-   **Gestion des erreurs** : réponses d'erreur complètes pour différents scénarios

**Remarque** : un jeton généré par ce moyen est valable 30 jours à compter de la réception de la réponse positive. Verifik n'est pas responsable de la gestion du jeton d'accès. Déterminez avec soin qui ou quoi l'utilise afin d'éviter d'éventuels problèmes de consommation.
