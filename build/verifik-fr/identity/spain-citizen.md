# Vérification d'identité en Espagne

> Vérifier l'identité des personnes en Espagne avec l'API KYC Verifik (DNI/NIE).
> Canonical docs: https://docs.verifik.co/verifik-fr/identity/spain-citizen/

### Endpoint

**GET** `https://api.verifik.co/v2/es/cedula`

Vérifie l’identité d’une personne en Espagne auprès de sources officielles avec documentType (DNIES ou NIE), documentNumber (sans espaces) et expirationDate (JJ/MM/AAAA) pour DNIES et les NIE qui ne commencent pas par X, Y ou Z (comme les NIE commençant par M). Les NIE commençant par X, Y ou Z exigent supportNumber (C + 8 chiffres pour…

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | Type de document. Valeurs autorisées : DNIES, NIE. |
| `documentNumber` | `string` | Yes | — | Numéro de document sans espaces. Example: `123456789`. |
| `expirationDate` | `string` | Conditional | — | Date de validité au format JJ/MM/AAAA. Obligatoire pour DNIES et pour les NIE ne commençant pas par X, Y ou Z (p. ex. NIE en M). Refusée comme seule preuve pour les NIE commençant par X, Y ou Z. Example: `17/07/2024`. |
| `supportNumber` | `string` | Conditional | — | Obligatoire pour les NIE commençant par X, Y ou Z. Formats acceptés : C + 8 chiffres (certificat d'enregistrement UE) ou E + 8 chiffres (carte de séjour TIE). Un C ou E suivi de 1 à 7 chiffres est complété par des zéros après la lettre ; les espaces et tirets sont ignorés. |

### Example Query

```json
{
  "documentType": "DNIES",
  "documentNumber": "123456789",
  "expirationDate": "17/07/2024"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "documentType": "DNIES",
    "documentNumber": "123456789",
    "fullName": "Juan Pérez",
    "names": [
      "Juan",
      "Pérez"
    ]
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "January 16, 2024 3:44 PM"
  },
  "id": "ES001"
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
  "message": "supportNumber is required for NIE numbers starting with X, Y or Z. Use C followed by 8 digits for the EU registration certificate, or E followed by 8 digits for the TIE. expirationDate is not accepted as proof for this NIE type."
}
```

L'API de vérification d'identité de Verifik vous permet d'authentifier les citoyens et résidents espagnols à partir des données officielles du gouvernement. Elle est conçue pour fluidifier vos processus KYC (Know Your Customer), prévenir la fraude et vous assurer de respecter sans effort toutes les exigences réglementaires.

Nous avons construit cette intégration pour les entreprises qui ont besoin d'un moyen rapide, sécurisé et automatisé de confirmer la véritable identité de leurs utilisateurs, employés ou clients.

## Que valide cette API ?

Notre API se connecte directement aux registres officiels pour valider :

-   **Nom complet et numéro de document** : prend en charge le *Documento Nacional de Identidad* (DNI) et le *Número de Identidad de Extranjero* (NIE).
-   **Correspondance d'identité** : confirme que le nom fourni correspond au numéro de document.
-   **Vérification de la date d'expiration** : valide la date d'expiration du document.

En vérifiant ces éléments, vous pouvez avoir la certitude que la personne avec qui vous traitez existe et possède un document valide, ce qui réduit considérablement les risques d'usurpation d'identité et de fraude.

## Référence de l'API

### Remarques

- `expirationDate` doit respecter le format `JJ/MM/AAAA` et est obligatoire pour `DNIES` ainsi que pour les `NIE` ne commençant pas par `X`, `Y` ou `Z` (p. ex. NIE en `M`).
- Les `NIE` commençant par `X`, `Y` ou `Z` exigent `supportNumber` (`C` + 8 chiffres pour le certificat d'enregistrement UE, `E` + 8 chiffres pour le TIE). L'absence ou un format invalide renvoie une erreur `409` non facturée.

---

## Cas d'usage courants

-   **Fintech et banque** : vérifiez les identités instantanément lors d'une ouverture de compte ou d'une demande de prêt.
-   **E-commerce et livraison** : authentifiez les utilisateurs et coursiers avant qu'ils n'opèrent sur votre plateforme.
-   **RH et recrutement** : validez les documents des candidats dans le cadre de votre processus d'embauche.
-   **Assurance et santé** : confirmez les identités avant d'émettre des polices ou d'accorder des prestations médicales.

## Sources officielles et fiabilité

Nous nous connectons directement aux sources officielles du gouvernement espagnol afin de vous garantir des informations vérifiées et à jour.
Chaque requête est traitée dans le strict respect des normes de sécurité et de réglementation.

## Avantages clés

-   **Conformité automatisée** : simplifiez vos contrôles KYC pour prévenir la fraude sans ajouter de friction pour vos utilisateurs.
-   **Résultats instantanés** : traitez les vérifications en quelques secondes, idéal pour l'onboarding numérique en temps réel.
-   **Données fiables** : appuyez-vous sur des données issues directement des registres officiels.
-   **Intégration facile** : connectez-vous aisément via notre API REST ou utilisez nos SDK compatibles.

## Conformité et sécurité

Nous accordons la priorité à la sécurité de vos données. Verifik utilise un chiffrement avancé (HTTPS / TLS 1.3) et des normes strictes de gestion de la confidentialité pour garantir la confidentialité.
Notre service est surveillé 24h/24 et 7j/7 et offre des contrôles d'accès basés sur les rôles pour sécuriser l'accès de votre équipe.

## À propos de Verifik

Verifik est une plateforme leader pour la vérification d'identité, la conformité et la prévention de la fraude en Amérique latine et en Europe.
Nos API automatisent les processus KYC, KYB, AML et de validation biométrique, en connectant les entreprises à des sources de données officielles en Colombie, au Mexique, au Pérou, au Chili, en Uruguay, en Argentine, au Brésil, en Espagne et au-delà.

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/es/cedula
```

- Paramètres de requête : `documentType`, `documentNumber`, `expirationDate`, `supportNumber`
