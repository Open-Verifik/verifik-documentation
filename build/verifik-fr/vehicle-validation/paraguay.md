# 🇵🇾 Paraguay — Informations véhicule

> Consultation par plaque d'immatriculation au Paraguay. Données véhicule, propriétaire et statut.
> Canonical docs: https://docs.verifik.co/verifik-fr/vehicle-validation/paraguay/

### Endpoint

**GET** `https://api.verifik.co/v2/py/vehicle`

Interrogez un véhicule au Paraguay via plate (plaque d’immatriculation). Retourne les détails du véhicule et du propriétaire pour la vérification et la conformité.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `plate` | `string` | Yes | — | Numéro de plaque à interroger. Example: `ABC123`. |

### Example Query

```json
{
  "plate": "ABC123"
}
```

### Sample Responses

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

Ce service fournit des informations détaillées sur un véhicule au Paraguay à partir de son numéro de plaque d'immatriculation. La réponse contient les détails du véhicule : marque, châssis, type, année, nombre d'essieux, nom du propriétaire, type de service, statut courant et plaque d'immatriculation.

Ces informations sont utiles à diverses fins : vérification du véhicule, contrôles de propriété et suivi de conformité.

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

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/py/vehicle
```

- Paramètres de requête : `plate`
