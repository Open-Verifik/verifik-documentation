# 🇨🇱 Chili — Transport public

> Registre RNT transport public au Chili via GET /v2/cl/transport-vehicle.
> Canonical docs: https://docs.verifik.co/verifik-fr/vehicle-validation/chile/transport-vehicle/

### Endpoint

**GET** `https://api.verifik.co/v2/cl/transport-vehicle`

Registre RNT transport public au Chili via GET /v2/cl/transport-vehicle.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `plate` | `string` | Yes | — | Chilean license plate. Example: `BBCC12`. |

### Example Query

```json
{
  "plate": "BBCC12"
}
```

### Sample Responses

#### 200

```json
{
  "data": {},
  "signature": {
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

Le service de validation des véhicules de transport public au Chili permet de consulter le registre **RNT** et d'obtenir les détails de l'opérateur, du service et du véhicule pour les plaques de bus et de transport public.

## Recherche transport public

### Remarques

- Sandbox: plates `BBCC12`–`BBCC21`; `ERR404` → 404.

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/cl/transport-vehicle
```

- Paramètres de requête : `plate`
