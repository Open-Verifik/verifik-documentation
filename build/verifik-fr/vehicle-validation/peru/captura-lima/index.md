# Pérou - Ordre de capture véhicule (SAT Lima)

> Consultez un ordre de capture véhicule du SAT de Lima par plaque via GET /v2/pe/vehiculo/captura-lima. Une plaque sans ordre renvoie quand même HTTP 200.
> Canonical docs: https://docs.verifik.co/verifik-fr/vehicle-validation/peru/captura-lima/

### Endpoint

```
GET https://api.verifik.co/v2/pe/vehiculo/captura-lima
```

Vérifiez auprès du SAT de Lima si une **`plaque`** a un ordre de capture dans la province de Lima. Une plaque sans ordre est une réponse réussie : `hasCaptureOrder` vaut `false` et `orders` est vide. Lorsqu'un ordre existe, `message` contient le texte officiel du SAT et chaque élément de `orders` inclut `concept`, `amount` en soles, `period` et `documentNumber`. `status` n'est renseigné que lorsque le SAT l'envoie. `columns` conserve les libellés d'origine lorsque le formulaire public les fournit.

### En-têtes

| Nom          | Valeur              |
| ------------- | ------------------ |
| Accept        | `application/json` |
| Authorization | `Bearer <token>`   |

### Paramètres

| Nom    | Type   | Requis | Description                                                                 | Exemple  |
| ------- | ------ | -------- | --------------------------------------------------------------------------- | -------- |
| `plate` | string | Oui      | Plaque du véhicule, 5 à 8 lettres ou chiffres, sans espaces. `F1E120` a un ordre. `V0R660` n'en a pas.  | `F1E120` |
| `force` | boolean | Non      | Facultatif. Envoyez `true` ou `1` pour ignorer le résultat enregistré et interroger à nouveau le SAT.  | `true` |

### Requête

#### JavaScript

```javascript
import axios from 'axios';

const options = {
  method: 'GET',
  url: 'https://api.verifik.co/v2/pe/vehiculo/captura-lima',
  params: { plate: 'F1E120' },
  headers: {
    Accept: 'application/json',
    Authorization: 'Bearer <votre_token>',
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
    "Accept": "application/json",
    "Authorization": "Bearer <votre_token>",
}
conn.request("GET", "/v2/pe/vehiculo/captura-lima?plate=F1E120", headers=headers)
res = conn.getresponse()
print(res.read().decode("utf-8"))
```

#### Swift

```swift
var request = URLRequest(
  url: URL(string: "https://api.verifik.co/v2/pe/vehiculo/captura-lima?plate=F1E120")!,
  timeoutInterval: Double.infinity
)
request.httpMethod = "GET"
request.setValue("application/json", forHTTPHeaderField: "Accept")
request.setValue("Bearer <votre_token>", forHTTPHeaderField: "Authorization")

let task = URLSession.shared.dataTask(with: request) { data, response, error in
  guard let data = data else { return }
  print(String(data: data, encoding: .utf8)!)
}
task.resume()
```

#### PHP

```php
<?php
require_once 'HTTP/Request2.php';
$request = new HTTP_Request2();
$request->setUrl('https://api.verifik.co/v2/pe/vehiculo/captura-lima?plate=F1E120');
$request->setMethod(HTTP_Request2::METHOD_GET);
$request->setHeader('Accept', 'application/json');
$request->setHeader('Authorization', 'Bearer <votre_token>');
$response = $request->send();
echo $response->getBody();
```

### Réponse

#### Sans ordre

```json
{
  "data": {
    "hasCaptureOrder": false,
    "message": "El vehículo de placa V0R660 no tiene orden de captura en la provincia de Lima.",
    "orders": [],
    "plate": "V0R660",
    "reportDate": "17/11/2026"
  },
  "signature": {
    "message": "Certified by Verifik.co"
  }
}
```

#### Avec ordre

```json
{
  "data": {
    "hasCaptureOrder": true,
    "message": "El vehículo de placa F1E120 TIENE ORDEN DE CAPTURA por los siguientes conceptos:",
    "orders": [
      {
        "concept": "Imp. Vehicular",
        "amount": "S/ 505.86",
        "status": "",
        "period": "2016",
        "documentNumber": "11614986590",
        "date": "",
        "plate": "F1E120"
      }
    ],
    "plate": "F1E120",
    "reportDate": "17/11/2026"
  },
  "signature": {
    "message": "Certified by Verifik.co"
  }
}
```

#### 404

```json
{
  "code": "NotFound",
  "message": "Placa no encontrada"
}
```

#### 409

```json
{
  "code": "Endpoint_out_of_service",
  "message": "Endpoint_out_of_service"
}
```

### Notes

- La recherche couvre uniquement la province de Lima.
- Envoyez `plate` sans espaces ni tirets (5 à 8 caractères alphanumériques).
- Une plaque sans ordre de capture renvoie quand même **HTTP 200**. Le **404** concerne seulement une plaque qui n'a pas 5 à 8 lettres ou chiffres.
- `amount` est formaté en soles (`S/ 505.86`). `status` reste vide lorsque le SAT n'envoie pas de statut.
- `F1E120` a un ordre de capture. `V0R660` n'en a pas.
- Si le SAT ne peut pas être consulté, l'API renvoie **409** avec `Endpoint_out_of_service`.
- En **mode sandbox**, `ABC10001` a un ordre de capture et `ABC10002` n'en a pas.
