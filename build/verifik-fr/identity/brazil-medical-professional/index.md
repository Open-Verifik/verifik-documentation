# Brésil — Professionnel de santé (CRM)

> Validez et consultez les médecins brésiliens par numéro d'inscription CRM et État (UF) ou par nom complet, avec validation croisée facultative du CPF et de la date de naissance.
> Canonical docs: https://docs.verifik.co/verifik-fr/identity/brazil-medical-professional/

### Endpoint

**GET** `https://api.verifik.co/v2/br/medical-professional`

Validez et consultez les médecins brésiliens par numéro d'inscription CRM et État (UF) ou par nom complet, avec validation croisée facultative du CPF et de la date de naissance. Également disponible via l'alias GET /v2/br/health-worker.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | No | — | Indiquez CRM pour une recherche par numéro d'inscription CRM. |
| `documentNumber` | `string` | No | — | Numéro d'inscription CRM du médecin (7 chiffres maximum). Alias : crm. Example: `123456`. |
| `uf` | `string` | No | — | Code à 2 lettres de l'État brésilien (AC, AL, AM, AP, BA, CE, DF, ES, GO, MA, MG, MS, MT, PA, PB, PE, PI, PR, RJ, RN, RO, RR, RS, SC, SE, SP, TO). |
| `cpf` | `string` | No | — | CPF brésilien à 11 chiffres (avec ou sans mise en forme), à valider avec dateOfBirth. Example: `12345678909`. |
| `dateOfBirth` | `string` | No | — | Date de naissance au format DD/MM/YYYY, à valider avec cpf. Example: `15/05/1980`. |
| `fullName` | `string` | No | — | Nom complet du médecin (3 caractères minimum). Example: `CARLOS EDUARDO SILVA`. |

### Example Query

```json
{
  "documentType": "CRM",
  "documentNumber": "123456",
  "uf": "SP",
  "cpf": "12345678909",
  "dateOfBirth": "15/05/1980",
  "fullName": "CARLOS EDUARDO SILVA"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "ambiguous": false,
    "arrayName": [
      "CARLOS",
      "EDUARDO",
      "SILVA"
    ],
    "cpf": null,
    "crm": "123456",
    "dateOfBirth": null,
    "documentNumber": "123456",
    "documentType": "CRM",
    "firstName": "CARLOS",
    "fullName": "CARLOS EDUARDO SILVA",
    "identityValidated": null,
    "isActive": true,
    "isHealthWorker": true,
    "lastName": "EDUARDO SILVA",
    "licenses": [
      {
        "crm": "123456",
        "fullName": "CARLOS EDUARDO SILVA",
        "isActive": true,
        "registrationType": "Principal",
        "registrationTypeCode": "P",
        "specialties": [
          {
            "name": "CARDIOLOGIA",
            "raw": "CARDIOLOGIA - RQE Nº: 45120",
            "rqe": "45120"
          },
          {
            "name": "CLÍNICA MÉDICA",
            "raw": "CLÍNICA MÉDICA - RQE Nº: 32110",
            "rqe": "32110"
          }
        ],
        "status": "Regular",
        "statusCode": "A",
        "statusDescription": "Médico que está regularmente inscrito no Conselho Regional de Medicina e se encontra apto ao exercício da medicina.",
        "uf": "SP",
        "updatedAtDate": "01/11/2026"
      }
    ],
    "matchMethod": "crm_uf",
    "registrationType": "Principal",
    "registrationTypeCode": "P",
    "specialties": [
      {
        "name": "CARDIOLOGIA",
        "raw": "CARDIOLOGIA - RQE Nº: 45120",
        "rqe": "45120"
      },
      {
        "name": "CLÍNICA MÉDICA",
        "raw": "CLÍNICA MÉDICA - RQE Nº: 32110",
        "rqe": "32110"
      }
    ],
    "status": "Regular",
    "statusCode": "A",
    "statusDescription": "Médico que está regularmente inscrito no Conselho Regional de Medicina e se encontra apto ao exercício da medicina.",
    "uf": "SP",
    "updatedAtDate": "01/11/2026"
  },
  "signature": {
    "dateTime": "November 4, 2026 6:30 PM",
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
  "message": "Either (documentNumber/crm and uf) or fullName is required."
}
```

