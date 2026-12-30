# Chili — Vérification des professionnels de santé et médecins (SIS / RNPI)

> Vérifiez les médecins, chirurgiens, dentistes, infirmiers, sages-femmes, technologues médicaux et spécialistes chiliens par RUT ou nom complet auprès du registre national officiel des prestataires individuels de santé (RNPI / Superintendencia de Salud).
> Canonical docs: https://docs.verifik.co/verifik-fr/identity/chile-health-worker/

### Endpoint

**GET** `https://api.verifik.co/v2/cl/health-worker`

Vérifiez les médecins, chirurgiens, dentistes, infirmiers, sages-femmes, technologues médicaux et spécialistes chiliens par RUT ou nom complet auprès du registre national officiel des prestataires individuels de santé (RNPI). Également disponible via l'alias GET /v2/cl/medical-professional.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `rut` | `string` | Conditional | — | Numéro RUT chilien (par exemple 4738039-1 ou 12443604-4). Requis si fullName est omis. |
| `documentNumber` | `string` | Conditional | — | Alias de rut. Example: `4738039-1`. |
| `documentType` | `string` | No | — | Type de document : RUT (par défaut). |
| `fullName` | `string` | Conditional | — | Nom complet du professionnel de santé (3 caractères minimum). Requis si le RUT est omis. |

### Example Query

```json
{
  "documentNumber": "4738039-1",
  "documentType": "RUT"
}
```

### Sample Responses

#### 200 (Success)

```json
{
  "data": {
    "rut": "4738039-1",
    "documentType": "RUT",
    "documentNumber": "4738039-1",
    "fullName": "HERNANDEZ PARRA HECTOR",
    "profession": "MÉDICO CIRUJANO",
    "specialty": "CIRUGÍA GENERAL",
    "region": "BIOBÍO",
    "city": "CHILLÁN",
    "isHealthWorker": true,
    "isActive": true,
    "totalRegistrations": 1,
    "registrations": [
      {
        "rut": "4738039-1",
        "fullName": "HERNANDEZ PARRA HECTOR",
        "profession": "MÉDICO CIRUJANO",
        "specialty": "CIRUGÍA GENERAL",
        "category": "CONVENIO MÉDICOS",
        "entity": "RED NACIONAL DE PRESTADORES DE SALUD",
        "region": "BIOBÍO",
        "city": "CHILLÁN",
        "address": "CONSTITUCIÓN 664 OF. 214",
        "phone": "42-221469",
        "status": "ACTIVO",
        "source": "Datos.gob.cl / Registro Nacional de Prestadores de Salud"
      }
    ],
    "checkedSources": [
      "DATOS_GOB_CL_PRESTADORES_SALUD",
      "SUPERSALUD_RNPI_CHILE",
      "SERVICIOS_DE_SALUD_CHILE"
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
  "message": "Either rut (documentNumber) or fullName is required."
}
```

Valide et vérifie les médecins et prestataires individuels de santé de la République du Chili par **RUT (`documentNumber` ou `rut`)** ou **nom complet (`fullName`)**.

Le service consulte le **Registro Nacional de Prestadores Individuales de Salud (RNPI)** officiel, tenu par la **Superintendencia de Salud (SIS)**, et fournit une confirmation certifiée des diplômes de médecine, des spécialités reconnues, des établissements émetteurs et du statut d'inscription professionnelle.

- **Professions de santé certifiées :** valide les médecins, chirurgiens (*médico cirujano*), dentistes (*cirujano dentista*), infirmiers, sages-femmes, technologues médicaux et kinésithérapeutes.
- **Spécialités médicales accréditées :** confirme les spécialités et sous-spécialités médicales certifiées par la CONACEM ou des universités reconnues.
- **Conformité officielle :** indispensable aux cliniques, plateformes de télémédecine, assureurs santé (FONASA / ISAPRE) et pharmacies pour vérifier les qualifications des prestataires.

---

## Référence de l'API

### Remarques

- Utilisez `rut` / `documentNumber` ou `fullName`.
- Les numéros RUT peuvent être fournis avec ou sans points ni tiret (par exemple, `4.738.039-1` ou `4738039-1`).
- En mode sandbox, les RUT de test incluent `4738039-1` (Médico Cirujano - Cirugía General) et `12443604-4` (Médico Cirujano - Traumatología).

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/cl/health-worker
```

- Paramètres de requête : `rut`, `documentNumber`, `documentType`, `fullName`
