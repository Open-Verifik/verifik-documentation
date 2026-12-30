# Panama — Vérification des professionnels de santé et médecins (MINSA / Consejo Técnico de Salud)

> Vérifiez les médecins, spécialistes, dentistes, infirmiers, pharmaciens et technologues médicaux panaméens par Cédula ou nom complet dans les registres officiels du personnel et des professionnels de santé du ministère de la Santé (MINSA).
> Canonical docs: https://docs.verifik.co/verifik-fr/identity/panama-health-worker/

### Endpoint

**GET** `https://api.verifik.co/v2/pa/health-worker`

Vérifiez les médecins, spécialistes, dentistes, infirmiers, pharmaciens et technologues médicaux panaméens par Cédula ou nom complet dans les registres officiels du ministère de la Santé (MINSA). Également disponible via l'alias GET /v2/pa/medical-professional.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `cedula` | `string` | Conditional | — | Cédula panaméenne (par exemple 8-224-2444 ou 8-0224-02444). Requise si fullName est omis. |
| `documentNumber` | `string` | Conditional | — | Alias de cedula. Paramètre standard du numéro du document. Example: `8-224-2444`. |
| `documentType` | `string` | No | — | Type de document : CEDULA (par défaut) ou CCPA. |
| `fullName` | `string` | Conditional | — | Nom complet du professionnel de santé (3 caractères minimum). Requis si le numéro du document est omis. |

### Example Query

```json
{
  "documentNumber": "8-224-2444",
  "documentType": "CEDULA"
}
```

### Sample Responses

#### 200 (Success)

```json
{
  "data": {
    "cedula": "8-224-2444",
    "cedulaPadded": "8-0224-02444",
    "documentType": "CEDULA",
    "documentNumber": "8-224-2444",
    "fullName": "LOURDES N SUAREZ",
    "position": "MEDICO ESPECIALISTA I",
    "professionCategory": "MÉDICO ESPECIALISTA",
    "entity": "MINISTERIO DE SALUD DE PANAMÁ (MINSA)",
    "startDate": "14-01-1993",
    "contractStatus": "PERMANENTE",
    "isHealthWorker": true,
    "isActive": true,
    "totalRegistrations": 1,
    "registrations": [
      {
        "cedula": "8-224-2444",
        "cedulaPadded": "8-0224-02444",
        "fullName": "LOURDES N SUAREZ",
        "position": "MEDICO ESPECIALISTA I",
        "professionCategory": "MÉDICO ESPECIALISTA",
        "entity": "MINISTERIO DE SALUD DE PANAMÁ (MINSA)",
        "employeeNumber": "42080",
        "startDate": "14-01-1993",
        "contractStatus": "PERMANENTE",
        "status": "ACTIVO",
        "source": "Ministerio de Salud de Panamá (MINSA) - Registro Oficial de Personal de Salud"
      }
    ],
    "checkedSources": [
      "MINSA_PANAMA_REGISTRO_PERSONAL_SALUD",
      "CONSEJO_TECNICO_SALUD_PANAMA"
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
  "message": "Either cedula (documentNumber) or fullName is required."
}
```

Valide et récupère les informations d'inscription des médecins, spécialistes, dentistes, infirmiers, pharmaciens et technologues médicaux au Panama. Les recherches s'effectuent par **Cédula (`documentNumber` ou `cedula`)** ou par **nom complet (`fullName`)**.

La vérification consulte les registres officiels tenus par le ministère de la Santé (*Ministerio de Salud — MINSA*) et le Conseil technique de la santé (*Consejo Técnico de Salud*), et renvoie la situation professionnelle, la catégorie, le poste, l'établissement et la date de début.

- **Couverture nationale :** couvre les établissements publics de santé, le personnel médical et les professionnels agréés de toute la République du Panama.
- **Identification de plusieurs professions :** identifie les médecins généralistes, les médecins spécialistes, les odontologistes, les infirmiers diplômés et le personnel de pharmacie.
- **Cohérence de l'identité :** valide les formats officiels de la Cédula panaméenne (standard `X-XXX-XXXX` et complété par des zéros `X-XXXX-XXXXX`).

---

## Référence de l'API

### Remarques

- Utilisez `cedula` / `documentNumber` ou `fullName` pour chaque requête.
- Les numéros de cédula panaméens sont acceptés avec tirets (`8-224-2444`), complétés par des zéros (`8-0224-02444`) ou sous forme de chiffres seuls.
- En mode sandbox (`isSandbox`), utilisez les cédulas de test `8-224-2444` (Médico Especialista) ou `8-222-1461` (Odontólogo).

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/pa/health-worker
```

- Paramètres de requête : `cedula`, `documentNumber`, `documentType`, `fullName`
