# 🇨🇱 Chili — Registre de blocage de permis de conduire

> Canonical docs: https://docs.verifik.co/verifik-fr/driver-validation/chile-driver-license-block/
"@context": "https://schema.org",
	"@type": "TechArticle",
	headline: "Vérification du blocage de permis de conduire au Chili | Registro Civil | API Verifik",
	description:
		"Vérifiez si un permis de conduire chilien fait l'objet d'un blocage national auprès du Registro Civil : nom du titulaire, statut de blocage, motif et date.",
	articleSection: "Documentation API",
	keywords: "Chili blocage permis conduire, Registro Civil, bloqueo licencia conducir, API Verifik, conformité flotte",
	about: {
		"@type": "Thing",
		name: "API de vérification du blocage de permis de conduire"}};

# 🇨🇱 Chili — Registre de blocage de permis de conduire

### Endpoint

**GET** `https://api.verifik.co/v2/cl/driver-license/block`

Interrogez le registre national des blocages de permis de conduire du Registro Civil chilien par RUN : vérifiez si un permis est bloqué, le nom du titulaire et les détails du blocage pour la conformité flotte et KYC.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | `string` | Yes | — | RUN chilien avec chiffre de contrôle (DV). Points et tirets facultatifs (18.347.440-5 ou 18347440-5). Le chiffre de contrôle doit être valide. |

### Example Query

```json
{
  "documentNumber": "18347440-5"
}
```

### Sample Responses

#### 200 (Aucun blocage)

```json
{
  "data": {
    "documentNumber": "18347440-5",
    "fullName": "MACÍAS IBARRA LEONARDO ANTONIO",
    "hasBlock": false,
    "blockStatusText": "NO SE REGISTRA BLOQUEO para los datos ingresados"
  },
  "signature": {
    "dateTime": "October 27, 2026 10:07 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "B752U"
}
```

#### 200 (Permis bloqué)

```json
{
  "data": {
    "documentNumber": "10000001-6",
    "fullName": "GONZÁLEZ PÉREZ JUAN CARLOS",
    "licenseNumber": "10000001",
    "hasBlock": true,
    "blockStatusText": "REGISTRA BLOQUEO",
    "block": {
      "date": "15/03/2024",
      "type": "JUDICIAL",
      "reason": "ORDEN JUDICIAL JUZGADO POLICIA LOCAL",
      "status": "REGISTRA BLOQUEO",
      "code": "1"
    }
  },
  "signature": {
    "dateTime": "October 27, 2026 10:07 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "A1B2C"
}
```

#### 404 (Non trouvé)

```json
{
  "code": "NotFound",
  "message": "Record not found."
}
```

#### 409 (Chiffre de contrôle invalide)

```json
{
  "code": "invalid_check_digit",
  "message": "documentNumber has a check digit (DV) that does not match the RUN/RUT. Send the number with the correct check digit, or without it."
}
```

#### 409 (Chiffre de contrôle manquant)

```json
{
  "code": "MissingParameter",
  "message": "documentNumber must be a Chilean RUN with a valid check digit, e.g. 12345678-5"
}
```

Interrogez le registre national des blocages de permis de conduire du **Servicio de Registro Civil e Identificación** par RUN.

Contrairement aux portails municipaux qui ne couvrent qu'une seule commune, ce point de terminaison offre une **couverture nationale** des blocages et suspensions de permis de conduire ordonnés par les tribunaux ou les autorités civiles au Chili.

## Fonctionnalités

- **Registre National** : Données officielles du Registro Civil e Identificación du Chili.
- **Statut de suspension immédiat** : Confirmation immédiate des restrictions de permis (`hasBlock: true/false`).
- **Vérification du titulaire** : Renvoie le nom légal complet enregistré avec la licence.
- **Métadonnées de blocage** : Date de l'ordonnance judiciaire, type et motif de la restriction.
- **Protection par chiffre de contrôle** : Validation automatique par modulo 11 protégeant les crédits contre les erreurs de frappe.

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/cl/driver-license/block
```

- Paramètres de requête : `documentNumber`
