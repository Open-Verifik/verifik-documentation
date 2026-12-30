# Vérification des sinistres — Fasecolda

> Vérifiez l'historique des sinistres et réclamations d'assurance véhicule via Fasecolda.
> Canonical docs: https://docs.verifik.co/verifik-fr/vehicle-validation/colombia/sinister-verification-fasecolda/

### Endpoint

**GET** `https://api.verifik.co/v2/co/fasecolda/sinister`

Vérifiez l'historique des sinistres et réclamations d'assurance véhicule via Fasecolda.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `plate` | `string` | Yes | — | Plaque du véhicule à consulter, sans espaces ni points. Example: `ABC123`. |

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
  "data": {
    "plate": "KDK605",
    "sinister": [
      {
        "id": "1",
        "accidentDate": "20/01/2015",
        "protection": "Pérdida Menor Cuantía"
      },
      {
        "id": "2",
        "accidentDate": "17/08/2012",
        "protection": "Pérdida Menor Cuantía"
      },
      {
        "id": "3",
        "accidentDate": "16/01/2017",
        "protection": "Pérdida Menor Cuantía"
      }
    ]
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "February 9, 2024 7:43 PM"
  },
  "id": "PFDB2"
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

Verifik's Fasecolda Claims Verification API helps you check the insurance claim history of vehicles in Colombia using official Fasecolda data. It's designed to streamline your vehicle verification processes, assess risk, and ensure you have complete information about a vehicle's insurance history.

We built this integration for businesses that need a fast, secure, and automated way to verify vehicle insurance claims and accident history.

## Que valide cette API ?

Notre API se connecte directement aux registres officiels de Fasecolda pour valider :

-   **Plaque du véhicule** : prend en charge les plaques colombiennes.
-   **Insurance Claims History**: Returns comprehensive information about registered insurance claims associated with the vehicle.
-   **Détails du sinistre** : fournit l'identifiant du sinistre, la date de l'accident et le type de protection pour chaque sinistre.

By verifying these details, you can assess a vehicle's insurance history and potential risks, significantly helping with vehicle valuation and risk assessment.

## Référence API

### Remarques

- Dans l'endpoint de l'API, « Sinister » désigne les sinistres ou les accidents dans la terminologie colombienne de l'assurance.
- « Pérdida Menor Cuantía » désigne les sinistres de faible montant.
- This service is essential for assessing a vehicle's insurance history and potential risks.
- Chaque dossier de sinistre comprend un identifiant unique, la date de l'accident et le type de protection.

### Plus d'informations

Les sections ci-dessous sont une documentation générale du produit (elles ne font pas partie du contrat de l'API).

---

## Cas d'usage courants

-   **Achat de véhicules** : vérifiez l'historique des sinistres avant d'acheter un véhicule d'occasion.
-   **Souscription d'assurance** : évaluez le risque du véhicule et son historique d'assurance pour la souscription de polices.
-   **Gestion de flotte** : vérifiez les sinistres des véhicules de votre flotte.
-   **Évaluation de véhicules** : utilisez l'historique des sinistres pour évaluer l'état et la valeur du véhicule.

## Sources officielles et fiabilité

Nous nous connectons directement aux sources officielles de Fasecolda pour vous fournir des informations vérifiées et parfaitement à jour.
Chaque requête est traitée dans le strict respect des normes de sécurité et de la réglementation.

## Avantages clés

-   **Risk Assessment**: Access complete insurance claim history to assess vehicle risk.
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
GET https://api.verifik.co/v2/co/fasecolda/sinister
```

- Paramètres de requête : `plate`
