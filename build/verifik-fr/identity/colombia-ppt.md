# 🇨🇴 Colombie — PPT (protection temporaire)

> Vérifiez le permis de protection temporaire (PPT) auprès de Migración Colombia.
> Canonical docs: https://docs.verifik.co/verifik-fr/identity/colombia-ppt/

### Endpoint

**GET** `https://api.verifik.co/v2/co/foreigner-id/ppt`

documentNumber et expeditionDate (DD/MM/YYYY). POST JSON équivalent.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | `string` | Yes | — | Numéro PPT, chiffres uniquement. Généralement jusqu'à 7 chiffres (certains systèmes paddent à 15). Exemple : 2081381. Example: `123456789`. |
| `expeditionDate` | `string` | Yes | — | Date d'émission au format JJ/MM/AAAA (ex. 07/03/2022). Doit correspondre au document. |

### Example Query

```json
{
  "documentNumber": "123456789",
  "expeditionDate": "07/03/2022"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "documentType": "PPT",
    "documentNumber": "2081381",
    "status": "VIGENTE",
    "fullName": "JUAN MIGUEL CAMERO MORALES"
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "May 13, 2025 11:52 PM"
  },
  "id": "JD24J"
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

**Pour qui ?** **Ressortissants vénézuéliens** en Colombie titulaires d'un *Permiso de Protección Temporal* (**PPT**) lorsque vous avez besoin du **statut migratoire** auprès de **Migración Colombia** (ex. VIGENTE, dates d'expiration).

| Champ | Consignes |
| --- | --- |
| **`documentNumber`** | Numéro PPT, **chiffres uniquement**. En Colombie, le permis fait généralement **jusqu'à 7 chiffres**. Certains systèmes (SENA, paie) l'affichent complété à **15 caractères** — envoyez la valeur numérique de vos dossiers. Exemple Migración : `2081381`. |
| **`expeditionDate`** | Date d'émission au format **`JJ/MM/AAAA`** (ex. `07/03/2022`). Obligatoire. |

**Également disponible :** recherche de type nom via [`/v2/co/cedula`](/verifik-fr/identity-validation/colombia/colombia-identity-documents-guide) avec `documentType=PPT` (validation 5–10 chiffres, sans date d'émission).

Comparaison complète : [Guide des documents d'identité](/verifik-fr/identity-validation/colombia/colombia-identity-documents-guide).

### Remarques

- Format de date **`DD/MM/YYYY`**.
- **`GET`** et **`POST`** identiques.
- Indisponibilité amont possible (**404** / **500**).

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/co/foreigner-id/ppt
```

- Paramètres de requête : `documentNumber`, `expeditionDate`
