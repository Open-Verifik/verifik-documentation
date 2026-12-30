# Chili — Validation de document d'identité

> Validez RUN ou RUT avec le numéro de série du document physique ; statut de vigence pour KYC renforcé.
> Canonical docs: https://docs.verifik.co/verifik-fr/identity/chile-validate-documents/

### Endpoint

**GET** `https://api.verifik.co/v2/cl/validate/documents`

Transmettez le RUN ou le RUT, le numéro de document et le numéro de série imprimé pour obtenir un statut de vigence issu des sources de validation civiles ou fiscales — utile lorsque la pièce d'identité physique doit être confirmée, et pas seulement le numéro.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | RUN (flux carte civile) ou RUT (flux orienté fiscal). |
| `documentNumber` | `string` | Yes | — | Identifiant sans espaces, conformément aux consignes d'intégration. Example: `18562530-3`. |
| `serialNumber` | `string` | Yes | — | Numéro de série imprimé sur le document ; requis par les sources de validation sous-jacentes. Example: `A123456789`. |

### Example Query

```json
{
  "documentType": "RUN",
  "documentNumber": "18562530-3",
  "serialNumber": "A123456789"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "documentType": "RUN",
    "documentNumber": "18.562.530-3",
    "serialNumber": "A123456789",
    "status": "Vigente"
  },
  "signature": {
    "dateTime": "April 9, 2026 4:00 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "CLVAL1"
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
  "message": "documentType must be one of: [RUT, RUN]"
}
```

Cet endpoint vérifie la **validité (vigencia) du document** chilien pour un **RUN** ou un **RUT** en utilisant le **numéro de série imprimé** sur la pièce d'identité physique, en plus de l'identifiant. Utilisez-le lorsque vous devez confirmer qu'une **carte** est **valide** (et pas seulement que le numéro existe) — par exemple pour des étapes de **KYC à fort niveau d'assurance** ou de **conformité** allant au-delà d'une simple recherche par cedula.

Pour une vérification de nom uniquement contre le registre civil sans numéro de série, utilisez **[Vérification d'identité au Chili](/identity/chile)** (`v2/cl/cedula`).

## Référence de l'API

### Remarques

- La valeur exacte de `status` dépend du libellé renvoyé par le registre amont ; considérez-la comme un **indicateur de vigence**, et non comme un substitut à un avis juridique.
- Récupérez **`serialNumber`** sur le document physique ; sans cette valeur, la validation contre le flux **Registro Civil** ne peut pas aboutir.

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/cl/validate/documents
```

- Paramètres de requête : `documentType`, `documentNumber`, `serialNumber`
