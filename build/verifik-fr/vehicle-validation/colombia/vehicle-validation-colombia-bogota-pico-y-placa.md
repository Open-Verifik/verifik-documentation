# Bogotá — Pico y Placa

> Consultation en temps réel du Pico y Placa (restriction par dernier chiffre) à Bogota, Colombie.

> Canonical docs: https://docs.verifik.co/verifik-fr/vehicle-validation/colombia/vehicle-validation-colombia-bogota-pico-y-placa/
### Endpoint

```
GET https://api.verifik.co/v2/co/vehiculo/pico-y-placa
```

Informations **temps réel** sur le **Pico y Placa** pour les véhicules immatriculés à **Bogotá**. La restriction repose sur le **dernier chiffre** de la plaque. Des **exceptions** (handicap, etc.) peuvent figurer dans la réponse quand elles s’appliquent à la **`plate`**.

### En-têtes

| Nom | Valeur |
| --- | --- |
| Accept | `application/json` |
| Authorization | `Bearer <token>` |

### Paramètres

| Nom | Type | Obligatoire | Description |
| --- | --- | --- | --- |
| `plate` | string | Oui | Plaque sans espaces (format bogotanais). |

### Requête

#### Node.js

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v2/co/vehiculo/pico-y-placa", {
  params: { plate: "ABC123" },
  headers: {
    Accept: "application/json",
    Authorization: `Bearer ${process.env.VERIFIK_TOKEN}`
  },
});
console.log(data);
```

#### Python

```python
import os, requests

url = "https://api.verifik.co/v2/co/vehiculo/pico-y-placa"
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
params = {"plate": "ABC123"}
r = requests.get(url, headers=headers, params=params)
print(r.json())
```

### Réponse

#### 200

```json
{
  "data": {
    "placa": "ABC123",
    "causalExcepcion": "Discapacidad - Documento #: 12345678",
    "activoDesde": "16-06-2022 07:00:28 PM",
    "estado": "ACTIVO",
    "detalles": {
      "informaciónDeLaExcepcion": [
        "Tipo Excepción: Discapacidad",
        "Descripción: vehiculos de personas con discapacidad.Automotores que transporten o sean conducidos por personas con discapacidad permanente, cuya condición motora, sensorial o mental limite su movilidad, siempre y cuando cumplan las normas establecidas.",
        "Fecha Registro: 16-06-2022 05:25:29 PM"
      ],
      "observaciones": [
        "Información validada ante en RUNT. "
      ],
      "informaciónDeLaPersonaEnCondicionDeDiscapacidad": [
        "Nombres: MATEO VERIFIK",
        "No. Documento: 1112345678"
      ],
      "informaciónDelvehiculo": [
        "Placa: EHO820",
        "ACTIVO"
      ]
    }
  },
  "signature": {"message": "Certified by Verifik.co", "dateTime": "August 23, 2022 10:55 AM"}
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
  "message": "missing plate"
}
```

### Notes

- Uniquement véhicules immatriculés à **Bogotá**.
- La règle s’appuie sur le **dernier chiffre** de la plaque.
- **Dérogations** (handicap, urgence, etc.) peuvent apparaître comme exceptions.
- **`ACTIVO`** : exemple d’exception en cours de validité.
