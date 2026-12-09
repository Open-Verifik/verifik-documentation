# Bolivie - SOAT véhicule

> Consultez l'assurance obligatoire d'accidents de la circulation (SOAT) en Bolivie par plaque d'immatriculation. Retourne la validité de la couverture, la classification du véhicule, le département et le statut calculé.
> Canonical docs: https://docs.verifik.co/verifik-fr/transit/bolivie/vehicle-soat/

### Endpoint

**GET** `https://api.verifik.co/v2/bo/vehicle-soat`

Consultez l'assurance obligatoire d'accidents de la circulation (SOAT) en Bolivie par plaque d'immatriculation. Retourne la validité de la couverture, la classification du véhicule, le département et le statut calculé.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer \<token\>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `plate` | `String` | Yes | — | Plaque d'immatriculation sans espaces (5–8 caractères). Example: `1852PHD`. |
| `force` | `String` | No | — | Définir sur true pour ignorer le cache et interroger la source. |

### Example Query

```json
{
  "plate": "1852PHD"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "plate": "1852PHD",
    "managementYear": "2026",
    "validFrom": "01/01/2026",
    "validTo": "31/12/2026",
    "vehicleType": "VAGONETA",
    "useType": "PARTICULAR",
    "department": "LA PAZ",
    "status": "VIGENTE"
  },
  "signature": {
    "dateTime": "July 2, 2026 3:00 PM",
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

Verifik interroge le registre officiel **SOAT** (*Seguro Obligatorio de Accidentes de Tránsito*) en Bolivie par **plaque d'immatriculation**. Utilisez ce point de terminaison pour la **conformité de flotte**, la **vérification d'assurance** et les **contrôles de transit**.

Retourne les détails de couverture SOAT lorsque la source les fournit :

- **`plate`** — plaque d'immatriculation (**5–8** caractères), normalisée en majuscules
- **`managementYear`** — année de gestion ou de couverture SOAT
- **`validFrom`** / **`validTo`** — dates de validité de la couverture (JJ/MM/AAAA)
- **`vehicleType`** — catégorie du véhicule (p. ex. AUTOMOVIL, VAGONETA, MOTOCICLETA)
- **`useType`** — classification d'usage (PARTICULAR, COMERCIAL)
- **`department`** — département associé à la police
- **`status`** — statut calculé : VIGENTE, VENCIDO ou PENDIENTE
- Réponse **signée** par Verifik

### Notes

- **`plate`** est obligatoire ; le middleware la normalise en majuscules.
- **`status`** est calculé à partir de **`validFrom`** et **`validTo`** par rapport à la date actuelle.
- Utilisez **`force=true`** pour ignorer les enregistrements en cache MongoDB.
- Traitez les réponses comme des **données véhicule sensibles** ; respectez les lois applicables en matière de confidentialité.

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/bo/vehicle-soat
```

- Query params: `plate`, `force`