Valide et récupère les informations d'inscription des médecins enregistrés au Brésil dans les 27 juridictions étatiques (*Unidades Federativas* — `UF`). Vous pouvez effectuer la recherche par **numéro CRM et État (`uf`)** ou par **nom complet (`fullName`)**.

Lors d'une recherche par numéro CRM et `uf`, vous pouvez aussi fournir le `cpf` à 11 chiffres et la `dateOfBirth` (`DD/MM/YYYY`) du médecin pour vérifier si ces données d'identité correspondent au médecin inscrit (`identityValidated: true | false`).

## Référence de l'API

### Codes de statut d'inscription (`statusCode` / `status`)

| Code | Libellé du statut | `isActive` | Description |
| :---: | :--- | :---: | :--- |
| `A` | `Regular` | `true` | Le médecin est régulièrement inscrit et autorisé à exercer la médecine. |
| `B` | `Suspensão parcial permanente` | `false` | Suspension partielle permanente en raison d'une affection invalidante. |
| `C` | `Cassado` | `false` | Autorisation d'exercer révoquée à la suite d'une décision éthico-professionnelle définitive. |
| `E` | `Inoperante` | `false` | Inactif depuis plus de cinq ans ou localisation inconnue. |
| `F` | `Falecido` | `false` | Décédé. |
| `G` | `Sem o exercício da profissão na UF` | `false` | N'exerce pas dans l'État consulté (`UF`). |
| `I` | `Interdição cautelar - total` | `false` | Interdiction totale d'exercer la médecine à titre conservatoire. |
| `J` | `Suspenso por ordem judicial - parcial` | `false` | Suspension partielle par décision de justice. |
| `L` | `Cancelado` | `false` | Inscription annulée à la demande du titulaire ou à l'expiration d'un délai administratif. |
| `M` | `Suspensão total temporária` | `false` | Suspension totale temporaire en raison d'une affection invalidante. |
| `N` | `Interdição cautelar - parcial` | `false` | Interdiction partielle à titre conservatoire. |
| `O` | `Suspenso por ordem judicial - total` | `false` | Suspension totale par décision de justice. |
| `P` | `Aposentado` | `false` | Inscription annulée pour cause de retraite. |
| `R` | `Suspensão temporária` | `false` | Suspension temporaire (30 jours maximum) à la suite d'une procédure disciplinaire. |
| `S` | `Suspenso - total` | `false` | Suspension totale en raison d'une affection invalidante. |
| `T` | `Transferido` | `false` | Inscription transférée dans un autre État (`UF`). |
| `X` | `Suspenso - parcial` | `false` | Suspension partielle en raison d'une affection invalidante. |

### Types d'inscription (`registrationTypeCode` / `registrationType`)

| Code | Type d'inscription |
| :---: | :--- |
| `P` | `Principal` |
| `S` | `Secundária` |
| `V` | `Provisória` |
| `T` | `Temporária` |
| `E` | `Estudante Médico Estrangeiro` |

### Jeux de test sandbox

Utilisez ces identifiants de test déterministes dans les environnements sandbox :

| `documentNumber` (`crm`) | `uf` | `fullName` | Scénario |
| :--- | :---: | :--- | :--- |
| `123456` | `SP` | `CARLOS EDUARDO SILVA` | Médecin actif (`statusCode: "A"`, `status: "Regular"`, `isActive: true`, spécialités cardiologie et médecine interne). Transmettez `cpf=12345678909` et `dateOfBirth=15/05/1980` pour obtenir `identityValidated: true`. |
| `654321` | `RJ` | `MARIANA COSTA OLIVEIRA` | Suspension temporaire (`statusCode: "R"`, `status: "Suspensão temporária"`, `isActive: false`). |
| `777777` | `MG` | `ROBERTO ALMEIDA SANTOS` | Retraité (`statusCode: "P"`, `status: "Aposentado"`, `isActive: false`). |
| `999999` or `90040401` | `SP` | — | Renvoie une simulation de `404 NotFound`. |

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/br/medical-professional
```

- Paramètres de requête : `documentType`, `documentNumber`, `uf`, `cpf`, `dateOfBirth`, `fullName`
