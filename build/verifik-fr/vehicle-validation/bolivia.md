# 🇧🇴 Bolivie — Informations véhicule

> Service de validation de véhicules boliviens pour récupérer les informations d'un véhicule par plaque d'immatriculation.
> Canonical docs: https://docs.verifik.co/verifik-fr/vehicle-validation/bolivia/

Le service d'informations véhicule en Bolivie permet de récupérer des détails précis sur un véhicule immatriculé dans le pays. En fournissant le numéro de plaque, le service renvoie des informations telles que le numéro de police, la marque, la classe (p. ex. moto de travail), le lieu d'immatriculation, le type de service (p. ex. particulier) et le modèle.

### Point d'accès

```
GET https://api.verifik.co/v2/bo/vehicle
```

Recherchez un véhicule par plaque (**`plate`**). Renvoie les détails d'immatriculation et du véhicule pour la **vérification** et la **conformité**.

### En-têtes

| Nom | Valeur |
| --- | --- |
| Content-Type | `application/json` |
| Authorization | `Bearer <token>` |

### Paramètres

| Nom | Type | Requis | Description | Exemple |
| --- | --- | --- | --- | --- |
| `plate` | string | **Oui** | Plaque d'immatriculation à consulter. | `ABC1234` |

### Requête

#### JavaScript

```javascript
import axios from 'axios';

const options = {
  method: 'GET',
  url: 'https://api.verifik.co/v2/bo/vehicle',
  params: {
    plate: 'ABC1234'
  },
  headers: {
    'Accept': 'application/json',
    'Authorization': 'Bearer <tu_token>'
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
conn.request("GET", "/v2/bo/vehicle?plate=ABC1234", payload, headers)
res = conn.getresponse()
data = res.read()
print(data.decode("utf-8"))
```

#### PHP

```php
<?php
require_once 'HTTP/Request2.php';
$request = new HTTP_Request2();
$request->setUrl('https://api.verifik.co/v2/bo/vehicle?plate=ABC1234');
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
var request = URLRequest(url: URL(string: "https://api.verifik.co/v2/bo/vehicle?plate=ABC1234")!,timeoutInterval: Double.infinity)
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

### Réponse

#### 200

```json
{
  "data": {
    "Policy": "180680443",
    "brand": "BAJAJ",
    "clase": "MOTOCICLETA - TRABAJO",
    "declaratory": "GRAL. SAAVEDRA",
    "plate": "1234ZYL",
    "service": "PARTICULAR",
    "type": "BOXER 150"
  },
  "signature": {
    "dateTime": "July 26, 2024 4:55 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "ZX35K"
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

#### 500

```json
{
  "code": "InternalServerError",
  "message": "Server error."
}
```

## Fonctionnalités

- **Récupération d'informations véhicule** : obtenez des détails complets depuis le registre bolivien
- **Validation de plaque** : vérifiez les plaques immatriculées en Bolivie
- **Informations d'assurance** : récupérez les numéros de police d'assurance
- **Classification du véhicule** : classe détaillée (p. ex. moto de travail)
- **Lieu d'immatriculation** : accédez au lieu d'enregistrement
- **Type de service** : particulier, commercial ou autre
- **Marque et modèle** : fabricant et modèle du véhicule
- **Langages multiples** : JavaScript, Python, PHP et Swift
- **Données en temps réel** : informations actuelles et à jour
- **Gestion d'erreurs complète** : réponses d'erreur détaillées
