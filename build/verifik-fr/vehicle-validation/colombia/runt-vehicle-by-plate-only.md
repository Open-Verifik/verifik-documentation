# RUNT - Fiches véhicule par plaque uniquement

> Interrogez un véhicule RUNT colombien avec la seule plaque, sans type ni numéro de document du titulaire.
> Canonical docs: https://docs.verifik.co/verifik-fr/vehicle-validation/colombia/runt-vehicle-by-plate-only/

### Endpoint

**GET** `https://api.verifik.co/v2/co/runt/vehicle-by-plate-only`

Envoyez plate en paramètre de requête. Le handler renvoie la forme complète du véhicule RUNT. Les sections d’identité, techniques et de statut sont incluses lorsqu’elles sont disponibles. Les champs de document du titulaire ne sont pas obligatoires et peuvent revenir à null.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `plate` | `string` | No | — | Plaque colombienne de 5 à 9 caractères alphanumériques. Example: `AA123BA`. |

### Example Query

```json
{
  "plate": "AA123BA"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "datosTecnicos": {
      "noEjes": "2",
      "pasajerosSentados": "5",
      "pesoBrutoVehicular": "1650"
    },
    "documentNumber": null,
    "documentType": null,
    "garantiasFavorDe": [],
    "garantiasMobiliarias": [],
    "informacionBlindaje": {},
    "informacionGeneral": {
      "cilidraje": "1600",
      "claseVehiculo": "AUTOMOVIL",
      "clasificacion": "AUTOMOVIL",
      "color": "BLANCO PERLA",
      "estadoDelVehiculo": "ACTIVO",
      "fechaMatricula": "15/03/2018",
      "linea": "COROLLA",
      "marca": "TOYOTA",
      "modelo": "2020",
      "noChasis": "9FB10000001",
      "noLicenciaTransito": "110000001",
      "noMotor": "MTR0000001",
      "noPlaca": "AA123BA",
      "noVin": "9FB10000001",
      "organismoTransito": "SECRETARIA DISTRITAL DE MOVILIDAD DE BOGOTA",
      "prendas": "NO",
      "puertas": "4",
      "repotenciado": "NO",
      "tarjetaRegistro": null,
      "tarjetaServicio": "NO",
      "tieneGravamenes": "NO",
      "tipoCarroceria": "SEDAN",
      "tipoCombustible": "GASOLINA",
      "tipoServicio": "Particular"
    },
    "limitacionPropiedad": [],
    "normalizacionSaneamiento": [],
    "plate": "AA123BA",
    "polizasResponsabilidadCivil": [],
    "soat": [
      {
        "entidadExpideSoat": "SEGUROS DEL ESTADO S.A.",
        "estado": "VIGENTE",
        "fechaExpedicion": "01/01/2024",
        "fechaVencimiento": "31/12/2024",
        "fechaVigencia": "02/01/2024",
        "noPoliza": "SOAT-000001",
        "tipoTarifa": "221"
      }
    ],
    "solicitudes": [
      {
        "entidad": "SECRETARIA DISTRITAL DE MOVILIDAD DE BOGOTA",
        "estado": "AUTORIZADA",
        "fechaSolicitud": "15/03/2018",
        "noSolicitud": "110000001",
        "tramitesRealizados": "Tramite matricula inicial"
      }
    ],
    "tarjetaOperacion": {},
    "tecnoMecanica": [
      {
        "vigente": "SI"
      }
    ],
    "vin": "9FB10000001"
  },
  "signature": {
    "dateTime": "September 16, 2026 8:00 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "ABCDE"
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

#### 409 (indisponible)

```json
{
  "code": "Endpoint_out_of_service",
  "message": "Endpoint_out_of_service"
}
```

#### 403 Forbidden

```json
{
  "code": "FORBIDDEN",
  "reason": "subscription_required",
  "message": "This premium endpoint requires an active Verifik subscription, starting with the Basic plan at USD 129/month, and access approval from Verifik. Subscribe at https://ai.verifik.co and request activation with a support ticket."
}
```

Interrogez les informations officielles RUNT d’un véhicule avec **uniquement** la plaque. Contrairement à [Véhicule par plaque (complet)](/verifik-fr/vehicle-validation/colombia/runt-vehicle-by-plate), cet endpoint **n’exige pas** le `documentType` ni le `documentNumber` du titulaire.

Utilisez-le lorsque vous avez besoin des blocs d’identité, techniques et de statut d’une plaque colombienne sans le document du propriétaire.

## Que renvoie l’API ?

- **`informacionGeneral`** — plaque, marque, ligne, modèle, classe, service, statut et champs d’immatriculation lorsqu’ils sont présents
- **`datosTecnicos`** — champs techniques lorsqu’ils sont présents
- Blocs temporels tels que **`soat[]`** et **`tecnoMecanica[]`** lorsqu’ils sont présents
- Autres blocs RUNT (`solicitudes`, `polizasResponsabilidadCivil` et similaires) lorsque la réponse les inclut
- **`documentType`** et **`documentNumber`** peuvent être `null`
- Réponse **signée** par Verifik

## Référence API

### Remarques

- Le code AppFeature est **`colombia_api_runt_vehicle_by_plate_only`**.
- Cette route est la sœur « plaque seule » de [GET `/v2/co/runt/vehicle-by-plate`](/verifik-fr/vehicle-validation/colombia/runt-vehicle-by-plate). Elle n’accepte pas le `documentType` ni le `documentNumber` du titulaire.
- `documentType` et `documentNumber` du payload peuvent être `null`.
- Les blocs d’identité, techniques et de statut sont renvoyés lorsqu’ils existent ; un tableau ou un objet vide signifie que la section n’avait aucune ligne.
- Dans le sandbox, **`AA123BA`** et **`ABC10001`–`ABC10010`** renvoient des 200 stables. **`ERR40401`** renvoie **404** `NotFound`.
- **409** est utilisé pour les erreurs de validation et lorsque le service est temporairement indisponible.

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/co/runt/vehicle-by-plate-only
```

- Paramètres de requête : `plate`
