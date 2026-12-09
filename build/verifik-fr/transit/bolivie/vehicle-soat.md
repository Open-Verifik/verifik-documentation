# Bolivie - SOAT véhicule

> Consultez l'assurance obligatoire d'accidents de la circulation (SOAT) en Bolivie par plaque d'immatriculation. Retourne la validité de la couverture, la classification du véhicule, le département et le statut calculé.
> Canonical docs: https://docs.verifik.co/verifik-fr/transit/bolivie/vehicle-soat/

Verifik interroge le registre officiel **SOAT** (*Seguro Obligatorio de Accidentes de Tránsito*) en Bolivie par **plaque d'immatriculation**. Utilisez ce point de terminaison pour la **conformité de flotte**, la **vérification d'assurance** et les **contrôles de transit**.

Retourne les détails de couverture SOAT lorsque la source les fournit :

- **`plate`** — plaque d'immatriculation (**5–8** caractères), normalisée en majuscules
- **`managementYear`** — année de gestion ou de couverture SOAT
- **`validFrom`** / **`validTo`** — dates de validité de la couverture (JJ/MM/AAAA)
- **`vehicleType`** — catégorie du véhicule (p. ex. AUTOMOVIL, VAGONETA, MOTOCICLETA)
- **`useType`** — classification d'usage (PARTICULAR, COMERCIAL)
- **`department`** — département associé à la police
- **`status`** — statut calculé : VIGENTE, VENCIDO ou PENDIENTE
- Réponse **signée** par Verifik

### Endpoint

```
GET v2/bo/vehicle-soat
```

### Headers

| Header | Valeur | Description |
| --- | --- | --- |
| Accept | application/json | Format de réponse |
| Authorization | Bearer \<token\> | Votre JWT Verifik |

### Paramètres

| Champ | Type | Requis | Description |
| --- | --- | --- | --- |
| plate | String | Oui | Plaque d'immatriculation sans espaces (**5–8** caractères). |
| force | String | Non | Définir sur `true` pour ignorer le cache et interroger la source. |

### Requête

#### JavaScript

```javascript
const { data } = await axios.get("https://api.verifik.co/v2/bo/vehicle-soat", {
  params: { plate: "1852PHD" },
  headers: {
    Accept: "application/json",
    Authorization: `Bearer ${process.env.VERIFIK_TOKEN}`,
  },
});
console.log(data);
```

#### Python

```python
url = "https://api.verifik.co/v2/bo/vehicle-soat"
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
params = {"plate": "1852PHD"}
r = requests.get(url, headers=headers, params=params)
print(r.json())
```

### Réponse

#### 200

```json
{
  "data": {
    "plate": "1852PHD",
    "managementYear": "2026",
    "validFrom": "01/01/2026",
    "validTo": "31/12/2026",
    "vehicleType": "VAGONETA",
    "useType": "PARTICULAR",
    "department": "LA PAZ",
    "status": "VIGENTE"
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
  "message": "missing plate\n"
}
```

### Notes

- **`plate`** est obligatoire ; le middleware la normalise en majuscules.
- **`status`** est calculé à partir de **`validFrom`** et **`validTo`** par rapport à la date actuelle.
- Utilisez **`force=true`** pour ignorer les enregistrements en cache MongoDB.
- Traitez les réponses comme des **données véhicule sensibles** ; respectez les lois applicables en matière de confidentialité.
