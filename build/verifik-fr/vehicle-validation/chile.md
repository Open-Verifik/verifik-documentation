# 🇨🇱 Chili — Informations véhicule

> Véhicule chilien par plaque : données techniques, amendes, RUT propriétaire si disponible.
> Canonical docs: https://docs.verifik.co/verifik-fr/vehicle-validation/chile/

Le service de validation de véhicules chiliens fournit des capacités de vérification complètes pour les informations de véhicules. Ce service vous permet d'obtenir des informations détaillées sur les véhicules immatriculés au Chili.

Endpoints véhicule Chili associés :

- **Informations véhicule (`v2/cl/vehicle`)** : données générales du registre véhicule.
- **Contrôle technique véhicule (`v3/cl/vehicle`)** : statut et historique d’inspection. Voir [Chili - Contrôle technique véhicule](/verifik-fr/vehicle-validation/chile/vehicle-technical-review).
- **SOAP véhicule (`v2/cl/vehicle-soap`)** : certificat d’assurance obligatoire. Voir [Chili - SOAP véhicule](/verifik-fr/vehicle-validation/chile/vehicle-soap).

## Recherche d'informations véhicule

### Endpoint

```
https://api.verifik.co/v2/cl/vehicle
```

Interrogation par **numéro de plaque** (`plate`, sans espaces ni points). Les champs typiques incluent **marque**, **modèle**, **année**, **VIN/châssis**, **moteur**, **couleur**, **type de véhicule**, **récapitulatif des amendes** et **RUT du propriétaire** lorsque le registre les expose — utile pour l'**onboarding de flotte**, les **vérifications de garanties** et les flux de **sinistres**.

### En-têtes (Headers)

| Nom            | Valeur              |
| -------------- | ------------------- |
| Accept         | `application/json`  |
| Authorization  | `Bearer <token>`    |

### Paramètres

| Nom     | Type   | Requis  | Description                                    | Exemple   |
| ------- | ------ | ------- | ---------------------------------------------- | --------- |
| `plate` | string | **Oui** | Format actuel `BB-CC-12` (envoyez `BBCC12`, quatre lettres + deux chiffres, sans espaces ni points). | `BBCC12` |

### Requête (Request)

#### Node.js

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v2/cl/vehicle", {
  params: { plate: "BBCC12" },
  headers: { Accept: "application/json", Authorization: `Bearer ${process.env.VERIFIK_TOKEN}` },
});
console.log(data);
```

#### JavaScript

```javascript
import axios from 'axios';

const options = {
  method: 'GET',
  url: 'https://api.verifik.co/v2/cl/vehicle',
  params: {
    plate: 'BBCC12'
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
headers = {
    "Accept": "application/json",
    "Authorization": "Bearer <votre_token>",
}
conn.request("GET", "/v2/cl/vehicle?plate=BBCC12", payload, headers)
res = conn.getresponse()
data = res.read()
print(data.decode("utf-8"))
```

#### PHP

```php
<?php
require_once 'HTTP/Request2.php';
$request = new HTTP_Request2();
$request->setUrl('https://api.verifik.co/v2/cl/vehicle?plate=BBCC12');
$request->setMethod(HTTP_Request2::METHOD_GET);
$request->setHeader('Accept', 'application/json');
$request->setHeader('Authorization', 'Bearer <votre_token>');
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
var request = URLRequest(url: URL(string: "https://api.verifik.co/v2/cl/vehicle?plate=BBCC12")!,timeoutInterval: Double.infinity)
request.httpMethod = "GET"
request.setValue("application/json", forHTTPHeaderField: "Accept")
request.setValue("Bearer <votre_token>", forHTTPHeaderField: "Authorization")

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
    "chasisNumber": "ME1KG0447E2066723",
    "color": "NEGRO",
    "engineNumber": "1ES3032465",
    "fines": "NO POSEE MULTAS",
    "manufacturer": "NO DISPONIBLE",
    "mark": "YAMAHA",
    "model": "FZ 16",
    "orderTheft": "NO DISPONIBLE",
    "origin": "NO DISPONIBLE",
    "owner": "",
    "plate": "BBCC12",
    "publicTrans": "NO DISPONIBLE",
    "revision": "NO DISPONIBLE",
    "rut": "26043542-6",
    "type": "MOTO",
    "typeTransPub": "NO DISPONIBLE",
    "year": "2014"
  },
  "signature": {
    "dateTime": "April 21, 2023 8:32 PM",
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

### Recherche d'informations véhicule
- **Immatriculation du véhicule** : confirmez l'immatriculation au Chili.
- **Caractéristiques techniques** : numéro de châssis, numéro de moteur, fabricant, modèle.
- **Détails du véhicule** : accédez à l'année, la couleur et le type.
- **Informations propriétaire** : récupérez le RUT et les coordonnées du propriétaire.
- **Statut des amendes** : vérifiez les amendes en cours associées au véhicule.
- **Statut de vol** : vérifiez si le véhicule fait l'objet d'un avis de vol.
- **Transport public** : consultez la classification de transport public.

### Fonctionnalités générales
- **Plusieurs langages de programmation** : exemples en JavaScript, Python, PHP et Swift.
- **Données en temps réel** : informations à jour.
- **Gestion d'erreurs complète** : réponses d'erreur détaillées pour chaque scénario.
- **Réponses structurées** : JSON bien formaté avec signature de vérification.
- **Intégration au registre chilien** : accès direct à la base officielle des véhicules au Chili.
