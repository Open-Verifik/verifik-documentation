# Finlande — Consultation du registre des entreprises (KYB)

> La consultation du registre des entreprises de Finlande vérifie une personne morale auprès du registre officiel. Envoyez le numéro d'immatriculation ou l'identifiant fiscal (Y-tunnus / FI_VAT) dans `documentNumber`. Elle sert à l'entrée en relation KYB, à la diligence fournisseurs et au criblage des contreparties.
> Canonical docs: https://docs.verifik.co/verifik-fr/business-validation/finland-company-lookup/

La **consultation du registre des entreprises de Finlande** vérifie une personne morale auprès du registre officiel. Envoyez le numéro d'immatriculation ou l'identifiant fiscal (Y-tunnus / FI_VAT) dans `documentNumber`. Elle sert à l'entrée en relation KYB, à la diligence fournisseurs et au criblage des contreparties.

`documentNumber` est obligatoire. `documentType` est facultatif. Quand vous l'envoyez, indiquez la famille d'identifiant (par exemple `YTUNNUS`) afin de distinguer les pays qui publient plusieurs numéros.

## Ce que renvoie le registre

- Dénomination sociale
- Statut d'immatriculation
- Date de constitution
- Identifiant fiscal ou d'immatriculation
- Adresse du siège

## Cas d'usage

- Entrer en relation avec un fournisseur ou une contrepartie en Finlande avant le premier paiement.
- Confirmer la dénomination et le statut figurant sur un contrat ou une facture.
- Recueillir la date de constitution, l'identifiant fiscal et l'adresse pour un dossier KYB.

---

## Référence de l'API

### Point d'accès

```http
GET https://api.verifik.co/v2/fi/company
```

Interrogez le registre officiel des entreprises de Finlande avec `documentNumber` et un `documentType` facultatif. Une réponse réussie contient la dénomination sociale, le statut d'immatriculation, la date de constitution, l'identifiant fiscal (Y-tunnus / FI_VAT) et l'adresse du siège. Utilisez-la dans un parcours KYB ou une diligence fournisseur. L'exemple montre ces champs. Les valeurs réelles, y compris le libellé de `status`, viennent du registre.

### En-têtes

| Nom | Valeur | Description |
| :--- | :--- | :--- |
| Content-Type | `application/json` | Format de la requête |
| Accept | `application/json` | Format de la réponse |
| Authorization | `Bearer <votre_token>` | Jeton JWT d'authentification du client |

### Paramètres

| Nom | Type | Requis | Exemple | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | string | **Oui** | `0112038-9` | Numéro officiel d'immatriculation ou identifiant fiscal (Y-tunnus / FI_VAT). |
| `documentType` | string | Non | `YTUNNUS` | Type de document sociétaire ou préfixe de registre. Exemples acceptés : `YTUNNUS`, `FI_VAT`. Omettez-le pour n'envoyer que le numéro officiel. |

---

### Requête

#### Node.js / JavaScript

```javascript
import axios from "axios";

const options = {
  method: "GET",
  url: "https://api.verifik.co/v2/fi/company",
  params: {
    documentType: "YTUNNUS",
    documentNumber: "0112038-9",
  },
  headers: {
    Accept: "application/json",
    Authorization: "Bearer <votre_token>",
  },
};

try {
  const { data } = await axios.request(options);
  console.log(data);
} catch (error) {
  console.error(error.response ? error.response.data : error.message);
}
```

#### Python

```python
import requests

url = "https://api.verifik.co/v2/fi/company"
headers = {
    "Accept": "application/json",
    "Authorization": "Bearer <votre_token>",
}
params = {
    "documentType": "YTUNNUS",
    "documentNumber": "0112038-9",
}

response = requests.get(url, headers=headers, params=params)
print(response.json())
```

#### cURL

```bash
curl -X GET "https://api.verifik.co/v2/fi/company?documentType=YTUNNUS&documentNumber=0112038-9" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer <votre_token>"
```

---

### Réponse

#### 200 (Fiche trouvée)

```json
{
  "data": {
    "documentType": "YTUNNUS",
    "documentNumber": "0112038-9",
    "businessName": "Example Oy",
    "status": "ACTIVE",
    "incorporationDate": "2014-03-18",
    "taxIdentifier": "0112038-9",
    "address": {
      "line1": "1 Example Street",
      "locality": "Helsinki",
      "postalCode": "00100",
      "country": "Finland"
    }
  },
  "signature": {
    "dateTime": "November 27, 2026 12:00 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 409 (Paramètre manquant)

```json
{
  "code": "MissingParameter",
  "message": "missing documentNumber"
}
```

#### 404 (Introuvable)

```json
{
  "code": "NotFound",
  "message": "Record not found."
}
```

#### 401 (Non autorisé)

```json
{
  "code": "UNAUTHORIZED",
  "message": "Authentication required"
}
```

#### 500 (Registre indisponible)

```json
{
  "code": "InternalServerError",
  "message": "The official registry is temporarily unavailable. Please retry shortly."
}
```

---

### Remarques

- **Format de l'identifiant.** Le Y-tunnus comporte 7 chiffres, un trait d'union et un chiffre de contrôle (par exemple 0112038-9). Le numéro de TVA finlandais est le préfixe FI suivi de 8 chiffres. Conservez le trait d'union pour un Y-tunnus.
- Type de document sociétaire ou préfixe de registre. Exemples acceptés : `YTUNNUS`, `FI_VAT`. Omettez-le pour n'envoyer que le numéro officiel.
- Le libellé d'état de l'exemple illustre le champ. Le registre réel renvoie son propre libellé, éventuellement dans la langue locale.
- Envoyez `documentNumber` et, lorsque vous devez nommer la famille d'identifiant, `documentType`. Ce sont les paramètres client de cette route.
- Le JSON d'exemple illustre les champs ci-dessus. Un appel réel renvoie la fiche du registre pour l'identifiant envoyé.

---

## Jeux d'essai sandbox

Avec le compte en mode sandbox, les mêmes paramètres exercent cette route. Le tableau décrit la réponse documentée pour chaque cas.

| Scénario | Paramètres | Résultat |
| :--- | :--- | :--- |
| **Identifiant connu** | `documentType: "YTUNNUS"`, `documentNumber: "0112038-9"` | 200 avec le nom légal, le statut, l'identifiant et l'adresse ou les attributs d'identité lorsque la source détient le numéro. |
| **documentNumber absent** | Omettre `documentNumber` | 409 `MissingParameter` si `documentNumber` est omis. |
| **Numéro inconnu** | `documentNumber: "000000000"` | 404 `NotFound` lorsque le registre n'a pas de fiche pour ce numéro. |

401 lorsque le jeton bearer est absent ou refusé.
