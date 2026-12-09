# Permis de conduire de Floride

> GET /v2/usa/florida/driver-license. Vérifiez le statut et les restrictions d'un permis de conduire de Floride.
> Canonical docs: https://docs.verifik.co/verifik-fr/driver-validation/florida-driver-license/

Vérifiez le **statut, les restrictions, les mentions et la désignation** d'un permis de conduire émis en Floride à partir du numéro de permis.

### Point d'entrée

```
GET https://api.verifik.co/v2/usa/florida/driver-license
```

### En-têtes

| Nom | Valeur |
| --- | --- |
| Content-Type | `application/json` |
| Authorization | `Bearer <token>` |

### Paramètres

| Nom | Type | Obligatoire | Description | Exemple |
| --- | --- | --- | --- | --- |
| `documentNumber` | string | Oui | Numéro de permis de conduire de Floride. | `B123-456-78-910-0` |

### Requête

```bash
curl "https://api.verifik.co/v2/usa/florida/driver-license?documentNumber=B123-456-78-910-0" \
  -H "Authorization: Bearer <token>"
```

### Réponse 200

```json
{
  "data": {
    "documentNumber": "B123-456-78-910-0",
    "status": "Valid",
    "restrictions": "None on Record",
    "endorsements": "None on Record",
    "designations": "None on Record"
  }
}
```
