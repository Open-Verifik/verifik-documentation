# Colombie — Juzgados de Ejecución de Penas y Medidas de Seguridad (JEPMS)

> Consultez les dossiers d'exécution des peines, le respect des condamnations, le statut de détention (PPL) et les décisions de libération conditionnelle dans 25 districts judiciaires JEPMS de Colombie.
> Canonical docs: https://docs.verifik.co/verifik-fr/background-check/colombia-rama-jepms/

### Endpoint

**GET** `https://api.verifik.co/v2/co/rama/jepms`

*Route alias :* GET https://api.verifik.co/v2/co/rama/juzgado/expedientes

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | `string` | Conditional | — | Numéro de la pièce d'identité nationale colombienne ou de la carte d'étranger. Requis si lastName n'est pas indiqué. Example: `75086330`. |
| `documentType` | `string` | No | — | Type de document : CC (par défaut), CE, PAS, TI. |
| `lastName` | `string` | Conditional | — | Nom de famille du condamné. Requis si documentNumber n'est pas fourni. |
| `city` | `string` | No | `s` | Slug de la ville du district judiciaire (par ex. bogota, medellin, cali). Par défaut : bogota. Indiquez all pour rechercher simultanément dans tous les principaux circuits judiciaires. |

### Example Query

```json
{
  "documentType": "CC",
  "documentNumber": "75086330",
  "city": "bogota"
}
```

### Sample Responses

#### 200 (Sentence Docket Found)

```json
{
  "data": {
    "documentType": "CC",
    "documentNumber": "75086330",
    "city": "BOGOTA",
    "hasRecords": true,
    "totalRecords": 1,
    "records": [
      {
        "radicado": "11001600000020180123400",
        "juzgado": "JUZGADO 15 DE EJECUCION DE PENAS Y MEDIDAS DE SEGURIDAD DE BOGOTA",
        "delito": "HOMICIDIO CULPOSO / HURTO CALIFICADO",
        "condena": "48 MESES",
        "estado": "ACTIVO",
        "pplStatus": "EN_LIBERTAD_CONDICIONAL",
        "fechaReparto": "2018-05-14",
        "ultimaActuacion": "AUTO - LIQUIDACION DEFINITIVA DE PENA",
        "fechaActuacion": "2024-02-10"
      }
    ]
  },
  "signature": {
    "dateTime": "2026-10-30 20:25:00",
    "message": "Certified by Verifik.co"
  }
}
```

#### 200 (Clean Record / No Dockets)

```json
{
  "data": {
    "documentType": "CC",
    "documentNumber": "12345678",
    "city": "BOGOTA",
    "hasRecords": false,
    "totalRecords": 0,
    "records": []
  },
  "signature": {
    "dateTime": "2026-10-30 20:25:00",
    "message": "Certified by Verifik.co"
  }
}
```

#### 409 (Missing Parameters)

```json
{
  "code": "MissingParameter",
  "message": "Either documentNumber or lastName must be provided"
}
```

Les **Juzgados de Ejecución de Penas y Medidas de Seguridad (JEPMS)** sont des tribunaux spécialisés du pouvoir judiciaire colombien (**Rama Judicial**), chargés de superviser l'exécution, l'application et le respect des condamnations pénales et des mesures de sûreté prévues par le Code pénal colombien (*Ley 599 de 2000*) et le Code de procédure pénale (*Ley 906 de 2004*).

Contrairement aux dossiers des tribunaux ordinaires, les dossiers JEPMS concernent spécifiquement les personnes ayant fait l'objet d'une condamnation pénale formelle. Le système offre une visibilité en temps réel sur l'exécution de la peine en prison (*PPL - Persona Privada de la Libertad*), la détention à domicile (*prisión domiciliaria*), la libération conditionnelle (*libertad condicional*), les autorisations de travail à l'extérieur et les décisions mettant fin à la peine.

---

## Districts judiciaires pris en charge

L'API se connecte directement au système officiel d'information judiciaire de **25 districts judiciaires** :

| Région | Identifiants de ville pris en charge |
| :--- | :--- |
| **Capitale et centre** | `bogota`, `tunja`, `ibague`, `neiva`, `villavicencio`, `acacias` |
| **Antioquia et région du café** | `medellin`, `pereira`, `manizales`, `armenia` |
| **Sud-ouest** | `cali`, `palmira`, `buga`, `popayan`, `pasto`, `florencia` |
| **Caraïbes et nord** | `barranquilla`, `cartagena`, `santamarta`, `valledupar`, `monteria`, `bucaramanga` |
| **Zones frontalières et amazoniennes** | `arauca`, `quibdo`, `leticia` |

---

## Référence de l'API

### Cas d'usage

- **Vérification approfondie du casier judiciaire :** va au-delà des certificats de police en identifiant les procédures d'exécution de peine en cours, les conditions de probation et les mandats d'arrêt en attente.
- **Recrutement à haute confiance et habilitations de sécurité :** essentiel pour les agents de sécurité, le transport de fonds, la logistique blindée, le personnel éducatif et les postes de direction.
- **Conformité légale :** déterminez si une personne est frappée d'une interdiction de droits civils (*inhabilidad para el ejercicio de funciones públicas*) découlant d'une condamnation pénale en cours.

---

## Tests en sandbox

Testez des scénarios d'exécution déterministes dans les environnements sandbox :

| Identifiant | Type | Ville | Comportement attendu |
| :--- | :--- | :--- | :--- |
| `75086330` | `CC` | `bogota` | Dossier d'exécution pénale actif (`hasRecords: true`, `pplStatus: "EN_LIBERTAD_CONDICIONAL"`). |
| `10254228` | `CC` | `medellin` | Dossier historique avec peine purgée/éteinte (`pplStatus: "EXTINGUIDA"`). |
| `12345678` | `CC` | `bogota` | Aucun dossier (`hasRecords: false`, `totalRecords: 0`). |

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/co/rama/jepms
```

- Paramètres de requête : `documentNumber`, `documentType`, `lastName`, `city`
