# SIMIT - Requête générale par plaque

> Service de données complètes SIMIT par plaque
> Canonical docs: https://docs.verifik.co/verifik-fr/vehicle-validation/colombia/simit-general-query-by-plate/

### Endpoint

**GET** `https://api.verifik.co/v2/co/simit/consultar/placa`

Ce service permet d'obtenir des informations détaillées sur les amendes et contraventions associées à un numéro de plaque d'immatriculation en Colombie. La réponse comprend des détails complets sur chaque contravention : type d'infraction, montant de l'amende et statut courant.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `plate` | `string` | Yes | — | Plaque d'immatriculation à interroger, sans espaces ni points. Example: `ABC123`. |

### Example Query

```json
{
  "plate": "ABC123"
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
  "message": "missing plate"
}
```

### Remarques

- Ce service complet fournit l'ensemble des données SIMIT pour un véhicule : amendes, cours et accords de paiement.
- « Multas » contient les détails des infractions associées à la plaque du véhicule.
- « Cursos » liste les cours de sécurité routière liés aux infractions du véhicule.
- « AcuerdosPago » affiche les accords de paiement pour les amendes en cours.
- Les montants sont exprimés en pesos colombiens (COP).

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/co/simit/consultar/placa
```

- Paramètres de requête : `plate`
