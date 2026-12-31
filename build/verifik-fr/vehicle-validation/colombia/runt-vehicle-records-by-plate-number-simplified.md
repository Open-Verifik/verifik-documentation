# Validation véhicule simplifiée par plaque au RUNT

> Consultation RUNT allégée des informations essentielles du véhicule par plaque.
> Canonical docs: https://docs.verifik.co/verifik-fr/vehicle-validation/colombia/runt-vehicle-records-by-plate-number-simplified/

### Endpoint

**GET** `https://api.verifik.co/v2/co/runt/vehicle-by-plate-simplified`

Consultation RUNT allégée des informations essentielles du véhicule par plaque.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | Type de document. Valeurs autorisées: CC, CE, PA, NIT. Values: `CC`, `CE`, `PA`, `NIT`. |
| `documentNumber` | `string` | Yes | — | Numéro de document du propriétaire du véhicule, sans espaces ni points. Example: `123456789`. |
| `plate` | `string` | Yes | — | Plaque du véhicule à consulter. Example: `ABC123`. |

### Example Query

```json
{
  "documentType": "CC",
  "documentNumber": "123456789",
  "plate": "ABC123"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "documentNumber": "31527228",
    "documentType": "CC",
    "plate": "WHH662",
    "vehicle": {
      "capacidadCarga": "0 KILO",
      "cilindraje": "4500",
      "clasificacion": "AUTOMOVIL",
      "color": "BLANCO VERDE",
      "diasMatriculado": "6686",
      "esRegrabadoChasis": "NO",
      "esRegrabadoMotor": "NO",
      "esRegrabadoSerie": "SI",
      "esRegrabadoVin": "NO",
      "homologaciones": [],
      "idTipoServicio": "2",
      "linea": "T 45",
      "marca": "MAZDA",
      "modelo": "1999",
      "mostrarSolicitudes": "SI",
      "noChasis": "T45LB00445",
      "noPlaca": "WHH662",
      "numRegraSerie": "T45LB9900385RG",
      "organismoTransito": "STRIA DE TTOyTTE MEDELLIN",
      "pasajerosSentados": "30",
      "pesoBruto": null,
      "prendas": "NO",
      "puertas": "2",
      "repotenciado": "NO",
      "seguridadEstado": "NO",
      "tarjetaServicio": "SI",
      "tieneLTImportacion": true,
      "tipoCarroceria": "CERRADA",
      "tipoCombustible": "DIESEL",
      "tipoServicio": "Público",
      "toneladas": "0.00",
      "validacionDIAN": "Exitoso",
      "vehiculoEnsenanza": "NO",
      "verValidaDIAN": false
    }
  },
  "signature": {
    "dateTime": "October 10, 2025 8:10 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "GVMFW"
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
  "message": "missing documentType. missing documentNumber. missing plate"
}
```

#### 409 (2)

```json
{
  "code": "MissingParameter",
  "message": "documentType must be one of: [CC, CE, PA, NIT]"
}
```

#### 409 (3)

```json
{
  "code": "MissingParameter",
  "message": "missing documentNumber\n"
}
```

Verifik's Simplified Vehicle Validation API allows you to retrieve essential vehicle information from the Registro Único Nacional de Tránsito (RUNT) using the license plate and owner's document number.

Cette version allégée de la consultation de véhicules est destinée aux applications qui doivent vérifier rapidement l'identité et les caractéristiques de base d'un véhicule, sans le volume de données de l'historique d'assurance et de contrôle technique.

## Que renvoie l'API ?

Lors d'une consultation, l'API renvoie les principales informations du véhicule, notamment :

-   Numéro de plaque du véhicule
-   Marque, modèle et ligne
-   Couleur et type de service (par exemple, public, privé)
-   Classe (par exemple, automobile, camion)
-   Numéros de moteur, de châssis et VIN
-   Statut d'immatriculation (actif)

Ces données suffisent pour une vérification d'identité de base et la gestion des stocks.

## Référence API

### Remarques

-   Cette version simplifiée fournit les informations essentielles du véhicule, sans les données détaillées d'assurance et de contrôle technique.
-   Le statut « ACTIVO » signifie que le véhicule est actuellement immatriculé et en circulation.
-   Le VIN (numéro d'identification du véhicule) et le numéro de châssis sont fournis pour identifier le véhicule.
-   Ce service est idéal pour les besoins de vérification de base des véhicules.

---

## Cas d'usage

L'API simplifiée de consultation de véhicules RUNT est idéale pour :

-   **Gestion de parkings** : pour vérifier les informations des véhicules aux points d'entrée et de sortie.
-   **Logistique et gestion de flotte** : enregistrement rapide des véhicules dans les systèmes internes.
-   **Magasins de pièces automobiles** : pour confirmer les spécifications du véhicule et la compatibilité des pièces.
-   **Péages et contrôle d'accès** : validation rapide de la catégorie du véhicule.

## Conformité et qualité des données

### Conformité, disponibilité et exactitude

L'API se connecte directement à des sources officielles telles que le RUNT, ce qui garantit :

-   Des informations vérifiées et à jour.
-   Haute disponibilité et temps de réponse optimaux.
-   Conformité réglementaire avec les lois sur la protection des données.

### Informations techniques complémentaires

-   **Méthode** : GET
-   **Format de réponse** : JSON
-   **Fréquence de mise à jour** : temps réel
-   **Source officielle** : RUNT Colombie
-   **Couverture** : nationale

## À propos de Verifik

Verifik est une plateforme de vérification d'identité et de conformité qui connecte les entreprises aux sources officielles de données en Amérique latine.

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/co/runt/vehicle-by-plate-simplified
```

- Paramètres de requête : `documentType`, `documentNumber`, `plate`
