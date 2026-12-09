# Permis de conduire du Kansas

> GET /v2/usa/kansas/driver-license. Vérifiez le statut d'un permis de conduire du Kansas.
> Canonical docs: https://docs.verifik.co/verifik-fr/driver-validation/kansas-driver-license/

Vérifiez le **statut, l'expiration, les restrictions, les mentions et la désignation** d'un permis de conduire du Kansas avec les données d'identité du titulaire.

### Point d'entrée

```
GET https://api.verifik.co/v2/usa/kansas/driver-license
```

### En-têtes

| Nom | Valeur |
| --- | --- |
| Content-Type | `application/json` |
| Authorization | `Bearer <token>` |

### Paramètres

| Nom | Type | Obligatoire | Description | Exemple |
| --- | --- | --- | --- | --- |
| `documentNumber` | string | Oui | Numéro de permis du Kansas. | `K12345678` |
| `dateOfBirth` | string | Oui | Date de naissance au format `DD/MM/YYYY`. | `29/01/1974` |
| `firstName` | string | Oui | Prénom du titulaire. | `MATEO` |
| `lastName` | string | Oui | Nom du titulaire. | `VERIFIK` |

### Requête

```bash
curl "https://api.verifik.co/v2/usa/kansas/driver-license?documentNumber=K12345678&dateOfBirth=29/01/1974&firstName=MATEO&lastName=VERIFIK" \
  -H "Authorization: Bearer <token>"
```

### Réponse 200

```json
{
  "data": {
    "documentNumber": "K12345678",
    "dlStatus": "Valid",
    "firstName": "MATEO",
    "lastName": "VERIFIK"
  }
}
```
