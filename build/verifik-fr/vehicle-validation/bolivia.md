# 🇧🇴 Bolivie — Informations véhicule

> Service de validation de véhicules boliviens pour récupérer les informations d'un véhicule par plaque d'immatriculation.
> Canonical docs: https://docs.verifik.co/verifik-fr/vehicle-validation/bolivia/

### Endpoint

**GET** `https://api.verifik.co/v2/bo/vehicle`

Recherchez un véhicule par plaque (plate). Renvoie les détails d'immatriculation et du véhicule pour la vérification et la conformité.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `plate` | `string` | Yes | — | Plaque d'immatriculation à consulter. Example: `ABC1234`. |

### Example Query

```json
{
  "plate": "ABC1234"
}
```

### Sample Responses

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

Le service d'informations véhicule en Bolivie permet de récupérer des détails précis sur un véhicule immatriculé dans le pays. En fournissant le numéro de plaque, le service renvoie des informations telles que le numéro de police, la marque, la classe (p. ex. moto de travail), le lieu d'immatriculation, le type de service (p. ex. particulier) et le modèle.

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

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/bo/vehicle
```

- Paramètres de requête : `plate`
