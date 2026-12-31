# 🇪🇨 Équateur — Amendes véhicule

> Service de validation de véhicules équatoriens pour récupérer les amendes et informations d'immatriculation par plaque.
> Canonical docs: https://docs.verifik.co/verifik-fr/vehicle-validation/ecuador/

### Endpoint

**GET** `https://api.verifik.co/v2/ec/vehiculo/placa/multas`

Recherchez un véhicule équatorien par plate. Renvoie les détails d'immatriculation et les amendes en cours pour la conformité, la flotte et les contrôles de risque.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `plate` | `string` | Yes | — | Plaque à consulter, sans espaces ni points. Example: `ABC1234`. |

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

Le service d'amendes par plaque en Équateur permet de récupérer les informations sur les amendes associées à un véhicule. Vous accédez aux détails d'immatriculation (plaque, classe, modèle), au statut actuel, au type de service, à la date d'expiration d'immatriculation et aux amendes en cours liées à la plaque.

Ce service est utile pour rester informé des amendes et garantir la conformité au code de la route équatorien.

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

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/ec/vehiculo/placa/multas
```

- Paramètres de requête : `plate`
