# 🇨🇴 Colombie — PEP (permis de séjour spécial)

> Consultez le PEP (Permiso Especial de Permanencia) auprès de Migración Colombia.
> Canonical docs: https://docs.verifik.co/verifik-fr/identity/colombia-pep-id/

### Endpoint

**GET** `https://api.verifik.co/v2/co/foreigner-id/pep`

Envoyez documentNumber et expeditionDate (DD/MM/YYYY) en query. Même schéma en POST (JSON).

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | `string` | Yes | — | Numéro PEP, chiffres uniquement. 15 chiffres (longueur fixe en Colombie). Exemple : 123456789012345. |
| `expeditionDate` | `string` | Yes | — | Date d'émission au format JJ/MM/AAAA (ex. 10/10/2024). Doit correspondre au document. |

### Example Query

```json
{
  "documentNumber": "123456789",
  "expeditionDate": "10/10/2024"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "documentType": "PEP",
    "documentNumber": "123456789012345",
    "status": "VIGENTE",
    "fullName": "MATEO VERIFIK"
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "August 22, 2023 8:02 PM"
  },
  "id": "tnlkb"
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

**Pour qui ?** **Ressortissants vénézuéliens** en Colombie titulaires d'un *Permiso Especial de Permanencia* (**PEP**) — **permis d'immigration**, pas le dépistage LCB « personne politiquement exposée » (voir [PEP colombien (LCB)](/verifik-fr/identity-validation/colombia/colombian-politically-exposed-persons)).

| Champ | Consignes |
| --- | --- |
| **`documentNumber`** | Numéro PEP, **chiffres uniquement**. En Colombie, ce numéro fait **toujours 15 chiffres**. Envoyez les 15 chiffres sans espaces ni ponctuation. Exemple : `123456789012345`. |
| **`expeditionDate`** | Date d'émission au format **`JJ/MM/AAAA`** (ex. `10/10/2024`). Obligatoire. |

Comparaison complète : [Guide des documents d'identité](/verifik-fr/identity-validation/colombia/colombia-identity-documents-guide).

### Remarques

- Format de date **`DD/MM/YYYY`**.
- **`GET`** et **`POST`** partagent la même logique.

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/co/foreigner-id/pep
```

- Paramètres de requête : `documentNumber`, `expeditionDate`
