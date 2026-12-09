# 🇨🇱 Chili — SOAP véhicule (par plaque)

> Consultez le SOAP véhicule chilien par plaque uniquement. Retourne des objets soap et vehicle imbriqués avec statut, assureur, titulaire et dates de validité.
> Canonical docs: https://docs.verifik.co/verifik-fr/vehicle-validation/chile/vehicle-soap-plate/

Consultez le **SOAP** véhicule (*Seguro Obligatorio de Accidentes Personales*) au Chili avec **la plaque uniquement**. Le service interroge Boostr, enrichit via AACH lorsqu'un numéro de police est disponible, et renvoie les attributs du véhicule depuis Carvuk si le SOAP est absent.

Charge utile **imbriquée** lorsque la source répond :

- **`plate`** — Plaque chilienne (Patente), **4–6** caractères alphanumériques
- **`message`** — vide si SOAP trouvé ; `No_active_SOAP_certificate_found_for_this_plate` si le véhicule existe sans SOAP actif
- **`soap`** — si trouvé : **`status`**, **`policyNumber`**, **`insuranceCompany`**, **`validFrom`**, **`validTo`**, **`folioNumber`**, **`ownerName`**, **`ownerRut`**, **`premium`**
- **`vehicle`** — **`brand`**, **`model`**, **`year`**, **`type`**, **`engineNumber`**
- Réponse **signée** Verifik

Utile pour la **conformité assurance**, l'**onboarding de flottes** et les **sinistres** lorsque seule la plaque est connue.

### Endpoint

```
GET v2/cl/vehicle-soap-plate
```

Interrogez par **plaque** (`plate`) uniquement. Les champs typiques incluent **status**, **insuranceCompany**, **ownerName**, **validFrom**, **validTo** dans **`soap`**, et **brand**, **model**, **year** dans **`vehicle`**.

### En-têtes

| Name | Value |
| --- | --- |
| Accept | `application/json` |
| Authorization | `Bearer <token>` |

### Paramètres

| Name | Type | Required | Description | Example |
| --- | --- | --- | --- | --- |
| `plate` | string | **Yes** | Plaque chilienne (Patente), 4–6 caractères alphanumériques. | `HTRT86` |

### Requête

#### Node.js

```javascript
const { data } = await axios.get("https://api.verifik.co/v2/cl/vehicle-soap-plate", {
  params: { plate: "HTRT86" },
  headers: {
    Accept: "application/json",
    Authorization: `Bearer ${process.env.VERIFIK_TOKEN}`,
  },
});
console.log(data);
```

#### Python

```python
url = "https://api.verifik.co/v2/cl/vehicle-soap-plate"
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
params = {"plate": "HTRT86"}
r = requests.get(url, headers=headers, params=params)
print(r.json())
```

### Réponse

#### 200 SOAP trouvé

```json
{
  "data": {
    "plate": "HTRT86",
    "message": "",
    "soap": {
      "status": "CERTIFICADO VALIDO",
      "policyNumber": "94596506",
      "insuranceCompany": "MUTUAL DE SEGUROS DE CHILE",
      "validFrom": "01/04/2026",
      "validTo": "31/03/2027",
      "folioNumber": "FOL789",
      "ownerName": "JUAN PEREZ LOPEZ",
      "ownerRut": "12.345.678-9",
      "premium": "$50.000"
    },
    "vehicle": {
      "brand": "MITSUBISHI",
      "model": "L200 KATANA 2.4",
      "year": "2016",
      "type": "CAMIONETA",
      "engineNumber": "ENG123456"
    }
  },
  "signature": {
    "dateTime": "July 7, 2026 11:00 AM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 200 Sans SOAP actif

```json
{
  "data": {
    "plate": "CSXZ27",
    "message": "No_active_SOAP_certificate_found_for_this_plate",
    "soap": {},
    "vehicle": {
      "brand": "MAHINDRA",
      "model": "PIK UP",
      "year": "2011",
      "type": "",
      "engineNumber": ""
    }
  },
  "signature": {
    "dateTime": "July 7, 2026 11:00 AM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 404

```json
{
  "code": "NotFound",
  "message": "Vehicle_not_found_for_this_plate"
}
```

#### 409

```json
{
  "code": "MissingParameter",
  "message": "missing plate\n"
}
```

### Remarques

- **Pas de SOAP actif** renvoie **HTTP 200** avec **`soap` vide** et **`message: No_active_SOAP_certificate_found_for_this_plate`** — ce n'est pas un 404.
- **Plaques live :** `CLTK27`, `HTRT86`, `RRWX51`, `THHV64`, `CSXZ52`, `CSXZ57` renvoient un SOAP actif ; `CSXZ27` renvoie le véhicule sans SOAP actif.
- **Mode sandbox :** **`BBCC12`**–**`BBCC21`** et **`HTRT86`** renvoient des profils imbriqués stables ; **`ERR404`** renvoie **404**.
- Pour plaque + police, voir [SOAP véhicule (plaque + police)](/verifik-fr/vehicle-validation/chile/vehicle-soap).
- La **disponibilité** du registre dépend de l'environnement ; les pannes peuvent renvoyer **409** (timeout).
