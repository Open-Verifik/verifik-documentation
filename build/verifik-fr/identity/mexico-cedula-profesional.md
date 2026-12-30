# Mexique — Licence professionnelle

> Recherchez une licence professionnelle mexicaine par CURP, numéro de licence ou nom dans le registre officiel des professions.
> Canonical docs: https://docs.verifik.co/verifik-fr/identity/mexico-cedula-profesional/

### Endpoint

**GET** `https://api.verifik.co/v2/mx/cedula-profesional`

Une correspondance retourne fullName, matchMethod, ambiguous et cedulas[] avec licenseNumber, title, profession, institution et registrationYear.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | No | — | CURP ou CEDULA (insensible à la casse). |
| `documentNumber` | `string` | No | — | Un CURP de 17 à 18 caractères (mis automatiquement en majuscules) ou un numéro de licence. Example: `LOPE900501HDFGRN01`. |
| `firstName` | `string` | No | — | Prénoms. 2 à 80 caractères. Example: `ANA`. |
| `lastName` | `string` | No | — | Les deux noms de famille, le paternel en premier. 2 à 80 caractères. Example: `LOPEZ RUIZ`. |

### Example Query

```json
{
  "documentType": "CURP",
  "documentNumber": "LOPE900501HDFGRN01",
  "firstName": "ANA",
  "lastName": "LOPEZ RUIZ"
}
```

### Sample Responses

#### 200 (CURP)

