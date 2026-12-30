# 🇨🇴 Colombie — CE (Cédula de Extranjería)

> Consultez la cédula d’étranger (CE) auprès de Migración Colombia.
> Canonical docs: https://docs.verifik.co/verifik-fr/identity/colombia-ce/

### Endpoint

**GET** `https://api.verifik.co/v2/co/foreigner-id/ce`

Envoyez documentNumber et expeditionDate (DD/MM/YYYY) en query. Même schéma en POST (JSON).

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | `string` | Yes | — | Numéro CE, chiffres uniquement. Généralement 6–7 chiffres en Colombie. Exemples : 712046, 1156043. Example: `987654321`. |
| `expeditionDate` | `string` | Yes | — | Date d'émission au format JJ/MM/AAAA (ex. 15/06/2020). Doit correspondre au document. |

### Example Query

```json
{
  "documentNumber": "987654321",
  "expeditionDate": "15/06/2020"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "documentType": "CE",
    "documentNumber": "987654321",
    "status": "VIGENTE",
    "fullName": "MARIA EJEMPLO PEREZ"
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "April 20, 2026 10:00 AM"
  },
  "id": "CE01A"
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
  "message": "expeditionDate must be a valid date in DD/MM/YYYY format"
}
```

### Exigences documentaires

**Pour qui ?** **Ressortissants étrangers** légalement établis en Colombie titulaires d'une *Cédula de Extranjería* (**CE**). Ce n'est **pas** pour les citoyens colombiens (**`CC`** via `/v2/co/cedula`) ni pour le **PPT** ou le **PEP** immigration vénézuéliens.

| Champ | Consignes |
| --- | --- |
| **`documentNumber`** | Numéro CE, **chiffres uniquement** (sans espaces ni ponctuation). En Colombie, le CE fait généralement **6 ou 7 chiffres** (longueur variable). Exemples : `712046`, `1156043`. |
| **`expeditionDate`** | Date d'émission au format **`JJ/MM/AAAA`** (ex. `15/06/2020`). Obligatoire — un mauvais format renvoie souvent **409**. |

Comparaison complète : [Guide des documents d'identité](/verifik-fr/identity-validation/colombia/colombia-identity-documents-guide).

### Remarques

- Format de date **`DD/MM/YYYY`**.
- **`GET`** et **`POST`** partagent la même logique.

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/co/foreigner-id/ce
```

- Paramètres de requête : `documentNumber`, `expeditionDate`
