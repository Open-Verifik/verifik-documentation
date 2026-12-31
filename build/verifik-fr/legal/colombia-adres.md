# Colombie — ADRES (affiliation BDUA)

> Consultez le statut d'affiliation santé ADRES / BDUA en Colombie via GET /v2/co/adres.
> Canonical docs: https://docs.verifik.co/verifik-fr/legal/colombia-adres/

### Endpoint

**GET** `https://api.verifik.co/v2/co/adres`

Cet endpoint accepte uniquement GET (paramètres de requête).

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | L'une des valeurs CC, CE, PA, PE, PEP, PPT. |
| `documentNumber` | `string` | Yes | — | Numéro du document sans espaces ni ponctuation. Example: `123456789`. |

### Example Query

```json
{
  "documentType": "CC",
  "documentNumber": "123456789"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "affiliations": [
      {
        "affiliationType": "COTIZANTE",
        "effectiveDate": "01/02/2025",
        "endDate": "31/12/2999",
        "entity": "EPS EJEMPLO S.A.",
        "regime": "CONTRIBUTIVO",
        "status": "ACTIVO"
      }
    ],
    "arrayName": [
      "NOMBRE",
      "EJEMPLO"
    ],
    "department": "CUNDINAMARCA",
    "documentNumber": "123456789",
    "documentType": "CC",
    "firstName": "NOMBRE",
    "fullName": "NOMBRE EJEMPLO",
    "lastName": "EJEMPLO",
    "municipality": "BOGOTA D.C."
  },
  "signature": {
    "dateTime": "August 10, 2026 3:00 PM",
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
  "message": "documentType must be one of [CC, CE, PA, PE, PEP, PPT]"
}
```

Verifik consulte le statut d'affiliation **ADRES** (*Administradora de los Recursos del Sistema General de Seguridad Social en Salud*) / **BDUA** à partir de **`documentType`** et **`documentNumber`**.

Utilisez cet endpoint lorsque vous avez besoin de l'**affiliation EPS**, du **régime** et du **statut** issus d'ADRES/BDUA. Il est **différent** de [`GET /v2/co/afiliaciones`](/verifik-fr/legal/verify-colombian-affiliations), qui renvoie un ensemble RUAF/SISPRO plus large de données de sécurité sociale (EPS, ARL, pension, cajas, cesantías) et exige la **`date`** de délivrance du document.

## Ce que renvoie cette API

- Champs d'**identité**, lorsqu'ils sont présents (`firstName`, `lastName`, `fullName`, `arrayName`, type et numéro du document)
- **Localisation** (`department`, `municipality`) lorsqu'elle est renvoyée par la source
- **`affiliations`** — tableau de lignes d'affiliation avec `status`, `entity` (EPS), `regime`, `effectiveDate`, `endDate`, `affiliationType`
- Une réponse Verifik **signée**

## Remarques

- **`affiliations`** peut être vide ou contenir des lignes historiques inactives, selon la source.
- Traitez les réponses comme des **données personnelles / de santé sensibles** ; respectez les règles colombiennes en matière de vie privée.
- Pour le produit RUAF/SISPRO à plusieurs blocs (EPS + ARL + pension + …), utilisez plutôt [`GET /v2/co/afiliaciones`](/verifik-fr/legal/verify-colombian-affiliations).

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/co/adres
```

- Paramètres de requête : `documentType`, `documentNumber`