```json
{
  "data": {
    "ambiguous": false,
    "arrayName": [
      "ANA",
      "LOPEZ",
      "RUIZ"
    ],
    "cedulas": [
      {
        "curp": "LOPE900501HDFGRN01",
        "firstName": "ANA",
        "fullName": "ANA LOPEZ RUIZ",
        "gender": "MUJER",
        "institution": "UNIVERSIDAD NACIONAL AUTONOMA DE MEXICO",
        "lastName": "LOPEZ RUIZ",
        "licenseNumber": "10050101",
        "licenseType": "C1",
        "profession": "LICENCIATURA COMO MEDICO CIRUJANO",
        "registrationYear": 2019,
        "title": "LICENCIATURA COMO MEDICO CIRUJANO"
      },
      {
        "curp": "LOPE900501HDFGRN01",
        "firstName": "ANA",
        "fullName": "ANA LOPEZ RUIZ",
        "gender": "MUJER",
        "institution": "UNIVERSIDAD NACIONAL AUTONOMA DE MEXICO",
        "lastName": "LOPEZ RUIZ",
        "licenseNumber": "20050101",
        "licenseType": "C1",
        "profession": "LICENCIATURA EN DERECHO",
        "registrationYear": 2019,
        "title": "LICENCIATURA EN DERECHO"
      }
    ],
    "curp": "LOPE900501HDFGRN01",
    "documentNumber": "LOPE900501HDFGRN01",
    "documentType": "CURP",
    "firstName": "ANA",
    "fullName": "ANA LOPEZ RUIZ",
    "lastName": "LOPEZ RUIZ",
    "matchMethod": "curp",
    "matchNote": null
  },
  "signature": {
    "dateTime": "October 20, 2026 12:00 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 200 (repli par le nom)

```json
{
  "data": {
    "ambiguous": false,
    "arrayName": [
      "ANA",
      "LOPEZ",
      "RUIZ"
    ],
    "cedulas": [
      {
        "curp": null,
        "firstName": "ANA",
        "fullName": "ANA LOPEZ RUIZ",
        "gender": "MUJER",
        "institution": "UNIVERSIDAD NACIONAL AUTONOMA DE MEXICO",
        "lastName": "LOPEZ RUIZ",
        "licenseNumber": "10000031",
        "licenseType": "C1",
        "profession": "LICENCIATURA COMO MEDICO CIRUJANO",
        "registrationYear": 2019,
        "title": "LICENCIATURA COMO MEDICO CIRUJANO"
      }
    ],
    "curp": "LOPE000003MDFRRN03",
    "documentNumber": "LOPE000003MDFRRN03",
    "documentType": "CURP",
    "firstName": "ANA",
    "fullName": "ANA LOPEZ RUIZ",
    "lastName": "LOPEZ RUIZ",
    "matchMethod": "curp_to_name",
    "matchNote": "Matched by name after CURP resolution; the registry had no direct CURP hit."
  },
  "signature": {
    "dateTime": "October 20, 2026 12:00 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 404

```json
{
  "code": "NotFound",
  "message": "Record not found"
}
```

#### 409

```json
{
  "code": "MissingParameter",
  "message": "documentType and documentNumber, or firstName and lastName, are required"
}
```

#### 409 (indisponible)

```json
{
  "code": "Conflict",
  "message": "Endpoint_out_of_service"
}
```

Confirme qu'une personne détient une licence professionnelle (cédula profesional) dans le registre officiel des professions. Il s'agit d'une vérification de titre, pas d'une preuve d'identité.

Envoyez **soit** un document **soit** un nom :

- **CURP** (recommandé). Le registre est d'abord consulté pour les licences liées à ce CURP.
- **Numéro de licence.** Correspondance exacte sur le numéro de cédula.
- **Nom.** Correspondance exacte, insensible aux accents, sur les prénoms et les deux noms de famille.

Une personne peut détenir plusieurs licences, donc `cedulas` est un tableau. Pour l'état civil du titulaire du CURP, voir [Citoyen mexicain (CURP)](/verifik-fr/identity/mexico). Pour une carte d'électeur, voir [Validation INE](/verifik-fr/identity/mexico-ine). Pour les licences de santé uniquement, voir [Mexique — Licence de professionnel de santé](/verifik-fr/identity/mexico-health-worker).

## Référence de l'API

### Fonctionnement de la correspondance

- **CURP.** Les licences liées à ce CURP sont retournées en premier (`matchMethod: "curp"`). Si aucune n'y est liée directement, Verifik résout le nom officiel du titulaire du CURP et recherche une correspondance exacte sur le nom complet. Cette étape n'a aucun coût supplémentaire (`matchMethod: "curp_to_name"`, avec `matchNote`). Les lignes qui portent le même CURP sont retenues. Sinon, les lignes sans CURP qui correspondent au nom exact sont retournées.
- **`ambiguous: true`** signifie que ces lignes relèvent de plus d'un groupe institution et année d'enregistrement, donc un homonyme est possible. Vérifiez les lignes ou demandez le numéro de licence.
- **CEDULA.** Correspondance exacte sur le numéro de licence (`matchMethod: "license"`).
- **Nom.** Correspondance exacte du nom complet, insensible aux accents et à la casse (`matchMethod: "name"`). `ambiguous` suit la même règle institution et année. Privilégiez le CURP.

### Remarques

- Un CURP valide dont le titulaire n'a aucune licence retourne **404**, y compris en sandbox. Un tableau `cedulas` vide n'est pas une réponse de succès.
- `ambiguous: true` signifie que les lignes couvrent plus d'une institution et plus d'une année d'enregistrement. Vérifiez-les ou recherchez le numéro de licence.
- Les résultats sont mis en cache jusqu'à 7 jours, donc une recherche répétée est rapide.
- Persona sandbox `ANA LOPEZ RUIZ`. Tout CURP, sauf les déclencheurs ci-dessous, retourne une correspondance directe avec deux licences.
- Un CURP contenant `000003` (par exemple `LOPE000003MDFRRN03`) retourne `matchMethod: "curp_to_name"` et `cedulas[].curp: null`.
- Un CURP contenant `000002` (par exemple `LOPE000002MDFRRN02`) retourne **404** (CURP valide, aucune licence).
- Le CURP `LOPE900404HDFNTF01`, la licence `90040401` ou `lastName=NOTFOUND` retourne **404**.
- `documentType=CEDULA` et `documentNumber=10000001` retournent une licence de droit. `firstName=ANA` et `lastName=AMBIGUA` retournent `ambiguous: true`.
- Un CURP de moins de 17 caractères ou de plus de 18, ou un `documentType` invalide, retourne **409** `MissingParameter`.
- Lorsque le registre est injoignable, la réponse est **409** `Endpoint_out_of_service`. Réessayez plus tard.
- Voir aussi : [Citoyen mexicain (CURP)](/verifik-fr/identity/mexico), [Validation INE](/verifik-fr/identity/mexico-ine), [Mexique — Licence de professionnel de santé](/verifik-fr/identity/mexico-health-worker), [Mexique — Certificat d'études (folio)](/verifik-fr/identity/mexico-siged-certificado).

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/mx/cedula-profesional
```

- Paramètres de requête : `documentType`, `documentNumber`, `firstName`, `lastName`
