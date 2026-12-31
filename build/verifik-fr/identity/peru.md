# Vérification d'identité au Pérou

> Vérification d'identité au Pérou par DNI (v3/pe/cedula).
> Canonical docs: https://docs.verifik.co/verifik-fr/identity/peru/

### Endpoint

**GET** `https://api.verifik.co/v3/pe/cedula`

Contrôle standard du DNI péruvien (v3) via des sources officielles dérivées du RENIEC : valide le numéro de document et renvoie les champs d’identité principaux. Utilisez documentType=DNI et un documentNumber à 8 chiffres. Les champs d'adresse sont department (département ou région), province (province), district (district) et homeDistrict (même valeur que district).…

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | Type de document. Valeur autorisée : DNI. |
| `documentNumber` | `string` | Yes | — | Numéro de document de la personne à interroger. Example: `1234567`. |

### Example Query

```json
{
  "documentType": "DNI",
  "documentNumber": "1234567"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "address": "CARACALLA",
    "arrayName": [
      "FELIPE",
      "TRUJILLO",
      "HERNANDEZ"
    ],
    "civilStatus": "SOLTERO",
    "dateOfBirth": "19-12-1995",
    "documentNumber": "71647369",
    "documentType": "DNI",
    "firstName": "FELIPE",
    "fullName": "FELIPE TRUJILLO HERNANDEZ",
    "lastName": "TRUJILLO HERNANDEZ",
    "sex": "M",
    "ubigeoReniec": "070101",
    "verificationDigit": "2",
    "department": "CALLAO",
    "province": "CALLAO",
    "district": "CALLAO",
    "homeDistrict": "CALLAO"
  },
  "signature": {
    "dateTime": "April 16, 2025 2:43 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "FHBCC"
}
```

#### 404

```json
{
  "code": "NotFound",
  "message": "Record not found."
}
```

#### 409 - documentNumber manquant

```json
{
  "code": "MissingParameter",
  "message": "missing documentNumber\n"
}
```

#### 409 - Longueur documentNumber invalide

```json
{
  "code": "MissingParameter",
  "message": "documentNumber maximum length: 8\n"
}
```

L'API de vérification d'identité de Verifik vous permet d'authentifier les citoyens péruviens à partir du Document national d'identité (DNI). Elle est conçue pour fluidifier vos processus KYC (Know Your Customer), prévenir la fraude et vous assurer de respecter sans effort toutes les exigences réglementaires.

Nous avons construit cette intégration pour les entreprises qui ont besoin d'un moyen rapide, sécurisé et automatisé de confirmer la véritable identité de leurs utilisateurs, employés ou clients.

## Que valide cette API ?

Notre API se connecte directement aux registres officiels pour valider :

-   **Nom complet et DNI** : prend en charge le *Documento Nacional de Identidad* (DNI).
-   **Données personnelles** : retourne la date de naissance, le sexe, l'état civil et l'adresse (`department`, `province`, `district` et `homeDistrict`).
-   **Correspondance d'identité** : confirme que le nom fourni correspond au numéro DNI.

En vérifiant ces éléments, vous pouvez avoir la certitude que la personne avec qui vous traitez existe et possède un document valide, ce qui réduit considérablement les risques d'usurpation d'identité et de fraude.

## Référence de l'API

### Champs de la réponse

| Champ | Valeur typique | Remarques |
| ----- | -------------- | ----- |
| `department` | Chaîne, par exemple `CALLAO` ou `ANCASH` | Département ou région. |
| `province` | Chaîne, par exemple `CALLAO` ou `HUAYLAS` | Province. |
| `district` | Chaîne, par exemple `CALLAO` ou `CARAZ` | District. |
| `homeDistrict` | Même valeur que `district` | District. Sur cet endpoint, il a la même valeur que `district`. |
| `address` | Chaîne | Rue ou localité. |

`area` n'est pas renvoyé.

---

## Cas d'usage courants

-   **Fintech et banque** : vérifiez les identités instantanément lors d'une ouverture de compte ou d'une demande de prêt.
-   **E-commerce et livraison** : authentifiez les utilisateurs et coursiers avant qu'ils n'opèrent sur votre plateforme.
-   **RH et recrutement** : validez les documents des candidats dans le cadre de votre processus d'embauche.
-   **Assurance et santé** : confirmez les identités avant d'émettre des polices ou d'accorder des prestations médicales.

## Sources officielles et fiabilité

Nous nous connectons directement à des sources officielles dérivées du RENIEC afin de vous garantir des informations vérifiées et à jour.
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
GET https://api.verifik.co/v3/pe/cedula
```

- Paramètres de requête : `documentType`, `documentNumber`
