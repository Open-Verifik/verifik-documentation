# 🇪🇨 Équateur — Amendes véhicule

> Service de validation de véhicules équatoriens pour récupérer les amendes et informations d'immatriculation par plaque.
> Canonical docs: https://docs.verifik.co/verifik-fr/vehicle-validation/ecuador/

Le service d'amendes par plaque en Équateur permet de récupérer les informations sur les amendes associées à un véhicule. Vous accédez aux détails d'immatriculation (plaque, classe, modèle), au statut actuel, au type de service, à la date d'expiration d'immatriculation et aux amendes en cours liées à la plaque.

Ce service est utile pour rester informé des amendes et garantir la conformité au code de la route équatorien.

### Point d'accès

```
GET https://api.verifik.co/v2/ec/vehiculo/placa/multas
```

Recherchez un véhicule équatorien par **`plate`**. Renvoie les détails d'immatriculation et les **amendes en cours** pour la **conformité**, la **flotte** et les contrôles de **risque**.

### En-têtes

| Nom | Valeur |
| --- | --- |
| Content-Type | `application/json` |
| Authorization | `Bearer <token>` |

### Paramètres

| Nom | Type | Requis | Description | Exemple |
| --- | --- | --- | --- | --- |
| `plate` | string | **Oui** | Plaque à consulter, sans espaces ni points. | `ABC1234` |

### Requête

#### JavaScript

```javascript
import axios from 'axios';

const options = {
  method: 'GET',
  url: 'https://api.verifik.co/v2/ec/vehiculo/placa/multas',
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
conn.request("GET", "/v2/ec/vehiculo/placa/multas?plate=ABC1234", payload, headers)
res = conn.getresponse()
data = res.read()
print(data.decode("utf-8"))
```

#### PHP

```php
<?php
require_once 'HTTP/Request2.php';
$request = new HTTP_Request2();
$request->setUrl('https://api.verifik.co/v2/ec/vehiculo/placa/multas?plate=ABC1234');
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
var request = URLRequest(url: URL(string: "https://api.verifik.co/v2/ec/vehiculo/placa/multas?plate=ABC1234")!,timeoutInterval: Double.infinity)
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
    "camvCpn": "T00950479",
    "class": "AUTOMOVIL",
    "cylinderCapacity": "1600",
    "information": null,
    "lastCheckUpDate": "2023/08/31",
    "lastPaymentYear": "2023",
    "lastRegistrationDate": "2019/03/21",
    "manufactureCountry": "MEXICO",
    "model": "SENTRA 1.6 M/T",
    "plate": "ABC1234",
    "purchaseDate": "2010/06/09",
    "reasonMessage": null,
    "registrationCanton": "IBARRA",
    "registrationExpirationDate": "2024/03/19",
    "remission": null,
    "service": "PARTICULAR",
    "status": "ASIGNADO",
    "total": "76.72",
    "usageType": "NO APLICA",
    "year": "2010",
    "multas": [
      {
        "id": "1",
        "infraccion": "92507343",
        "entidad": "MNO-MANCOMUNIDAD DEL NORTE",
        "citacion": "N-ACT0349-00184",
        "placa": "ABC1234",
        "documento": "VEH - 1801442417",
        "fechaDeEmision": "2024-03-11 09:43:26.0",
        "fechaNotificacion": "2024-03-11 09:43:26.0",
        "fechaLimiteDePago": "21-03-2024 09:43:26",
        "puntos": "0",
        "pag": "N",
        "anu": "N",
        "imp": "N",
        "sancion": "46",
        "multa": "0",
        "remision": "0",
        "totalAPagar": "23",
        "articuloliteral": "Art. 391 - Lit. 05.  COND. ESTACIONE EN SITIOS PROHIBIDOS POR LA LEY Y REGLAM",
        "tamanoImagen": "0",
        "bloqueo": "N"
      }
    ]
  },
  "signature": {
    "dateTime": "March 12, 2024 7:50 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "OB2YV"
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

- **Informations sur les amendes** : récupérez les amendes associées aux plaques équatoriennes
- **Détails d'immatriculation** : plaque, classe et modèle
- **Statut du véhicule** : statut actuel, type de service et date d'expiration
- **Amendes en cours** : toutes les amendes liées à la plaque
- **Détails des infractions** : numéros, entités, citations, dates, montants et articles légaux
- **Spécifications du véhicule** : cylindrée, pays de fabrication, modèle et année
- **Historique de paiement** : dernière année de paiement et dates de contrôle
- **Surveillance de conformité** : restez informé et respectez le code de la route
- **Langages multiples** : JavaScript, Python, PHP et Swift
- **Données en temps réel** : informations à jour
- **Intégration registre équatorien** : accès direct à la base officielle des amendes
