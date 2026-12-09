# 🇵🇾 Paraguay — Informations véhicule

> Consultation par plaque d'immatriculation au Paraguay. Données véhicule, propriétaire et statut.
> Canonical docs: https://docs.verifik.co/verifik-fr/vehicle-validation/paraguay/

Ce service fournit des informations détaillées sur un véhicule au Paraguay à partir de son numéro de plaque d'immatriculation. La réponse contient les détails du véhicule : marque, châssis, type, année, nombre d'essieux, nom du propriétaire, type de service, statut courant et plaque d'immatriculation.

Ces informations sont utiles à diverses fins : vérification du véhicule, contrôles de propriété et suivi de conformité.

### Endpoint

```
GET https://api.verifik.co/v2/py/vehicle
```

Interrogez un véhicule au Paraguay via **`plate`** (plaque d’immatriculation). Retourne les détails du véhicule et du propriétaire pour la **vérification** et la **conformité**.

### En-têtes (Headers)

| Nom            | Valeur              |
| -------------- | ------------------- |
| Content-Type   | `application/json`  |
| Authorization  | `Bearer <token>`    |

### Paramètres

| Nom     | Type   | Requis  | Description                                  | Exemple   |
| ------- | ------ | ------- | -------------------------------------------- | --------- |
| `plate` | string | **Oui** | Numéro de plaque à interroger.               | `ABC123`  |

### Requête (Request)

#### JavaScript

```javascript
import axios from 'axios';

const options = {
  method: 'GET',
  url: 'https://api.verifik.co/v2/py/vehicle',
  params: {
    plate: 'ABC123'
  },
  headers: {
    'Accept': 'application/json',
    'Authorization': 'Bearer <votre_token>'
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
payload = ''
headers = {}
conn.request("GET", "/v2/py/vehicle?plate=ABC123", payload, headers)
res = conn.getresponse()
data = res.read()
print(data.decode("utf-8"))
```

#### PHP

```php
<?php
require_once 'HTTP/Request2.php';
$request = new HTTP_Request2();
$request->setUrl('https://api.verifik.co/v2/py/vehicle?plate=ABC123');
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
?>
```

#### Swift

```swift
var request = URLRequest(url: URL(string: "https://api.verifik.co/v2/py/vehicle?plate=ABC123")!,timeoutInterval: Double.infinity)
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

### Réponse (Response)

#### 200

```json
{
  "data": {
    "axles": "3",
    "brand": "MERCEDES BENZ",
    "chassis": "9BM958207GB012345",
    "owner": "CI086-COOPERATIVA CHORTITZER LTDA.",
    "plate": "ABC123",
    "service": "CARGA NACIONAL",
    "situation": "VENCIDA",
    "type": "CAMION CISTERNA",
    "year": "2023"
  },
  "signature": {
    "dateTime": "June 24, 2024 7:34 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "Z4ALR"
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
  "message": "missing plate\n"
}
```

## Fonctionnalités

- **Récupération d'informations véhicule** : obtenez les détails complets depuis le registre automobile paraguayen.
- **Validation de plaque** : vérifiez les plaques d'immatriculation au Paraguay.
- **Caractéristiques du véhicule** : accédez à des spécifications détaillées :
  - Marque et fabricant.
  - Numéro de châssis pour l'identification du véhicule.
  - Type et classification du véhicule.
  - Année de fabrication et détails du modèle.
  - Nombre d'essieux pour la configuration du véhicule.
- **Informations propriétaire** : récupérez les coordonnées du propriétaire actuel.
- **Type de service** : obtenez le type de service du véhicule (par ex. CARGA NACIONAL).
- **Statut du véhicule** : accédez à la situation et au statut courants.
- **Vérification de conformité** : confirmez la conformité et le statut d'immatriculation.
- **Plusieurs langages de programmation** : exemples en JavaScript, Python, PHP et Swift.
- **Données en temps réel** : informations à jour sur le véhicule.
- **Gestion d'erreurs complète** : réponses d'erreur détaillées pour chaque scénario.
- **Intégration au registre paraguayen** : accès direct à la base officielle des véhicules au Paraguay.
- **Classification de type de véhicule** : prise en charge de divers types (camions, citernes, véhicules commerciaux).
- **Vérification de propriété** : confirmez la propriété pour des usages légaux et commerciaux.
