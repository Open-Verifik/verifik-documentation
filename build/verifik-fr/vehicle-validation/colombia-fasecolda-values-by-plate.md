# Valeurs de véhicules par plaque - Fasecolda

> Obtenez valeurs commerciales, fiche technique et prix par année via la plaque (Colombie, Fasecolda).
> Canonical docs: https://docs.verifik.co/verifik-fr/vehicle-validation/colombia-fasecolda-values-by-plate/

L'API Fasecolda de valeurs de véhicules par plaque de Verifik permet de récupérer les valorisations commerciales officielles et les spécifications techniques des véhicules immatriculés en Colombie à partir de leur seule plaque d'immatriculation. Afin de maximiser le taux de réussite pour les voitures particulières, SUV, pick-up, poids lourds et motos, ce point de terminaison combine **deux sources officielles complémentaires de données véhicules** :

1. **Résolution primaire (index direct plaque-code)** : lorsque la plaque d'immatriculation est directement associée à un code Fasecolda dans l'index principal, Verifik renvoie immédiatement l'entrée exacte du catalogue.
2. **Résolution secondaire (croisement des spécifications techniques entre sources)** : lorsqu'un véhicule (notamment la majorité des motos ou les véhicules récemment immatriculés) ne possède pas de code directement indexé par plaque, Verifik récupère automatiquement ses spécifications techniques vérifiées (`brand`, `line`, `cylinderCapacity`, `year` et `vehicleClass`) auprès d'un registre officiel secondaire et les croise avec le catalogue de valorisation Fasecolda (`matchSource: "runt_fallback"`).

Lorsqu'une réponse est résolue par croisement entre sources, le payload inclut les métadonnées complètes de traçabilité et de score (`matchSource`, `matchConfidence`, `matchNote`, `matchDetails` et `runtVehicle`) afin que vos équipes de souscription ou d'évaluation sachent exactement comment le code a été déterminé et quels facteurs ont réduit le score de confiance.

## Que valide cette API ?

- **Informations sur les véhicules et motos par plaque** : prend en charge les plaques colombiennes d'automobiles, SUV, pick-up, utilitaires et motos (`ABC123`, `ABC12D`, `ABC12`). La plaque est normalisée automatiquement (mise en majuscules et suppression des espaces, tirets et points).
- **Données techniques et de valorisation complètes** : renvoie le code Fasecolda (`code` / `homoloCode`), la marque (`marke`), les lignes (`line1`, `line2`, `line3`), la classe (`class`), la catégorie (`category`), la cylindrée (`cylinderCapacity`), le carburant (`fuel`), la transmission (`transmission`), le prix commercial de base (`bcpp`) et les valeurs historiques par année modèle (`valueModel`).
- **Transparence multi-sources et détail du score de confiance** : fournit un score de confiance pondéré (`0.60` à `1.00`) ainsi que l'explication détaillée de chaque pénalité (`matchDetails.penalties`) lors d'un croisement de spécifications.

### Endpoint

```
GET https://api.verifik.co/v2/co/fasecolda/values-by-plate
```

Le service de valorisation Fasecolda renvoie les attributs techniques et commerciaux officiels (`code`, `marke`, `line1`, `line2`, `line3`, `class`, `cylinderCapacity`, `bcpp`, `valueModel`) des véhicules immatriculés en Colombie, ainsi que `matchSource`, `matchConfidence`, `matchNote`, `matchDetails` et `runtVehicle` lorsque la résolution s'effectue par croisement entre sources. Passez la **plaque** en paramètre **`plate`** dans la **query**.

### Headers

| Name | Value |
| --- | --- |
| Accept | `application/json` |
| Authorization | `Bearer <token>` |

### Parameters

| Name | Type | Required | Description | Example |
| --- | --- | --- | --- | --- |
| `plate` | string | Yes | Plaque d'immatriculation colombienne (voiture ou moto). Les espaces, tirets et points sont supprimés automatiquement. | `ABC123` |

### Request

#### Node.js

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v2/co/fasecolda/values-by-plate", {
  params: { plate: "ABC123" },
  headers: {
    Accept: "application/json",
    Authorization: `Bearer ${process.env.VERIFIK_TOKEN}`,
  },
});
console.log(data);
```

#### Python

```python
import os, requests

