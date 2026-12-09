# Bolivie - Lieu de vote

> Consultez le registre électoral officiel bolivien (OEP Yo Participo) par CI et date de naissance. Retourne le bureau de vote, la table, l'éligibilité et les données de résidence.
> Canonical docs: https://docs.verifik.co/verifik-fr/identite/bolivie/votacion/

### Endpoint

**GET** `https://api.verifik.co/v2/bo/votacion`

Consultez le registre électoral officiel bolivien (OEP Yo Participo) par CI et date de naissance. Retourne le bureau de vote, la table, l'éligibilité et les données de résidence.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer \<token\>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `String` | Yes | — | Type de document. Valeur autorisée : CI. |
| `documentNumber` | `String` | Yes | — | Numéro de CI sans code d'expédition (5–13 caractères). Example: `4511200`. |
| `dateOfBirth` | `String` | Yes | — | Date de naissance au format JJ/MM/AAAA. Example: `27/03/1978`. |
| `force` | `String` | No | — | Définir sur true pour ignorer le cache et interroger la source. |

### Example Query

```json
{
  "documentType": "CI",
  "documentNumber": "4511200",
  "dateOfBirth": "27/03/1978"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "documentType": "CI",
    "documentNumber": "4511200",
    "fullName": "LIDIA IRIARTE TORREZ",
    "votingStatus": "USTED ESTA HABILITADO/A PARA VOTAR",
    "country": "BOLIVIA",
    "department": "Cochabamba",
    "locality": "Cercado, Cochabamba",
    "election": "Elecciones Generales 2026",
    "pollingPlace": "Unidad Educativa Santa Maria Micaela",
    "pollingTable": "18"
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
  "message": "missing dateOfBirth\n"
}
```

Verifik interroge **Yo Participo (OEP)** avec la **CI** et la **date de naissance**. Utilisez ce point de terminaison pour la **vérification électorale**, l'**intégration des électeurs** et la **conformité** lorsque les données OEP sont autorisées.

Retourne les détails du lieu de vote lorsque la source les fournit :

- **`documentType`** — valeur autorisée : **CI**
- **`documentNumber`** — numéro de carte d'identité bolivienne (**5–13** caractères)
- **`dateOfBirth`** — date de naissance au format **JJ/MM/AAAA** (doit correspondre aux registres OEP)
- **`fullName`** — nom complet du citoyen dans le registre électoral
- **`votingStatus`** — indique si le citoyen est habilité à voter
- **`department`**, **`locality`**, **`pollingPlace`**, **`pollingTable`** — champs de localisation électorale
- **`election`** — libellé d'élection ou note de mise à jour du registre
- **Champs optionnels** — `isJury`, `jurySortDate`, `politicalMembership`, `latitude`, `longitude` lorsque la source les inclut
- Réponse **signée** par Verifik

### Notes

- **`documentType`** doit être **`CI`** ; **`dateOfBirth`** est obligatoire et doit correspondre aux registres OEP.
- Les champs optionnels de jury, militance et coordonnées n'apparaissent que si la source les inclut.
- Utilisez **`force=true`** pour ignorer les enregistrements en cache MongoDB.
- Traitez les réponses comme des **données personnelles sensibles** ; respectez les lois applicables en matière de confidentialité.

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/bo/votacion
```

- Query params: `documentType`, `documentNumber`, `dateOfBirth`, `force`
