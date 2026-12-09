# Contrôle d'antécédents FBI

> Recherche dans les informations publiées par le FBI.
> Canonical docs: https://docs.verifik.co/verifik-fr/background-check/international/fbi-background-check/

## Référence de l'API

### Endpoint

```
https://api.verifik.co/v2/fbi
```

Recherchez les enregistrements publiés par le FBI à partir des paramètres `documentType` et `documentNumber`, ou via `fullName`. Lorsqu'une correspondance existe, la réponse peut inclure des champs d'identité ainsi qu'une URL publique du FBI pour la personne concernée.

**Note :** les dates (date de naissance ou date de délivrance) doivent être au format `jj/mm/aaaa`.

### En-têtes (Headers)

| Nom            | Valeur              |
| -------------- | ------------------- |
| Content-Type   | `application/json`  |
| Authorization  | `Bearer <token>`    |

### Paramètres

> **INFO**
Pour la liste complète des **types de documents** pris en charge ainsi que de leurs paramètres obligatoires spécifiques, consultez le guide [Types de documents](/background-check/document-types).

| Nom              | Type   | Requis | Description                                                                                          |
| ---------------- | ------ | ------ | ---------------------------------------------------------------------------------------------------- |
| `documentType`   | string | Non    | Type de document à interroger.                                                                       |
| `documentNumber` | string | Non    | Numéro de document à interroger, sans espaces ni points.                                             |
| `fullName`       | string | Non    | À la place de `documentType` et `documentNumber`, vous pouvez transmettre directement le nom complet. |

### Cas d'usage

- **Vérification d'identité :** validez les documents par rapport aux informations publiées par le FBI.
- **Conformité :** appuyez les contrôles pour les rôles ou transactions sensibles.
- **Prévention de la fraude :** confirmez les identités avant d'établir une relation.

### Requête (Request)

#### JavaScript

```javascript
import axios from "axios";

const options = {
  method: "GET",
  url: "https://api.verifik.co/v2/fbi",
  params: { documentType: "CC", documentNumber: "80251972" },
  headers: {
    Accept: "application/json",
    Authorization: "jwt <votre_token>",
  },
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

conn = http.client.HTTPSConnection("api.verifik.co")
payload = ''
headers = {}
conn.request("GET", "/v2/fbi?fullName=", payload, headers)
res = conn.getresponse()
data = res.read()
print(data.decode("utf-8"))
```

#### Swift

```swift
var request = URLRequest(url: URL(string: "https://api.verifik.co/v2/fbi?fullName=")!,timeoutInterval: Double.infinity)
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
$request->setUrl('https://api.verifik.co/v2/fbi?fullName=');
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
    "documentType": "CC",
    "documentNumber": "80251972",
    "fullName": "WILVER VILLEGAS PALOMINO",
    "firstName": "WILVER",
    "lastName": "VILLEGAS PALOMINO",
    "arrayName": ["WILVER", "VILLEGAS", "PALOMINO"],
    "foundInFBI": true,
    "urlFBI": "https://www.fbi.gov/wanted/cei/wilver-villegas-palomino-"
  },
  "signature": {
    "dateTime": "June 28, 2022 12:36 PM",
    "message": "Certified by Verifik.co"
  }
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
  "message": "missing documentType\n. missing documentNumber\n"
}
```

### Notes

- Renvoie `foundInFBI` et, le cas échéant, `urlFBI` lorsqu'une page publique du FBI s'applique.
