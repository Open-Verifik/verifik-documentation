# SIMIT - Requête générale par pièce d'identité

> Service de données complètes SIMIT par document
> Canonical docs: https://docs.verifik.co/verifik-fr/vehicle-validation/colombia/simit-general-query-by-document/

### Endpoint

**GET** `https://api.verifik.co/v2/co/simit/consultar`

Le service Contraventions et amendes routières permet d'accéder aux informations détaillées des contraventions et amendes associées à un numéro de document en Colombie. La réponse contient des détails complets : type d'infraction, montant de l'amende et statut courant de la contravention.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | Type de document. Valeurs autorisées : CC, PA, CE, TI, RC, NIT. |
| `documentNumber` | `string` | Yes | — | Numéro de document à interroger, sans espaces ni points. Example: `123456789`. |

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
  "value": {
    "value": {
      "data": {
        "multas": [
          {
            "infractor": {
              "tipoDocumento": "Cédula",
              "numeroDocumento": "123456789",
              "nombre": "C**",
              "apellido": "B**",
              "idTipoDocumento": 1
            },
            "valor": 344730,
            "placa": "RDL805",
            "infracciones": [
              {
                "codigoInfraccion": "C35",
                "descripcionInfraccion": "No realizar la revisión técnico-mecánica en el plazo legal establecido o cuando el vehiculo no se encuentre en adecuadas condiciones técnico-mecánicas o de emisión de gases, aun cuando porte los certificados correspondientes.",
                "valorInfraccion": 344730
              }
            ],
            "valorPagar": 344730,
            "departamento": "Cundinamarca",
            "organismoTransito": "Ricaurte",
            "fechaComparendo": "23/02/2016 00:00:00",
            "fechaResolucion": "12/12/2022",
            "numeroComparendo": "25612001000012662173",
            "estadoComparendo": "Pendiente"
          }
        ],
        "cursos": [
          {
            "numeroMulta": "00001234",
            "fechaCurso": "21/12/2011",
            "numeroCurso": "60462",
            "ciudadRealizacion": "Medellin",
            "centroInstruccion": "CIA AL INFRACTOR DE TRANSITO",
            "estado": "No aplicado",
            "certificado": "60462"
          }
        ],
        "acuerdosPago": [
          {
            "resolucion": "324",
            "fechaResolucion": "16/02/2018",
            "estado": "Acuerdo de pago",
            "valorAcuerdo": 837716,
            "pendiente": 837716,
            "totalPagar": 837716,
            "secretaria": "Jamundi",
            "departamento": "Valle del Cauca"
          }
        ],
        "totalMultasPagar": 31,
        "cantMultasPagar": 0,
        "totalAcuerdosPagar": 11,
        "cantAcuerdosPagar": 0
      },
      "signature": {
        "message": "Certified by Verifik.co",
        "dateTime": "August 31, 2022 4:16 PM"
      }
    }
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
  "message": "missing documentType. missing documentNumber"
}
```

### Remarques

- Ce service complet fournit l'ensemble des données SIMIT pour une personne : amendes, cours et accords de paiement.
- « Multas » contient les détails des infractions routières avec codes et descriptions.
- « Cursos » liste les cours de sécurité routière suivis.
- « AcuerdosPago » affiche les accords de paiement pour les amendes en cours.
- Les montants sont exprimés en pesos colombiens (COP).

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/co/simit/consultar
```

- Paramètres de requête : `documentType`, `documentNumber`
