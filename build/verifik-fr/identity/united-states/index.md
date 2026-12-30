# Vérification du SSN aux États-Unis

> Validez les Social Security Numbers aux États-Unis avec l'API KYC de Verifik. Connectez-vous aux sources officielles et vérifiez les données SSN en quelques secondes.
> Canonical docs: https://docs.verifik.co/verifik-fr/identity/united-states/

### Endpoint

**GET** `https://api.verifik.co/v2/usa/ssn`

Validez un Social Security Number (SSN) américain. Transmettez le SSN dans le paramètre de requête documentNumber (au format figurant sur le document).

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | `string` | Yes | — | SSN à consulter ; il doit être saisi exactement comme il figure sur le document. Example: `123-45-678`. |

### Example Query

```json
{
  "documentNumber": "123-45-678"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "firstYearIssued": "1936",
    "issuingState": "Oklahoma (OK)",
    "SSN": "123-45-678",
    "valid": true
  },
  "signature": {
    "dateTime": "April 11, 2023 3:42 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 401

```json
{
  "message": "Authentication required",
  "code": "UNAUTHORIZED"
}
```

#### 403

```json
{
  "message": "Access forbidden",
  "code": "FORBIDDEN"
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
  "message": "missing documentNumber\n"
}
```

L'API de vérification du SSN de Verifik vous aide à authentifier les Social Security Numbers (SSN) émis aux États-Unis à partir de données gouvernementales officielles. Elle est conçue pour simplifier vos processus KYC (Know Your Customer), prévenir la fraude et vous aider à respecter sans effort toutes les exigences réglementaires.

Nous avons conçu cette intégration pour les entreprises qui ont besoin d'un moyen rapide, sûr et automatisé de confirmer la validité des Social Security Numbers.

## Que valide cette API ?

Notre API se connecte directement aux registres officiels pour valider :

-   **Numéro SSN** : vérifie l'authenticité des Social Security Numbers.
-   **État émetteur** : indique l'État qui a émis le SSN.
-   **Première année d'émission** : renvoie l'année de la première émission du SSN.
-   **Statut de validité** : confirme si le SSN est valide et actif.

En vérifiant ces informations, vous avez l'assurance que le Social Security Number est authentique et valide, ce qui réduit nettement le risque de fraude.

Le service de vérification du SSN est un outil robuste conçu pour vérifier les Social Security Numbers (SSN) émis aux États-Unis. Il permet de valider rapidement un SSN en fournissant des informations telles que l'État émetteur et la première année d'émission. La réponse comprend le SSN lui-même, l'année de sa première émission, l'État émetteur et le statut de validité du SSN. Cet outil est essentiel pour garantir l'exactitude et l'authenticité des Social Security Numbers.

## Cas d'usage courants

-   **Fintech et banque** : vérifiez les SSN instantanément lors de l'ouverture de comptes ou des demandes de prêt.
-   **Emploi et vérification d'antécédents** : authentifiez les SSN dans votre processus d'embauche et de vérification.
-   **Assurance et santé** : confirmez la validité du SSN avant d'émettre des polices ou de fournir des prestations médicales.
-   **Services publics** : validez les SSN pour répondre aux exigences de conformité et de réglementation.

## Sources officielles et fiabilité

Nous nous connectons directement aux sources de données officielles de la Social Security Administration des États-Unis pour vous fournir des informations vérifiées et à jour à la minute près.
Chaque requête est traitée dans le strict respect des normes de sécurité et de la réglementation.

## Principaux avantages

-   **Conformité automatisée** : simplifiez vos vérifications pour prévenir la fraude sans gêner vos utilisateurs.
-   **Résultats instantanés** : traitez les vérifications en quelques secondes, idéal pour l'inscription numérique en temps réel.
-   **Données fiables** : appuyez-vous sur des données provenant directement des registres officiels de la Social Security Administration.
-   **Intégration facile** : connectez-vous simplement via notre API REST ou utilisez nos SDK compatibles.

## Conformité et sécurité

Nous accordons la priorité à la sécurité de vos données. Verifik utilise un chiffrement avancé (HTTPS/TLS 1.3) et des normes strictes de gestion de la vie privée pour garantir la confidentialité.
Notre service est surveillé 24h/24 et 7j/7 et propose des contrôles d'accès par rôle pour protéger l'accès de votre équipe.

## À propos de Verifik

Verifik est une plateforme de référence pour la vérification d'identité, la conformité et la prévention de la fraude en Amérique latine et en Amérique du Nord.
Nos API automatisent les processus KYC, KYB, AML et de validation biométrique, en connectant les entreprises aux sources officielles en Colombie, au Mexique, au Pérou, au Chili, en Uruguay, en Argentine, au Brésil, aux États-Unis et au-delà.

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/usa/ssn
```

- Paramètres de requête : `documentNumber`
