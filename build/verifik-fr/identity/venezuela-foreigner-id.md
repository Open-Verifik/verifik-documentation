# 🇻🇪 Venezuela — Cédula d'étranger

> Vérification CEVE (cédula d'identité d'étranger) au Venezuela via GET /v2/ve/foreigner-id pour KYC et conformité.
> Canonical docs: https://docs.verifik.co/verifik-fr/identity/venezuela-foreigner-id/

L'API de vérification d'identité de Verifik vous permet d'authentifier les personnes étrangères au Venezuela à partir des données officielles du gouvernement. Elle est conçue pour fluidifier vos processus KYC (Know Your Customer), prévenir la fraude et vous assurer de respecter sans effort toutes les exigences réglementaires.

Nous avons construit cette intégration pour les entreprises qui ont besoin d'un moyen rapide, sécurisé et automatisé de vérifier l'identité de clients, employés ou partenaires étrangers au Venezuela.

## Que valide cette API ?

Notre API se connecte directement aux registres officiels pour valider :

-   **Nom complet et numéro de document** : pièce d'identité d'étranger (**CEVE** — *Cédula de Identidad de Extranjero*).
-   **Correspondance d'identité** : les noms retournés correspondent au document enregistré.
-   **Type de document** : les réponses incluent `documentType: "CEVE"` pour cette route.

En vérifiant ces éléments, vous pouvez avoir la certitude que la personne étrangère avec qui vous traitez existe et possède un document valide, ce qui réduit considérablement les risques d'usurpation d'identité et de fraude.

## Référence de l'API

### Endpoint

```
https://api.verifik.co/v2/ve/foreigner-id
```

Utilisez cet endpoint pour les **étrangers** enregistrés avec une cédula **CEVE**. Transmettez le numéro de document via **`documentNumber`** ; l'API applique **CEVE** et retourne les champs d'identité structurés. Pour les **citoyens vénézuéliens** (cédula nationale **CCVE**), utilisez plutôt [`GET /v2/ve/cedula`](/identity/venezuela).

### En-têtes (Headers)

| Nom            | Valeur              |
| -------------- | ------------------- |
| Accept         | `application/json`  |
| Authorization  | `Bearer <token>`    |

### Paramètres

| Nom              | Type   | Requis  | Description                                                                                                            |
| ---------------- | ------ | ------- | ---------------------------------------------------------------------------------------------------------------------- |
| `documentNumber` | string | **Oui** | Numéro de cédula CEVE du résident étranger. Aucun paramètre `documentType` n'est requis — le service applique **CEVE** pour cet endpoint. |

### Requête (Request)

#### Node.js

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v2/ve/foreigner-id", {
  params: { documentNumber: "123456789" },
  headers: { Accept: "application/json", Authorization: `Bearer ${process.env.VERIFIK_TOKEN}` },
});
console.log(data);
```

#### Python

```python
import http.client

conn = http.client.HTTPSConnection("api.verifik.co")

headers = {
    'Accept': "application/json",
    'Authorization': "Bearer <votre_token>"
}

conn.request("GET", "/v2/ve/foreigner-id?documentNumber=123456789", headers=headers)

res = conn.getresponse()
data = res.read()

print(data.decode("utf-8"))
```

#### PHP

```php
<?php

$client = new \GuzzleHttp\Client();

$response = $client->request('GET', 'https://api.verifik.co/v2/ve/foreigner-id?documentNumber=123456789', [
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

let request = NSMutableURLRequest(url: NSURL(string: "https://api.verifik.co/v2/ve/foreigner-id?documentNumber=123456789")! as URL,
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
    "documentType": "CEVE",
    "documentNumber": "123456789",
    "fullName": "MATEO VENEZUELA VERIFIK",
    "lastName": "MATEO",
    "firstName": "VENEZUELA VERIFIK",
    "arrayName": [
      "MATEO",
      "VENEZUELA",
      "VERIFIK"
    ]
  },
  "signature": {
    "dateTime": "March 13, 2024 2:01 AM",
    "message": "Certified by Verifik.co"
  },
  "id": "7VWXP"
}
```

#### 401

```json
{
  "message": "Authentication required",
  "code": "UNAUTHORIZED"
}
```

#### 403

```json
{
  "message": "Access forbidden",
  "code": "FORBIDDEN"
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
  "message": "missing documentNumber"
}
```

### Notes

- `documentNumber` est requis. Les points et espaces sont retirés. N'envoyez pas `documentType`.
- La réponse inclut les champs de nom (`arrayName`, `firstName`, `lastName`, `fullName`).
- Sandbox : `10000001`–`10000010` sont stables. `90040401` renvoie 404. `90050001` renvoie 500.
- Si le service est temporairement indisponible, l'API renvoie `409` avec `code: "Endpoint_out_of_service"`.

---

## Cas d'usage courants

-   **Vérification de résidents étrangers** : validez l'identité de personnes étrangères au Venezuela à des fins d'embauche.
-   **Services financiers** : vérifiez l'identité d'étrangers pour les demandes de services bancaires et financiers.
-   **Conformité juridique** : assurez la conformité aux réglementations vénézuéliennes pour les résidents étrangers.
-   **Authentification de documents** : authentifiez les documents d'étrangers pour des usages officiels.
-   **Vérification d'identité** : fluidifiez les processus de vérification d'identité pour les étrangers.

## Fiabilité

Chaque requête est traitée dans le strict respect des normes de sécurité et de réglementation.

## Avantages clés

-   **Conformité automatisée** : simplifiez vos contrôles KYC pour prévenir la fraude sans ajouter de friction pour vos utilisateurs.
-   **Résultats instantanés** : traitez les vérifications en quelques secondes, idéal pour la vérification d'identité en temps réel.
-   **Données fiables** : appuyez-vous sur des données issues directement des registres officiels.
-   **Intégration facile** : connectez-vous aisément via notre API REST ou utilisez nos SDK compatibles.

## Conformité et sécurité

Nous accordons la priorité à la sécurité de vos données. Verifik utilise un chiffrement avancé (HTTPS / TLS 1.3) et des normes strictes de gestion de la confidentialité pour garantir la confidentialité.
Notre service est surveillé 24h/24 et 7j/7 et offre des contrôles d'accès basés sur les rôles pour sécuriser l'accès de votre équipe.

## À propos de Verifik

Verifik est une plateforme leader pour la vérification d'identité, la conformité et la prévention de la fraude en Amérique latine.
Nos API automatisent les processus KYC, KYB, AML et de validation biométrique, en connectant les entreprises à des sources de données officielles en Colombie, au Mexique, au Pérou, au Chili, en Uruguay, en Argentine, au Brésil, au Venezuela et au-delà.