url = "https://api.verifik.co/v2/co/fasecolda/values-by-plate"
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
params = {"plate": "ABC123"}
r = requests.get(url, headers=headers, params=params)
print(r.json())
```

### Response

#### 200 (Correspondance directe)

```json
{
  "data": {
    "absShow": "NO",
    "airbags": "0",
    "airconditioningShow": "SI",
    "axles": "2",
    "bcpp": "64200",
    "brakes": "DISCO/TAMBOR",
    "capacityLoad": "0",
    "capacityPassengers": "5",
    "category": "LIVIANO PASAJEROS",
    "class": "AUTOMOVIL",
    "code": "08001151",
    "country": "COL",
    "cylinderCapacity": "1598",
    "doors": "5",
    "electricChairs": "0",
    "electricGlasses": "0",
    "electricMirrors": "0",
    "explorersShow": "NO",
    "foodSystem": "NO APLICA",
    "fuel": "GASOLINA",
    "groupUpdate": "1",
    "homoloCode": "08001151",
    "importedShow": "NO",
    "line1": "SANDERO [FL]",
    "line2": "AUTHENTIQUE",
    "line3": "MT 1600CC 8V AA",
    "long": "4057",
    "marke": "RENAULT",
    "novelty": "A",
    "observation": "",
    "plate": "ABC123",
    "power": "90",
    "rearSuspension": "NO APLICA",
    "reverseCameraShow": "NO",
    "segmentCylinder": "L",
    "segmentSize": "B",
    "sensorsShow": "NO",
    "service": "PARTICULAR",
    "sunroofShow": "NO",
    "tachometer": "NO APLICA",
    "traction": "DELANTERA",
    "transmission": "4X2",
    "typeAddress": "HIDRÁULICA",
    "typeAirConditioning": "MANUAL",
    "typeBox": "MECANICA",
    "typeHeadlights": "HALOGENO",
    "typology": "HATCHBACK",
    "upholsteryLeatherShow": "NO",
    "valueModel": [
      {
        "modelo": "2016",
        "valor": 34500,
        "estado": "USADO",
        "modeloId": 47,
        "idEstado": 1
      },
      {
        "modelo": "2015",
        "valor": 32800,
        "estado": "USADO",
        "modeloId": 46,
        "idEstado": 1
      }
    ],
    "weight": "1108",
    "year": "2016"
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "October 20, 2026 2:20 PM"
  },
  "id": "mhlt7"
}
```

#### 200 (Croisement entre sources)

```json
{
  "data": {
    "absShow": "SI",
    "airbags": "2",
    "airconditioningShow": "SI",
    "axles": "2",
    "bcpp": "91500",
    "brakes": "DISCO/TAMBOR",
    "capacityLoad": "0",
    "capacityPassengers": "5",
    "category": "LIVIANOS PASAJEROS",
    "class": "AUTOMOVIL",
    "code": "06433106",
    "country": "MEXICO",
    "cylinderCapacity": "1598",
    "doors": "4",
    "electricChairs": "0",
    "electricGlasses": "4",
    "electricMirrors": "2",
    "explorersShow": "SI",
    "foodSystem": "INYECCION ELECTRONICA",
    "fuel": "GASOLINA",
    "groupUpdate": "L",
    "homoloCode": "06433106",
    "importedShow": "SI",
    "line1": "VERSA [FL]",
    "line2": "ADVANCE",
    "line3": "AT 1600CC 2AB ABS",
    "long": "4492",
    "marke": "NISSAN",
    "matchConfidence": "0.76",
    "matchDetails": {
      "ccPoints": "0.25/0.25",
      "ccScore": "1",
      "extraGuideTokens": [
        "ADVANCE",
        "AT",
        "1600",
        "2",
        "AB",
        "ABS"
      ],
      "formula": "0.55 * textScore + 0.25 * ccScore + 0.20 * yearScore",
      "guideReferenceTokens": [
        "VERSA",
        "ADVANCE",
        "AT",
        "1600",
        "2",
        "AB",
        "ABS"
      ],
      "matchedTokens": [
        "VERSA"
      ],
      "penalties": [
        "-0.24 on line/trim text: registered vehicle line \"VERSA\" matched (VERSA), while the valuation catalog reference includes additional trim/spec tokens (ADVANCE, AT, 1600, 2, AB, ABS) not specified in the base vehicle record."
      ],
      "runtLineTokens": [
        "VERSA"
      ],
      "textPoints": "0.31/0.55",
      "textScore": "0.57",
      "unmatchedRuntTokens": [],
      "yearPoints": "0.20/0.20",
      "yearScore": "1"
    },
    "matchNote": "Cross-source specification match: brand, line, cylinder capacity, model year, and vehicle class were verified from official vehicle records and matched to the closest Fasecolda valuation catalog reference. Score 0.76/1.00 (-0.24 on line/trim text: registered vehicle line \"VERSA\" matched (VERSA), while the valuation catalog reference includes additional trim/spec tokens (ADVANCE, AT, 1600, 2, AB, ABS) not specified in the base vehicle record.)",
    "matchSource": "runt_fallback",
    "novelty": "M",
    "observation": "Ninguna",
    "plate": "ABC123",
    "power": "106",
    "rearSuspension": "EJE RIGIDO",
    "reverseCameraShow": "SI",
    "runtVehicle": {
      "brand": "NISSAN",
      "cylinderCapacity": "1598",
      "line": "VERSA",
      "vehicleClass": "AUTOMOVIL",
      "year": "2016"
    },
    "segmentCylinder": "1500 A 2000 CC",
    "segmentSize": "MEDIANO",
    "sensorsShow": "SI",
    "service": "PARTICULAR",
    "sunroofShow": "NO",
    "tachometer": "SI",
    "traction": "DELANTERA",
    "transmission": "4X2",
    "typeAddress": "ELECTRICA",
    "typeAirConditioning": "MANUAL",
    "typeBox": "AUTOMATICA",
    "typeHeadlights": "HALOGENO",
    "typology": "SEDAN",
    "upholsteryLeatherShow": "NO",
    "valueModel": [
      {
        "id": "891204",
        "modelo": "2016",
        "valor": "43800"
      }
    ],
    "weight": "1077",
    "year": "2016"
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "October 20, 2026 2:20 PM"
  },
  "id": "k9p2x"
}
```

#### 404

```json
{
  "code": "NotFound",
  "message": "Record not found."
}
```

#### 422

```json
{
  "code": "UnprocessableEntity",
  "message": "invalid_plate_format"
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

- **Couverture à double source (voitures et motos)** : lorsque la plaque est directement indexée dans le registre primaire de valorisation, la réponse renvoie l'enregistrement exact Fasecolda (`matchSource` est omis). Lorsque la plaque n'est pas directement indexée (cas fréquent pour les motos et certains véhicules légers), Verifik vérifie les spécifications techniques auprès d'un registre officiel secondaire et les croise avec le catalogue Fasecolda (`matchSource: "runt_fallback"`).
- **Formule de confiance (`matchConfidence` et `matchDetails`)** : les correspondances issues du croisement entre sources sont notées de `0.00` à `1.00` selon la formule `0.55 * textScore + 0.25 * ccScore + 0.20 * yearScore` (seuil minimal `0.60`).
- **Facteurs réduisant `matchConfidence` (`matchDetails.penalties`)** :
  - **Jetons supplémentaires de finition/équipement dans le catalogue (`textPoints` sur `0.55`)** : les registres d'immatriculation ne mentionnent souvent que la ligne de base (ex. `"VERSA"`, `"TRACKER"` ou `"TRK 502X"`), tandis que le catalogue Fasecolda inclut la finition, la boîte et l'ABS (`"ADVANCE AT 1600CC 2AB ABS"`). Ces jetons figurent dans `extraGuideTokens`.
  - **Codes d'homologation vs nom commercial** : certains constructeurs enregistrent des codes d'homologation usine (`"FZN250 A"` pour `"FZ25 250"`), détaillés dans `unmatchedRuntTokens`.
  - **Arrondi nominal de cylindrée (`ccPoints` sur `0.25`)** : un écart inférieur à 5 % (`199cc` vs `200cc`) obtient `0.25/0.25` ; un écart nominal plus large (`373cc` vs `400cc`) déduit `-0.07`.
- **Unités de valorisation** : le tableau `valueModel` contient les valeurs historiques par année modèle et `bcpp` indique le prix commercial de base en pesos colombiens (COP).
