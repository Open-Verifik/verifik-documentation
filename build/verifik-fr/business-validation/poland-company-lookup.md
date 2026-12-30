# Pologne — Consultation du registre des entreprises (KYB)

> La consultation du registre des entreprises de Pologne vérifie une personne morale auprès du registre officiel. Envoyez le numéro d'immatriculation ou l'identifiant fiscal (NIP / REGON / KRS) dans `documentNumber`. Elle sert à l'entrée en relation KYB, à la diligence fournisseurs et au criblage des contreparties.
> Canonical docs: https://docs.verifik.co/verifik-fr/business-validation/poland-company-lookup/

### Endpoint

**GET** `https://api.verifik.co/v2/pl/company`

Interrogez le registre officiel des entreprises de Pologne avec documentNumber et un documentType facultatif. Une réponse réussie contient la dénomination sociale, le statut d'immatriculation, la date de constitution, l'identifiant fiscal (NIP / REGON / KRS) et l'adresse du siège. Utilisez-la dans un parcours KYB ou une diligence fourn…

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <votretoken>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | `string` | Yes | — | Numéro officiel d'immatriculation ou identifiant fiscal (NIP / REGON / KRS). Example: `5252344078`. |
| `documentType` | `string` | No | — | Type de document sociétaire ou préfixe de registre. Exemples acceptés : NIP, REGON, KRS. Omettez-le pour n'envoyer que le numéro officiel. |

### Example Query

```json
{
  "documentType": "NIP",
  "documentNumber": "5252344078"
}
```

### Sample Responses

#### 200 (Fiche trouvée)

```json
{
  "data": {
    "documentType": "NIP",
    "documentNumber": "5252344078",
    "businessName": "Example Sp. z o.o.",
    "status": "ACTIVE",
    "incorporationDate": "2014-03-18",
    "taxIdentifier": "5252344078",
    "address": {
      "line1": "1 Example Street",
      "locality": "Warsaw",
      "postalCode": "00-001",
      "country": "Poland"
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

La **consultation du registre des entreprises de Pologne** vérifie une personne morale auprès du registre officiel. Envoyez le numéro d'immatriculation ou l'identifiant fiscal (NIP / REGON / KRS) dans `documentNumber`. Elle sert à l'entrée en relation KYB, à la diligence fournisseurs et au criblage des contreparties.

`documentNumber` est obligatoire. `documentType` est facultatif. Quand vous l'envoyez, indiquez la famille d'identifiant (par exemple `NIP`) afin de distinguer les pays qui publient plusieurs numéros.

## Ce que renvoie le registre

- Dénomination sociale
- Statut d'immatriculation
- Date de constitution
- Identifiant fiscal ou d'immatriculation
- Adresse du siège

## Cas d'usage

- Entrer en relation avec un fournisseur ou une contrepartie en Pologne avant le premier paiement.
- Confirmer la dénomination et le statut figurant sur un contrat ou une facture.
- Recueillir la date de constitution, l'identifiant fiscal et l'adresse pour un dossier KYB.

---

## Référence de l'API

### Remarques

- **Format de l'identifiant.** Le NIP comporte 10 chiffres, le REGON 9 ou 14 chiffres et le KRS 10 chiffres. Indiquez dans documentType la famille envoyée. Envoyez uniquement les chiffres, sans espaces ni tirets.
- Type de document sociétaire ou préfixe de registre. Exemples acceptés : `NIP`, `REGON`, `KRS`. Omettez-le pour n'envoyer que le numéro officiel.
- Le libellé d'état de l'exemple illustre le champ. Le registre réel renvoie son propre libellé, éventuellement dans la langue locale.
- Envoyez `documentNumber` et, lorsque vous devez nommer la famille d'identifiant, `documentType`. Ce sont les paramètres client de cette route.
- Le JSON d'exemple illustre les champs ci-dessus. Un appel réel renvoie la fiche du registre pour l'identifiant envoyé.

---

## Jeux d'essai sandbox

Avec le compte en mode sandbox, les mêmes paramètres exercent cette route. Le tableau décrit la réponse documentée pour chaque cas.

| Scénario | Paramètres | Résultat |
| :--- | :--- | :--- |
| **Identifiant connu** | `documentType: "NIP"`, `documentNumber: "5252344078"` | 200 avec le nom légal, le statut, l'identifiant et l'adresse ou les attributs d'identité lorsque la source détient le numéro. |
| **documentNumber absent** | Omettre `documentNumber` | 409 `MissingParameter` si `documentNumber` est omis. |
| **Numéro inconnu** | `documentNumber: "000000000"` | 404 `NotFound` lorsque le registre n'a pas de fiche pour ce numéro. |

401 lorsque le jeton bearer est absent ou refusé.

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/pl/company
```

- Paramètres de requête : `documentNumber`, `documentType`
