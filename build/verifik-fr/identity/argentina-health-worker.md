# Argentine — Vérification des professionnels de santé et médecins (SISA / REFEPS)

> Validez les médecins, dentistes, psychologues, infirmiers et professionnels de santé argentins dans les juridictions nationales et provinciales via le registre fédéral des professionnels de santé (REFEPS / SISA / Ministerio de Salud).
> Canonical docs: https://docs.verifik.co/verifik-fr/identity/argentina-health-worker/

### Endpoint

**GET** `https://api.verifik.co/v2/ar/health-worker`

Validez les médecins, dentistes, psychologues, infirmiers et professionnels de santé argentins dans les juridictions nationales et provinciales via le registre fédéral des professionnels de santé (REFEPS / SISA). Également disponible via l'alias GET /v2/ar/cedula/medico-profesional.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | `string` | Conditional | — | DNI argentin (par exemple 20123456 ou 28456789). Requis si fullName est omis. |
| `documentType` | `string` | No | — | Type de document : DNI (par défaut). |
| `fullName` | `string` | Conditional | — | Nom complet du professionnel de santé. Requis si le DNI est omis. |
| `matricula` | `string` | No | — | Numéro d'autorisation d'exercice provincial ou national (filtre facultatif). |

### Example Query

```json
{
  "documentNumber": "20123456",
  "documentType": "DNI"
}
```

### Sample Responses

#### 200 (Success)

```json
{
  "data": {
    "documentType": "DNI",
    "documentNumber": "20123456",
    "fullName": "ANDREA GOMEZ",
    "profession": "MÉDICO",
    "specialty": "CARDIOLOGÍA",
    "jurisdiction": "BUENOS AIRES",
    "licenseNumber": "142857",
    "isHealthWorker": true,
    "isActive": true,
    "totalRegistrations": 1,
    "registrations": [
      {
        "documentNumber": "20123456",
        "fullName": "ANDREA GOMEZ",
        "profession": "MÉDICO",
        "specialty": "CARDIOLOGÍA",
        "licenseNumber": "142857",
        "licenseType": "PROVINCIAL",
        "jurisdiction": "BUENOS AIRES",
        "status": "HABILITADO",
        "source": "SISA - Registro Federal de Profesionales de la Salud (REFEPS)"
      }
    ],
    "checkedSources": [
      "SISA_REFEPS_ARGENTINA",
      "MINISTERIO_SALUD_ARGENTINA"
    ],
    "valid": true
  },
  "signature": {
    "dateTime": "November 4, 2026 8:00 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 404 (Not Found)

```json
{
  "code": "NotFound",
  "message": "Health worker record not found for the provided identifier."
}
```

#### 409 (Missing Parameter)

```json
{
  "code": "MissingParameter",
  "message": "Either documentNumber (DNI) or fullName is required."
}
```

Valide et vérifie les médecins et professionnels de santé de toute la République argentine par **DNI (`documentNumber`)** ou **nom complet (`fullName`)**, avec un numéro d'autorisation d'exercice facultatif (**`matricula`**).

Le service interroge le **Registro Federal de Profesionales de la Salud (REFEPS)** officiel, intégré au **Sistema de Información Sanitaria Argentino (SISA)** du **Ministerio de Salud de la Nación (MSAL)**, et confirme les numéros d'autorisation d'exercice, les diplômes, les spécialités, l'autorité sanitaire provinciale et le statut d'autorisation.

- **Portée nationale et provinciale :** réunit les registres des 23 provinces et de la Ville autonome de Buenos Aires (CABA).
- **Large éventail de disciplines de santé :** valide les médecins (*médicos*), dentistes (*odontólogos*), psychologues, infirmiers, pharmaciens et biochimistes.
- **Spécialités accréditées :** confirme les spécialités médicales et cliniques enregistrées auprès des ordres provinciaux et du ministère national.

---

## Référence de l'API

### Remarques

- Utilisez `documentNumber` (DNI) ou `fullName`.
- `matricula` peut accompagner `documentNumber` ou `fullName` pour affiner les inscriptions provinciales.
- En mode sandbox, les DNI de test incluent `20123456` (Médico - Cardiología) et `28456789` (Médico - Pediatría).

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/ar/health-worker
```

- Paramètres de requête : `documentNumber`, `documentType`, `fullName`, `matricula`
