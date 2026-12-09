# Antécédents (CPF)

> Vérification d'antécédents de personnes physiques brésiliennes via CPF.
> Canonical docs: https://docs.verifik.co/verifik-fr/background-check/brazil/

## Référence de l'API

### Endpoint

```
https://api.verifik.co/v2/br/background-check
```

**Vérification d'antécédents pour les particuliers au Brésil** à partir du **CPF** et de la **date de naissance**. Une réponse réussie inclut des champs liés à l'identité et, lorsque le fournisseur de données le permet, un **rapport PDF encodé en base64**. Conçu pour la **vérification à l'embauche**, la **diligence raisonnable** et la **conformité réglementaire** ; vous restez responsable du traitement, de la conservation et de la sécurité du PDF et des métadonnées associées.

### En-têtes (Headers)

| Nom            | Valeur              |
| -------------- | ------------------- |
| Accept         | `application/json`  |
| Authorization  | `Bearer <token>`    |

### Paramètres

> **INFO**
Pour la liste complète des **types de documents** pris en charge ainsi que de leurs paramètres obligatoires spécifiques, consultez le guide [Types de documents](/background-check/document-types).

| Nom              | Type    | Requis  | Description                                                                  |
| ---------------- | ------- | ------- | ---------------------------------------------------------------------------- |
| `documentType`   | string  | **Oui** | Type de document. Valeur autorisée : CPF.                                    |
| `documentNumber` | string  | **Oui** | Numéro de document de la personne à interroger.                              |
| `dateOfBirth`    | string  | **Oui** | Date de naissance de la personne à interroger, format valide : jj/mm/aaaa.   |

### Requête (Request)

#### JavaScript

```javascript
import axios from 'axios';

const options = {
  method: 'GET',
  url: 'https://api.verifik.co/v2/br/background-check',
  params: {
    documentType: 'CPF',
    documentNumber: '012.345.678-01',
    dateOfBirth: '17/02/2002'
  },
  headers: {
    Accept: 'application/json',
    Authorization: 'Bearer <votre_token>'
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

conn = http.client.HTTPSConnection("api.verifik.co")

headers = {
    'Accept': "application/json",
    'Authorization': "Bearer <votre_token>"
}

conn.request("GET", "/v2/br/background-check?documentType=CPF&documentNumber=012.345.678-01&dateOfBirth=17/02/2002", headers=headers)

res = conn.getresponse()
data = res.read()

print(data.decode("utf-8"))
```

#### PHP

```php
<?php

$client = new \GuzzleHttp\Client();

$response = $client->request('GET', 'https://api.verifik.co/v2/br/background-check?documentType=CPF&documentNumber=012.345.678-01&dateOfBirth=17/02/2002', [
  'headers' => [
    'Accept' => 'application/json',
    'Authorization' => 'Bearer <votre_token>',
  ],
]);

echo $response->getBody();
```

#### Swift

```swift
import Foundation

let headers = [
  "Accept": "application/json",
  "Authorization": "Bearer <votre_token>"
]

let request = NSMutableURLRequest(url: NSURL(string: "https://api.verifik.co/v2/br/background-check?documentType=CPF&documentNumber=012.345.678-01&dateOfBirth=17/02/2002")! as URL,
                                        cachePolicy: .useProtocolCachePolicy,
                                    timeoutInterval: 10.0)
request.httpMethod = "GET"
request.allHTTPHeaderFields = headers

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

### Réponse (Response)

#### 200

```json
{
  "data": {
    "documentType": "CPF",
    "documentNumber": "012.345.678-01",
    "firstName": "João",
    "lastName": "Silva",
    "fullName": "João Silva",
    "dateOfBirth": "17/02/2002",
    "certificationNumber": "123456789",
    "canIssueReports": true,
    "associatedNames": ["João Silva Santos"],
    "pdfReport": "base64_encoded_pdf_content",
    "status": "clear"
  },
  "signature": {
    "dateTime": "April 11, 2023 12:25 PM",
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
  "message": "missing documentType\n. missing documentNumber\n. missing dateOfBirth\n"
}
```

#### 409 (Type invalide)

```json
{
  "code": "MissingParameter",
  "message": "documentType must be one of: [CPF]"
}
```

### Fonctionnalités

-   **Vérification du CPF** : confirmez l'authenticité des documents CPF brésiliens.
-   **Données d'antécédents complètes** : retourne le nom complet, les détails du document, le numéro de certification et un rapport PDF.
-   **Réponse structurée** : format de données organisé pour faciliter l'intégration.
-   **Plusieurs langages de programmation** : exemples en JavaScript, Python, PHP et Swift.
-   **Gestion d'erreurs** : réponses d'erreur détaillées pour chaque scénario.
