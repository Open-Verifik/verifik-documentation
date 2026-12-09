# Casier judiciaire colombien (police nationale)

> Vérification des antécédents judiciaires auprès de la police colombienne via GET ou POST /v2/co/policia/consultar
> Canonical docs: https://docs.verifik.co/verifik-fr/background-check/colombia-police-record-check/

### Endpoint

**GET** `https://api.verifik.co/v2/co/policia/consultar`

Le service de casier judiciaire de la police colombienne vérifie si une personne a des affaires en cours auprès des autorités judiciaires colombiennes, conformément à l'article 248 de la Constitution. Envoyez documentType et documentNumber en GET (query) ou POST (corps JSON). Un objet data réussi contient documentType, documentNumber,…

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | Type de document. Valeurs valides : CC, CE, PPT, PA, DP. DP = Documento Diplomático. PPT est accepté ; le portail de la Policía le traite comme un passeport. |
| `documentNumber` | `string` | Yes | — | Numéro de document de la personne à interroger, sans espaces ni points. Example: `1032386359`. |

### Example Query

```json
{
  "documentType": "CC",
  "documentNumber": "1032386359"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "documentType": "CC",
    "documentNumber": "1032386359",
    "firstName": "LILIA MANUELA",
    "lastName": "LESPORT FERNANDEZ",
    "fullName": "LILIA MANUELA LESPORT FERNANDEZ",
    "arrayName": [
      "LILIA",
      "MANUELA",
      "LESPORT",
      "FERNANDEZ"
    ],
    "details": "NO TIENE ASUNTOS PENDIENTES CON LAS AUTORIDADES JUDICIALES de conformidad con lo establecido en el artículo 248 de la Constitución Política de Colombia."
  },
  "signature": {
    "dateTime": "March 13, 2024 10:48 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "7QS69"
}
```

#### 404

```json
{
  "code": "NotFound",
  "message": "Record not found."
}
```

#### 409 (Paramètres manquants)

```json
{
  "code": "MissingParameter",
  "message": "missing documentType\n. missing documentNumber\n"
}
```

#### 409 (Type de document invalide)

```json
{
  "code": "MissingParameter",
  "message": "documentType must be one of: [CC,CE,PPT,PA,DP]"
}
```

#### 409 (Source indisponible)

```json
{
  "code": "Endpoint_out_of_service",
  "message": "Endpoint_out_of_service"
}
```

> **INFO**
Pour la liste complète des **types de documents** pris en charge ainsi que de leurs paramètres obligatoires spécifiques, consultez le guide [Types de documents](/background-check/document-types).

## Référence de l'API

### Remarques (Notes)

- **GET** et **POST** sont tous deux pris en charge. POST envoie les mêmes champs dans le corps JSON.
- Le portail de la Policía affiche **les apellidos puis les nombres**. Verifik renvoie d'abord les prénoms : `firstName` `LILIA MANUELA`, `lastName` `LESPORT FERNANDEZ`, `fullName` `LILIA MANUELA LESPORT FERNANDEZ`, et `arrayName` prénoms puis noms de famille.
- En production, `data.details` contient uniquement la phrase **NO TIENE** / **REGISTRA ASUNTOS**. La légende constitutionnelle est retirée.
- Le sandbox peut aussi renvoyer `legend`. Ne pas considérer `legend` comme un champ de production garanti.
- Les valeurs `documentType` autorisées sont **CC**, **CE**, **PPT**, **PA** et **DP** (Documento Diplomático). **PPT** est accepté ; le portail le traite comme un passeport.
- Cette route n'exige pas de `date` d'expédition (le RNMC oui).
- Les pannes temporaires de la source ou du captcha renvoient **409** avec `Endpoint_out_of_service` ou `captcha_failed`.
- Pour les mesures correctives en attente, utilisez [Colombie - Mesures correctives (RNMC)](/verifik-fr/background-check/colombia-police-compliance-corrective-measures) (`GET /v2/co/policia/rnmc`).

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/co/policia/consultar
```

- Query params: `documentType`, `documentNumber`
