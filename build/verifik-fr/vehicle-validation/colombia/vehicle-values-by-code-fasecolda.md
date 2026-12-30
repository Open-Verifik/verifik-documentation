# Valeurs véhicule par code — Fasecolda

> Valeurs et fiche technique véhicule Fasecolda par code.
> Canonical docs: https://docs.verifik.co/verifik-fr/vehicle-validation/colombia/vehicle-values-by-code-fasecolda/

### Endpoint

**GET** `https://api.verifik.co/v2/co/fasecolda/values-by-code`

Valeurs et fiche technique véhicule Fasecolda par code.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `codeFasecolda` | `string` | Yes | — | Code Fasecolda identifiant le véhicule et ses caractéristiques. Example: `08032036`. |

### Example Query

```json
{
  "codeFasecolda": "08032036"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "absShow": "NO",
    "airbags": "0",
    "airconditioningShow": "SI",
    "axles": "2",
    "bcpp": "64200",
    "brakes": "DISCO/TAMBOR",
    "capacityLoad": "0",
    "capacityPassengers": "5",
    "category": "LIVIANO PASAJEROS",
    "class": "AUTOMOVIL",
    "country": "COL",
    "cylinderCapacity": "1598",
    "doors": "5",
    "electricChairs": "0",
    "electricGlasses": "0",
    "electricMirrors": "0",
    "explorersShow": "NO",
    "foodSystem": "NO APLICA",
    "fuel": "GASOLINA",
    "groupUpdate": "1",
    "homoloCode": "08001151",
    "importedShow": "NO",
    "line1": "SANDERO [FL]",
    "line2": "AUTHENTIQUE",
    "line3": "MT 1600CC 8V AA",
    "long": "4057",
    "marke": "RENAULT",
    "novelty": "A",
    "observation": "",
    "plate": "ABC123",
    "power": "90",
    "rearSuspension": "NO APLICA",
    "reverseCameraShow": "NO",
    "segmentCylinder": "L",
    "segmentSize": "B",
    "sensorsShow": "NO",
    "service": "PARTICULAR",
    "sunroofShow": "NO",
    "tachometer": "NO APLICA",
    "traction": "DELANTERA",
    "transmission": "4X2",
    "typeAddress": "HIDRÁULICA",
    "typeAirConditioning": "MANUAL",
    "typeBox": "MECANICA",
    "typeHeadlights": "HALOGENO",
    "typology": "HATCHBACK",
    "upholsteryLeatherShow": "NO",
    "valueModel": [
      {
        "modelo": "2016",
        "valor": 34500,
        "estado": "USADO",
        "modeloId": 47,
        "idEstado": 1
      },
      {
        "modelo": "2015",
        "valor": 32800,
        "estado": "USADO",
        "modeloId": 46,
        "idEstado": 1
      }
    ],
    "weight": "1108"
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "October 12, 2023 7:38 PM"
  },
  "id": "mhlt7"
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
  "message": "missing codeFasecolda"
}
```

L'API Fasecolda de valeurs de véhicules par code de Verifik vous permet de récupérer des informations complètes sur un véhicule à partir des codes Fasecolda. Elle est conçue pour simplifier vos processus de vérification de véhicules, fournir des évaluations précises et vous garantir des données complètes.

Nous avons conçu cette intégration pour les entreprises qui ont besoin d'un moyen rapide, sûr et automatisé d'accéder aux informations et aux valeurs des véhicules à partir des codes Fasecolda.

## Que valide cette API ?

Notre API se connecte directement aux registres officiels de Fasecolda pour valider :

-   **Informations du véhicule par code** : prend en charge les codes Fasecolda pour identifier les véhicules et leurs caractéristiques.
-   **Données complètes du véhicule** : renvoie la classe, la marque, le modèle, l'année, la valeur estimée, la capacité de charge, le type de carburant et d'autres attributs clés du véhicule.
-   **Valeurs du véhicule** : fournit les valeurs historiques pour différentes années-modèles et différents états.

En vérifiant ces informations, vous accédez à des données complètes sur le véhicule et à des évaluations précises, une aide précieuse pour les transactions et les expertises.

## Référence API

### Remarques

- Les codes Fasecolda sont des identifiants uniques de modèles et de configurations de véhicules.
- Ce service fournit les mêmes informations détaillées que le service par plaque.
- Les montants sont en pesos colombiens (COP).
- Le champ `bcpp` contient le prix commercial de base du véhicule.
- **`estado: "USADO"`** : valeurs pour véhicule d'occasion.

---

## Cas d'usage courants

-   **Évaluation de véhicules** : obtenez des valeurs précises pour l'assurance, la vente ou l'expertise.
-   **Recherche d'informations sur les véhicules** : accédez aux spécifications et aux détails complets des véhicules.
-   **Gestion de flotte** : vérifiez les informations des véhicules pour l'exploitation de votre flotte.
-   **Souscription d'assurance** : utilisez les données du véhicule pour évaluer les polices d'assurance.

## Sources officielles et fiabilité

Nous nous connectons directement aux sources officielles de Fasecolda pour vous fournir des informations vérifiées et parfaitement à jour.
Chaque requête est traitée dans le strict respect des normes de sécurité et de la réglementation.

## Avantages clés

-   **Évaluations précises** : accédez aux valeurs et spécifications officielles des véhicules de Fasecolda.
-   **Résultats instantanés** : traitez les vérifications en quelques secondes, idéal pour contrôler les véhicules en temps réel.
-   **Données fiables** : appuyez-vous sur des données provenant directement des registres officiels de Fasecolda.
-   **Intégration facile** : connectez-vous simplement via notre API REST ou utilisez nos SDK compatibles.

## Conformité et sécurité

Nous accordons la priorité à la sécurité de vos données. Verifik utilise un chiffrement avancé (HTTPS/TLS 1.3) et des normes strictes de gestion de la vie privée pour garantir la confidentialité.
Notre service est surveillé 24h/24 et 7j/7 et propose des contrôles d'accès par rôle pour protéger l'accès de votre équipe.

## À propos de Verifik

Verifik est une plateforme de référence pour la vérification d'identité, la conformité et la prévention de la fraude en Amérique latine.
Nos API automatisent les processus KYC, KYB, AML, de validation de véhicules et de validation biométrique, en connectant les entreprises aux sources officielles en Colombie, au Mexique, au Pérou, au Chili, en Uruguay, en Argentine, au Brésil et au-delà.

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/co/fasecolda/values-by-code
```

- Paramètres de requête : `codeFasecolda`
