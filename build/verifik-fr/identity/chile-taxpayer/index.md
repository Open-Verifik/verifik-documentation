# Chili — Consultation contribuable (RUT)

> Consultation contribuable par RUT : champs de nom orientés fiscal pour KYB et facturation.
> Canonical docs: https://docs.verifik.co/verifik-fr/identity/chile-taxpayer/

### Endpoint

**GET** `https://api.verifik.co/v2/cl/taxpayer`

Retourne les champs de nom et identifiants alignés avec l'usage registre fiscal — idéal pour le KYB, l'onboarding fournisseurs et la validation de factures lorsque le RUT doit correspondre aux données du contribuable enregistré.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | Doit valoir RUT. |
| `documentNumber` | `string` | Yes | — | Identifiant fiscal (chiffres ; le formatage est normalisé par le service). Example: `263007905`. |

### Example Query

```json
{
  "documentType": "RUT",
  "documentNumber": "263007905"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "arrayName": [
      "RICHARD",
      "DANIEL",
      "BARBERA",
      "MARICHAL"
    ],
    "documentNumber": "263007905",
    "documentType": "RUT",
    "firstName": "RICHARD DANIEL",
    "fullName": "RICHARD DANIEL BARBERA MARICHAL",
    "lastName": "BARBERA MARICHAL"
  },
  "signature": {
    "dateTime": "April 9, 2026 3:02 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "S40CG"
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
  "message": "documentNumber maximum length exceeded.\n"
}
```

Utilisez cet endpoint lorsque vous avez besoin de données d'identité **orientées contribuable** pour un **RUT** chilien (et non du flux registre civil par cedula). Il complète **[Vérification d'identité au Chili](/identity/chile)** (`v2/cl/cedula`), qui est ajusté pour la consultation **RUN/civil**.

## Référence de l'API

### Remarques

- Privilégiez **`v2/cl/cedula`** pour la correspondance d'identité **RUN** au registre civil ; utilisez **`v2/cl/taxpayer`** lorsque le dossier **contribuable RUT** fait foi.

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/cl/taxpayer
```

- Paramètres de requête : `documentType`, `documentNumber`
