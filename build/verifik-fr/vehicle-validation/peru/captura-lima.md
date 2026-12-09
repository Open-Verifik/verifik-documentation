# Pérou - Ordre de capture véhicule (SAT Lima)

> Consultez un ordre de capture véhicule du SAT de Lima par plaque via GET /v2/pe/vehiculo/captura-lima. Une plaque sans ordre renvoie quand même HTTP 200.
> Canonical docs: https://docs.verifik.co/verifik-fr/vehicle-validation/peru/captura-lima/

### Endpoint

**GET** `https://api.verifik.co/v2/pe/vehiculo/captura-lima`

Vérifiez auprès du SAT de Lima si une plaque a un ordre de capture dans la province de Lima. Une plaque sans ordre est une réponse réussie : hasCaptureOrder vaut false et orders est vide. Lorsqu'un ordre existe, message contient le texte officiel du SAT et chaque élément de orders inclut concept, amount en soles, period et documentNumb…

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `plate` | `string` | Yes | — | Plaque du véhicule, 5 à 8 lettres ou chiffres, sans espaces. F1E120 a un ordre. V0R660 n'en a pas. |
| `force` | `boolean` | No | — | Facultatif. Envoyez true ou 1 pour ignorer le résultat enregistré et interroger à nouveau le SAT. |

### Example Query

```json
{
  "plate": "F1E120",
  "force": "true"
}
```

### Sample Responses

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

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/pe/vehiculo/captura-lima
```

- Query params: `plate`, `force`
