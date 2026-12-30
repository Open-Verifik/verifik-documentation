# Vérification d'identité au Chili

> Vérifiez le RUN/RUT chilien : nom et identité auprès du registre civil officiel pour KYC et conformité.
> Canonical docs: https://docs.verifik.co/verifik-fr/identity/chile/

### Endpoint

**GET** `https://api.verifik.co/v2/cl/cedula`

Vérifiez la pièce d'identité nationale chilienne (RUN/RUT) : confirmez le nom et les champs d'identité contre les sources officielles du registre civil pour le KYC, l'onboarding et la prévention de la fraude.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | Valeur autorisée : RUN. |
| `documentNumber` | `string` | Yes | — | Valeur du RUN sans espaces ni séparateurs. Example: `212957739`. |

### Example Query

```json
{
  "documentType": "RUN",
  "documentNumber": "212957739"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "documentType": "RUN",
    "documentNumber": "212957739",
    "firstName": "Carlos",
    "lastName": "Rodríguez",
    "fullName": "Carlos Rodríguez"
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "January 16, 2024 3:44 PM"
  },
  "id": "CL001"
}
```

#### 400

```json
{
  "message": "Invalid RUN number",
  "code": "INVALID_RUN"
}
```

L'API de vérification d'identité de Verifik vous permet d'authentifier les citoyens chiliens à partir du Rôle Unique National (RUN). Elle est conçue pour fluidifier vos processus KYC (Know Your Customer), prévenir la fraude et vous assurer de respecter sans effort toutes les exigences réglementaires.

Nous avons construit cette intégration pour les entreprises qui ont besoin d'un moyen rapide, sécurisé et automatisé de confirmer la véritable identité de leurs utilisateurs, employés ou clients.

## Que valide cette API ?

Notre API se connecte directement aux registres officiels pour valider :

-   **Nom complet et RUN** : prend en charge le *Rol Único Nacional* (RUN).
-   **Correspondance d'identité** : confirme que le nom fourni correspond au numéro RUN.

En vérifiant ces éléments, vous pouvez avoir la certitude que la personne avec qui vous traitez existe et possède un document valide, ce qui réduit considérablement les risques d'usurpation d'identité et de fraude.

## Référence de l'API

### Remarques

-   Transmettez le RUN sans espaces ni séparateurs.

---

## Cas d'usage courants

-   **Fintech et banque** : vérifiez les identités instantanément lors d'une ouverture de compte ou d'une demande de prêt.
-   **E-commerce et livraison** : authentifiez les utilisateurs et les coursiers avant qu'ils n'opèrent sur votre plateforme.
-   **RH et recrutement** : validez les documents des candidats dans le cadre de votre processus d'embauche.
-   **Assurance et santé** : confirmez les identités avant d'émettre des polices ou d'accorder des prestations médicales.

## Sources officielles et fiabilité

Nous nous connectons directement aux sources officielles du gouvernement chilien (Registro Civil) afin de vous garantir des informations vérifiées et à jour.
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

Verifik est une plateforme leader pour la vérification d'identité, la conformité et la prévention de la fraude en Amérique latine.
Nos API automatisent les processus KYC, KYB, AML et de validation biométrique, en connectant les entreprises à des sources de données officielles en Colombie, au Mexique, au Pérou, au Chili, en Uruguay, en Argentine et au-delà.

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/cl/cedula
```

- Paramètres de requête : `documentType`, `documentNumber`
