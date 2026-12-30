# Colombie — Consultation citoyen via Procuraduría

> Validez un document colombien et extraire les noms via GET/POST /v2/co/procuraduria (Procuraduría uniquement, sans antécédents disciplinaires).
> Canonical docs: https://docs.verifik.co/verifik-fr/identity/colombia-procuraduria/

### Endpoint

**GET** `https://api.verifik.co/v2/co/procuraduria`

Utilisez cet endpoint pour une extraction de noms uniquement depuis Procuraduría, y compris les types de documents que les autres sources de /cedula ne couvrent pas. La même intégration est disponible en POST avec un corps JSON. GET utilise les paramètres de requête.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | Un de CC, CE, PPT, NIT, PEP |
| `documentNumber` | `string` | Yes | — | Numéro de document, chiffres uniquement Example: `688925`. |

### Example Query

```json
{
  "documentType": "CE",
  "documentNumber": "688925"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "documentType": "CE",
    "documentNumber": "688925",
    "firstName": "JUAN SEBASTIAN",
    "lastName": "RAIGOSA GALLEGO",
    "fullName": "JUAN SEBASTIAN RAIGOSA GALLEGO",
    "arrayName": [
      "JUAN",
      "SEBASTIAN",
      "RAIGOSA",
      "GALLEGO"
    ]
  },
  "signature": {
    "dateTime": "August 25, 2026 12:00 PM",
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
  "message": "documentType must be one of: [CC,CE,PPT,NIT,PEP]"
}
```

Validez un numéro de document colombien et extraire les **noms** auprès de la **Procuraduría General de la Nación**. Cette source officielle prend en charge *Cédula de ciudadanía* (**CC**), *Cédula de extranjería* (**CE**), *Permiso Especial de Permanencia* (**PEP**), *NIT* et *Permiso por Protección Temporal* (**PPT**).

Contrairement à [citoyen par document](/identity-validation/colombia/colombian-citizen) (`/v2/co/cedula`), cet endpoint interroge **uniquement Procuraduría** — pas DIAN, ADRES ni Registraduría. Contrairement aux [antécédents disciplinaires](/verifik-fr/background-check/colombia-disciplinary-records-attorneys-office) (`/v2/co/procuraduria/antecedentes`), il ne renvoie **pas** `antecedentes` ni `legend`.

## Ce que renvoie cette API

- **`documentNumber`**, **`documentType`**
- **`firstName`**, **`lastName`**, **`fullName`**, **`arrayName`**
- Réponse Verifik **signée**

## Fonctionnalités

- Consultation **noms** directe Procuraduría
- Prend en charge **CC**, **CE**, **PPT**, **NIT**, **PEP**
- Sans antécédents disciplinaires (`antecedentes`, `legend`)
- **GET** et **POST** partagent le même handler

## Cas d’usage

- Valider une cédula de extranjería ou un NIT lorsque seul le nom enregistré est nécessaire
- Isoler Procuraduría de la consolidation multi-sources de `/cedula`
- Préférer un produit dédié si vous ne voulez pas facturer les antécédents séparément

### Remarques

- Extraction de noms uniquement — la réponse n’inclut **pas** `antecedentes` ni `legend`.
- Pour les antécédents disciplinaires, voir [antécédents Colombie](/verifik-fr/background-check/colombia-disciplinary-records-attorneys-office).
- `/v2/co/cedula` consolide toujours Procuraduría avec d’autres sources pour les mêmes types de document.
- Le document sandbox réservé `90040401` renvoie **404**.
- Voir aussi : [Citoyen par document](/identity-validation/colombia/colombian-citizen).

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/co/procuraduria
```

- Paramètres de requête : `documentType`, `documentNumber`
