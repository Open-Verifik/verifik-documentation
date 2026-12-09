# Valores de Vehículos por Placa - Fasecolda

> Obtén valores e información de vehículos Fasecolda por placa con la API de Verifik. Accede a datos completos de vehículos y motocicletas para Colombia.
> Canonical docs: https://docs.verifik.co/verifik-es/validacion-de-vehiculo/colombia/valores-de-vehiculos-por-placa-fasecolda/

La API de Valores de Vehículos por Placa Fasecolda de Verifik permite obtener valoraciones comerciales oficiales y especificaciones técnicas de vehículos registrados en Colombia utilizando únicamente la placa. Para maximizar la tasa de éxito en automóviles, camionetas, camperos, vehículos pesados y motocicletas, este endpoint conecta **dos fuentes oficiales complementarias de datos vehiculares**:

1. **Resolución Primaria (Índice Directo Placa-Código)**: Cuando la placa tiene un código de valoración Fasecolda directamente asociado en el índice principal, Verifik retorna de inmediato la referencia exacta del catálogo.
2. **Resolución Secundaria (Cruce de Especificaciones Técnicas entre Fuentes)**: Cuando un vehículo (especialmente motocicletas o vehículos recién matriculados) no tiene un código directo asociado por placa en el índice de valoración, Verifik consulta automáticamente las especificaciones técnicas verificadas del vehículo (`brand`, `line`, `cylinderCapacity`, `year` y `vehicleClass`) en un registro oficial secundario y las cruza contra el catálogo de la Guía de Valores de Fasecolda.

Siempre que una respuesta se resuelve mediante el cruce de especificaciones entre fuentes, el payload incluye metadatos completos de trazabilidad y puntaje (`matchSource`, `matchConfidence`, `matchNote`, `matchDetails` y `runtVehicle`) para que tu flujo de suscripción o avalúo conozca con total transparencia cómo se obtuvo el código y qué factores redujeron el puntaje de confianza.

## ¿Qué valida esta API?

- **Información de Vehículos y Motocicletas por Placa**: Soporta placas colombianas de automóviles, camionetas, camperos, vehículos pesados y motocicletas (`ABC123`, `ABC12D`, `ABC12`). La placa se normaliza automáticamente (conversión a mayúsculas y eliminación de espacios, guiones y puntos).
- **Datos Técnicos y de Valoración Completos**: Retorna código Fasecolda (`code` / `homoloCode`), marca (`marke`), líneas (`line1`, `line2`, `line3`), clase (`class`), categoría (`category`), cilindraje (`cylinderCapacity`), combustible (`fuel`), transmisión (`transmission`), precio comercial base (`bcpp`) y valores históricos por modelo (`valueModel`).
- **Transparencia Multi-Fuente y Desglose de Confianza**: Entrega un puntaje ponderado de confianza (`0.60` a `1.00`) junto con la explicación detallada de cada deducción (`matchDetails.penalties`) cuando se utiliza el cruce de especificaciones técnicas.

## Referencia de API

### Endpoint

```
GET https://api.verifik.co/v2/co/fasecolda/values-by-plate
```

El servicio de consulta de valor de vehículo Fasecolda ofrece información integral sobre vehículos registrados en Colombia (`code`, `marke`, `line1`, `line2`, `line3`, `class`, `cylinderCapacity`, `bcpp`, `valueModel`) e incluye `matchSource`, `matchConfidence`, `matchNote`, `matchDetails` y `runtVehicle` cuando se resuelve por cruce de especificaciones entre fuentes. Envía la **placa** como parámetro de **consulta** (`plate`).

### Encabezados

| Nombre | Valor |
| --- | --- |
| Accept | `application/json` |
| Authorization | `Bearer <token>` |

### Parámetros

| Nombre | Tipo | Requerido | Descripción | Ejemplo |
| --- | --- | --- | --- | --- |
| `plate` | string | Sí | Placa colombiana de vehículo o motocicleta. Los espacios, guiones y puntos se eliminan automáticamente. | `ABC123` |

### Solicitud

#### Node.js

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v2/co/fasecolda/values-by-plate", {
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

url = "https://api.verifik.co/v2/co/fasecolda/values-by-plate"
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
params = {"plate": "ABC123"}
r = requests.get(url, headers=headers, params=params)
print(r.json())
```

### Respuesta

#### 200 (Coincidencia Directa)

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

#### 200 (Cruce entre Fuentes)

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

### Notas

- **Cobertura de Doble Fuente (Automóviles y Motocicletas)**: Cuando la placa tiene un código directamente indexado en el registro primario de valoración, se retorna la referencia exacta de Fasecolda (`matchSource` no se incluye). Cuando la placa no está directamente indexada —lo cual ocurre con frecuencia en motocicletas y algunos vehículos livianos—, Verifik verifica las especificaciones técnicas en un registro vehicular oficial secundario y las cruza con el catálogo de Fasecolda (`matchSource: "runt_fallback"`).
- **Fórmula de Confianza (`matchConfidence` y `matchDetails`)**: Las coincidencias por cruce entre fuentes se califican de `0.00` a `1.00` mediante la fórmula `0.55 * textScore + 0.25 * ccScore + 0.20 * yearScore`. Solo se retornan coincidencias con `matchConfidence >= 0.60`; por debajo de ese umbral se responde `404`.
- **¿Qué reduce el puntaje `matchConfidence`? (`matchDetails.penalties`)**:
  - **Tokens adicionales de versión/equipamiento en el catálogo (`textPoints` sobre `0.55`)**: Los registros de matrícula suelen almacenar únicamente la línea base (por ejemplo, `"VERSA"`, `"TRACKER"` o `"TRK 502X"`), mientras que el catálogo de Fasecolda detalla la versión, caja y frenos (`"ADVANCE AT 1600CC 2AB ABS"` o `"MT 500CC ABS"`). Estos tokens adicionales se listan en `extraGuideTokens` y explican por qué una coincidencia exacta del vehículo suele obtener entre `0.71` y `0.95`.
  - **Códigos de homologación vs. nombre comercial**: Algunos fabricantes registran códigos de homologación (como `"FZN250 A"` para `"FZ25 250"` o `"GPD150 A NMAX"` para `"NMAX"`). Los tokens que difieren se detallan en `unmatchedRuntTokens`.
  - **Redondeo nominal de cilindraje (`ccPoints` sobre `0.25`)**: Una diferencia menor al 5% (como `199cc` vs `200cc` o `124cc` vs `125cc`) obtiene el puntaje completo (`0.25/0.25`); diferencias nominales mayores del catálogo (como `373cc` real frente a la clase nominal `400cc`) descuentan `-0.07` y se explican en `penalties`.
- **Unidades de Valoración**: El arreglo `valueModel` contiene los valores comerciales por año de modelo y `bcpp` representa el precio comercial base (expresado en miles de Pesos Colombianos, COP).

### Más información

Las secciones siguientes son documentación de producto general (no forman parte del contrato de la API).

---

## Casos de Uso Comunes

- **Valoración de Automóviles y Motocicletas**: Obtén valores comerciales confiables tanto para vehículos livianos/pesados como para motocicletas usando únicamente la placa.
- **Suscripción y Cotización de Seguros**: Automatiza la cotización de pólizas con total visibilidad sobre si el código provino del índice directo por placa o de un cruce verificado de especificaciones técnicas.
- **Avalúo de Flotas y Garantías**: Evalúa portafolios de vehículos usados y valida sus especificaciones técnicas (`cylinderCapacity`, `class`, `fuel`, `transmission`) en una sola consulta.
