# Ontario — Permis de conduire

> Vérification du permis de conduire en Ontario (Canada).
> Canonical docs: https://docs.verifik.co/verifik-fr/driver-validation/ontario-driver-license/

### Endpoint

**GET** `https://api.verifik.co/v2/ca/ontario/driver-license`

Le service Permis de conduire de l'Ontario vous permet d'obtenir rapidement les informations essentielles concernant un permis de conduire délivré dans la province de l'Ontario, au Canada. En fournissant le numéro de document, vous pouvez accéder à des informations telles que le statut du permis et le numéro de vérification associé.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | `string` | Yes | — | Permis de conduire à interroger ; les données doivent être saisies exactement telles qu'elles figurent sur le document. Example: `S123456789123456`. |

### Example Query

```json
{
  "documentNumber": "S123456789123456"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "documentNumber": "S123456789123456",
    "licenceStatus": "Valid",
    "verificationNumber": "123V5"
  },
  "signature": {
    "dateTime": "March 12, 2024 3:47 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "8X9FD"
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
  "message": "missing documentNumber\n"
}
```

### Fonctionnalités

-   **Vérification du statut du permis** : obtenez rapidement les informations essentielles sur les permis de conduire de l'Ontario.
-   **Paramètre simple** : seul le numéro de document est requis pour la vérification.
-   **Numéro de vérification** : récupérez le numéro de vérification associé pour des contrôles complémentaires.
-   **Plusieurs langages de programmation** : exemples en JavaScript, Python, Swift et PHP.
-   **Conformité réglementaire** : idéal pour les besoins d'identification et de conformité.

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/ca/ontario/driver-license
```

- Paramètres de requête : `documentNumber`
