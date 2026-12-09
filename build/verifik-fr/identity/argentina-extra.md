# Vérification d'identité en Argentine (étendue)

> Validez les titulaires de DNI argentins avec des champs supplémentaires : date de naissance, sexe et statut vital.
> Canonical docs: https://docs.verifik.co/verifik-fr/identity/argentina-extra/

L'API Verifik authentifie les citoyens argentins via des données gouvernementales officielles. Cet endpoint retourne des champs étendus au-delà de la cédula standard : **date de naissance**, **sexe**, tokens de nom structurés et **statut vital** (`isAlive`).

## Que valide cette API ?

Notre API se connecte directement aux registres officiels pour valider :

-   **Nom complet et numéro DNI** : prend en charge le *Documento Nacional de Identidad* (DNI), type `DNIAR`.
-   **Correspondance d'identité** : confirme que le numéro correspond à une personne enregistrée.
-   **Données étendues** : retourne **dateOfBirth**, **gender**, **firstName**, **lastName**, **fullName**, **arrayName** et **isAlive**.

En vérifiant ces éléments, vous réduisez considérablement les risques d'usurpation et de fraude.

## Référence de l'API

### Point d'accès

```
https://api.verifik.co/v2/ar/cedula/extra
```

### En-têtes

| Nom           | Valeur             |
| ------------- | ------------------ |
| Content-Type  | `application/json` |
| Authorization | `Bearer <token>`   |

### Paramètres

| Nom              | Type   | Requis | Description                                                                 |
| ---------------- | ------ | -------- | --------------------------------------------------------------------------- |
| `documentType`   | string | Oui    | Type de document. Valeur autorisée : `DNIAR`.                               |
| `documentNumber` | string | Oui    | Numéro DNI à consulter, sans espaces.                                       |

### Requête

#### JavaScript

```javascript
import axios from 'axios';

const options = {
  method: 'GET',
  url: 'https://api.verifik.co/v2/ar/cedula/extra',
  params: { documentType: 'DNIAR', documentNumber: '44768756' },
  headers: {
    Accept: 'application/json',
    Authorization: 'Bearer <token>',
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

headers = {
    'Accept': "application/json",
    'Authorization': "Bearer <token>"
}

conn.request(
    "GET",
    "/v2/ar/cedula/extra?documentType=DNIAR&documentNumber=44768756",
    headers=headers
)

res = conn.getresponse()
data = res.read()

print(data.decode("utf-8"))
```

#### PHP

```php
<?php

$client = new \GuzzleHttp\Client();

$response = $client->request('GET', 'https://api.verifik.co/v2/ar/cedula/extra', [
  'query' => [
    'documentType' => 'DNIAR',
    'documentNumber' => '44768756',
  ],
  'headers' => [
    'Accept' => 'application/json',
    'Authorization' => 'Bearer <token>',
  ],
]);

echo $response->getBody();
```

#### Swift

```swift
import Foundation

let headers = [
  "Accept": "application/json",
  "Authorization": "Bearer <token>"
]

let request = NSMutableURLRequest(
  url: NSURL(string: "https://api.verifik.co/v2/ar/cedula/extra?documentType=DNIAR&documentNumber=44768756")! as URL,
  cachePolicy: .useProtocolCachePolicy,
  timeoutInterval: 10.0
)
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

### Réponse

#### 200

```json
{
    "data": {
        "documentType": "DNIAR",
        "documentNumber": "44768756",
        "firstName": "MARIA LOURDES",
        "lastName": "ARCE",
        "fullName": "MARIA LOURDES ARCE",
        "arrayName": [
            "MARIA",
            "LOURDES",
            "ARCE"
        ],
        "gender": "F",
        "dateOfBirth": "2003-03-25",
        "isAlive": true
    },
    "signature": {
        "dateTime": "April 15, 2026 5:43 PM",
        "message": "Certified by Verifik.co"
    },
    "id": "B7T6Y"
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

#### 409 (Invalid Type)

```json
{
    "code": "MissingParameter",
    "message": "documentType must be one of: [DNIAR]"
}
```

#### 401

```json
{
  "message": "Authentication required",
  "code": "UNAUTHORIZED"
}
```

#### 500

```json
{
    "code": "InternalServerError",
    "message": "Server error."
}
```

### Notes

- `documentType` doit être `DNIAR`.
- `gender` est retourné en code une lettre (ex. `F` ou `M`) lorsque disponible.
- `isAlive` indique si le registre rapporte la personne comme vivante au moment de la requête.

---

## Cas d'usage courants

-   **Fintech et banques** : enrichissez l'onboarding avec date de naissance et statut vital.
-   **E-commerce et livraison** : validez livreurs ou comptes à forte valeur avec des signaux renforcés.
-   **RH et recrutement** : confirmez les détails des candidats contre les registres officiels.
-   **Assurance et santé** : soutenez les règles d'éligibilité et d'âge avec des dates vérifiées.

## Sources officielles et fiabilité

Connexion directe aux sources gouvernementales argentines pour des informations vérifiées et à jour.
Chaque requête respecte des normes strictes de sécurité et de réglementation.

## Principaux avantages

-   **Signal d'identité enrichi** : date de naissance, sexe et statut vital en plus du nom et du document.
-   **Conformité automatisée** : simplifiez KYC sans friction utilisateur.
-   **Résultats instantanés** : traitement en secondes pour onboarding numérique.
-   **Données fiables** : directement issues des registres officiels.
-   **Intégration facile** : via API REST ou SDK compatibles.

## Conformité et sécurité

Verifik utilise HTTPS/TLS 1.3 et des normes strictes de confidentialité.
Surveillance 24/7 et contrôles d'accès basés sur les rôles.

## À propos de Verifik

Verifik est une plateforme leader en vérification d'identité et conformité en Amérique latine.
Nos API automatisent KYC, KYB, AML et biométrie, connectant les entreprises aux sources officielles.
