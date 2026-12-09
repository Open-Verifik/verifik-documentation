# Ontario — Permis de conduire

> Vérification du permis de conduire en Ontario (Canada).
> Canonical docs: https://docs.verifik.co/verifik-fr/driver-validation/ontario-driver-license/

### Endpoint

```
https://api.verifik.co/v2/ca/ontario/driver-license
```

Le service Permis de conduire de l'Ontario vous permet d'obtenir rapidement les informations essentielles concernant un permis de conduire délivré dans la province de l'Ontario, au Canada. En fournissant le numéro de document, vous pouvez accéder à des informations telles que le statut du permis et le numéro de vérification associé.

Utilisez ce service pour valider et vérifier l'authenticité des permis de conduire de l'Ontario de manière efficace. Que vous deviez confirmer la validité d'un permis pour des besoins d'identification ou réglementaires, ce service fournit des informations exactes et à jour.

### En-têtes (Headers)

| Nom            | Valeur              |
| -------------- | ------------------- |
| Content-Type   | `application/json`  |
| Authorization  | `Bearer <token>`    |

### Paramètres

| Nom              | Type   | Requis  | Description                                                                                             | Exemple              |
| ---------------- | ------ | ------- | ------------------------------------------------------------------------------------------------------- | -------------------- |
| `documentNumber` | string | **Oui** | Permis de conduire à interroger ; les données doivent être saisies exactement telles qu'elles figurent sur le document. | `S123456789123456`   |

### Requête (Request)

#### JavaScript

```javascript
import axios from 'axios';

const options = {
  method: 'GET',
  url: 'https://api.verifik.co/v2/ca/ontario/driver-license',
  params: {documentNumber: 'S123456789123456'},
  headers: {
    Accept: 'application/json',
    Authorization: 'jwt <votre_token>'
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
import requests

url = "https://api.verifik.co/v2/ca/ontario/driver-license?documentNumber=S123456789123456"

payload = {}
headers = {}

response = requests.request("GET", url, headers=headers, data=payload)

print(response.text)
```

#### Swift

```swift
var request = URLRequest(url: URL(string: "https://api.verifik.co/v2/ca/ontario/driver-license?documentNumber=S123456789123456")!,timeoutInterval: Double.infinity)
request.httpMethod = "GET"

let task = URLSession.shared.dataTask(with: request) { data, response, error in
  guard let data = data else {
    print(String(describing: error))
    return
  }
  print(String(data: data, encoding: .utf8)!)
}

task.resume()
```

#### PHP

```php
<?php
require_once 'HTTP/Request2.php';
$request = new HTTP_Request2();
$request->setUrl('https://api.verifik.co/v2/ca/ontario/driver-license?documentNumber=S123456789123456');
$request->setMethod(HTTP_Request2::METHOD_GET);
$request->setConfig(array(
  'follow_redirects' => TRUE
));
try {
  $response = $request->send();
  if ($response->getStatus() == 200) {
    echo $response->getBody();
  }
  else {
    echo 'Unexpected HTTP status: ' . $response->getStatus() . ' ' .
    $response->getReasonPhrase();
  }
}
catch(HTTP_Request2_Exception $e) {
  echo 'Error: ' . $e->getMessage();
}
```

### Réponse (Response)

#### 200

```json
{
  "data": {
    "documentNumber": "S123456789123456",
    "licenceStatus": "Valid",
    "verificationNumber": "123V5"
  },
    "signature": {
        "dateTime": "March 12, 2024 3:47 PM",
        "message": "Certified by Verifik.co"
    },
    "id": "8X9FD"
}
```

#### 404

```json
{
    "code": "NotFound",
    "message": "Record not found."
}
```

#### 409

```json
{
    "code": "MissingParameter",
    "message": "missing documentNumber\n"
}
```

### Fonctionnalités

-   **Vérification du statut du permis** : obtenez rapidement les informations essentielles sur les permis de conduire de l'Ontario.
-   **Paramètre simple** : seul le numéro de document est requis pour la vérification.
-   **Numéro de vérification** : récupérez le numéro de vérification associé pour des contrôles complémentaires.
-   **Plusieurs langages de programmation** : exemples en JavaScript, Python, Swift et PHP.
-   **Conformité réglementaire** : idéal pour les besoins d'identification et de conformité.
