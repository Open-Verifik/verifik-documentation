# Vérification d'identité en République dominicaine

> Validez l'identité de personnes en République dominicaine avec l'API KYC de Verifik. Connectez-vous aux sources officielles et vérifiez les données personnelles en quelques secondes.
> Canonical docs: https://docs.verifik.co/verifik-fr/identity/dominican-republic/

### Endpoint

**GET** `https://api.verifik.co/v2/do/cedula`

Validez l'identité de personnes en République dominicaine avec l'API KYC de Verifik. Connectez-vous aux sources officielles et vérifiez les données personnelles en quelques secondes.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | Type de document. Valeur autorisée : CIE. Values: `CIE`. |
| `documentNumber` | `string` | Yes | — | Numéro du document. Example: `123456789`. |

### Example Query

```json
{
  "documentNumber": "123456789",
  "documentType": "CIE"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "arrayName": [
      "MATEO",
      "VERIFIK"
    ],
    "documentNumber": "12345678909876",
    "documentType": "CIE",
    "firstName": "MATEO",
    "fullName": "MATEO VERIFIK",
    "lastName": "VERIFIK"
  },
  "signature": {
    "dateTime": "July 3, 2024 3:24 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "YOESE"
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
  "message": "missing documentType\n. missing documentNumber\n"
}
```

#### 401

```json
{
  "message": "Authentication required",
  "code": "UNAUTHORIZED"
}
```

#### 500

```json
{
  "code": "InternalServerError",
  "message": "Server error."
}
```

L'API de vérification d'identité de Verifik vous aide à authentifier les citoyens dominicains à partir de données gouvernementales officielles. Elle est conçue pour simplifier vos processus KYC (Know Your Customer), prévenir la fraude et vous aider à respecter sans effort toutes les exigences réglementaires.

Nous avons conçu cette intégration pour les entreprises qui ont besoin d'un moyen rapide, sûr et automatisé de confirmer l'identité réelle de leurs utilisateurs, employés ou clients.

## Que valide cette API ?

Notre API se connecte directement aux registres officiels pour valider :

-   **Nom complet et numéro CIE** : prend en charge la *Cédula de Identidad y Electoral* (CIE).
-   **Correspondance d'identité** : confirme que le nom fourni correspond au numéro CIE.

En vérifiant ces informations, vous avez l'assurance que la personne à laquelle vous avez affaire est réelle et détient un document valide, ce qui réduit nettement le risque d'usurpation d'identité et de fraude.

## Référence de l'API

### Remarques

- `documentType` doit être `CIE`.

---

## Cas d'usage courants

-   **Fintech et banque** : vérifiez les identités instantanément lors de l'ouverture de comptes ou des demandes de prêt.
-   **E-commerce et livraison** : authentifiez les utilisateurs et les coursiers avant leur activation sur votre plateforme.
-   **RH et recrutement** : validez les documents des candidats dans votre processus d'embauche.
-   **Assurance et santé** : confirmez les identités avant d'émettre des polices ou de fournir des prestations médicales.

## Sources officielles et fiabilité

Nous nous connectons directement aux sources officielles du gouvernement dominicain pour vous fournir des informations vérifiées et à jour à la minute près.
Chaque requête est traitée dans le strict respect des normes de sécurité et de la réglementation.

## Principaux avantages

-   **Conformité automatisée** : simplifiez vos contrôles KYC pour prévenir la fraude sans gêner vos utilisateurs.
-   **Résultats instantanés** : traitez les vérifications en quelques secondes, idéal pour l'inscription numérique en temps réel.
-   **Données fiables** : appuyez-vous sur des données provenant directement des registres officiels.
-   **Intégration facile** : connectez-vous simplement via notre API REST ou utilisez nos SDK compatibles.

## Conformité et sécurité

Nous accordons la priorité à la sécurité de vos données. Verifik utilise un chiffrement avancé (HTTPS/TLS 1.3) et des normes strictes de gestion de la vie privée pour garantir la confidentialité.
Notre service est surveillé 24h/24 et 7j/7 et propose des contrôles d'accès par rôle pour protéger l'accès de votre équipe.

## À propos de Verifik

Verifik est une plateforme de référence pour la vérification d'identité, la conformité et la prévention de la fraude en Amérique latine.
Nos API automatisent les processus KYC, KYB, AML et de validation biométrique, en connectant les entreprises aux sources officielles en Colombie, au Mexique, au Pérou, au Chili, en Uruguay, en Argentine, au Brésil, en République dominicaine et au-delà.

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/do/cedula
```

- Paramètres de requête : `documentType`, `documentNumber`
