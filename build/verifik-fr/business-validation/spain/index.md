# Vérification d'entreprise en Espagne

> Vérifier les entreprises en Espagne avec l'API KYB Verifik (CIF/NIF).
> Canonical docs: https://docs.verifik.co/verifik-fr/business-validation/spain/

### Endpoint

**GET** `https://api.verifik.co/v2/es/company`

Interroge une personne morale espagnole avec documentType (CIF ou NIF) et documentNumber (identifiant fiscal). Retourne des champs orientés registre pour le KYB, la due diligence fournisseurs et la conformité.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | Type de document (CIF ou NIF). |
| `documentNumber` | `string` | Yes | — | Identifiant de la société. Example: `33011826`. |

### Example Query

```json
{
  "documentType": "CIF",
  "documentNumber": "33011826"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "address": "C/ MATEMATICO PEDRAYES, 23 33005, OVIEDO, ASTURIAS",
    "businessName": "SERESCO SA.",
    "cnae": "6209 Otros servicios relacionados con las tecnologías de la información y la informática",
    "constitutionDate": "",
    "documentNumber": "33011826",
    "documentType": "CIF",
    "legalForm": "SOCIEDAD ANONIMA",
    "phone": "985235364",
    "sic": "7379 Servicios relacionados con computación SC",
    "socialObject": ""
  },
  "signature": {
    "dateTime": "May 18, 2026 10:30 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "BC529"
}
```

#### 400

```json
{
  "code": "MissingParameter",
  "message": "documentType must be one of: [NIF,CIF]"
}
```

#### 404

```json
{
  "code": "NotFound",
  "message": "Record not found."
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

L'API de vérification d'entreprise de Verifik vous permet d'authentifier les sociétés espagnoles à partir des données officielles du gouvernement. Elle est conçue pour fluidifier vos processus KYB (Know Your Business), prévenir la fraude et vous assurer de respecter sans effort toutes les exigences réglementaires.

Nous avons construit cette intégration pour les entreprises qui ont besoin d'un moyen rapide, sécurisé et automatisé de confirmer la légitimité de sociétés, partenaires ou fournisseurs.

## Que valide cette API ?

Notre API se connecte directement aux registres officiels pour valider :

-   **Nom et identifiant de la société** : prend en charge les identifiants espagnols (CIF/NIF).
-   **Informations sur l'entreprise** : retourne la raison sociale et le statut.
-   **Correspondance d'entreprise** : confirme que les informations correspondent à l'identifiant.

En vérifiant ces éléments, vous pouvez avoir la certitude que la société avec laquelle vous traitez est légitime et dûment enregistrée, ce qui réduit considérablement les risques de fraude et garantit votre conformité.

## Référence de l'API

### Remarques

- Contactez le support pour la liste complète des champs disponibles dans le jeu de données.

---

## Cas d'usage courants

-   **Onboarding B2B** : vérifiez instantanément les sociétés lors de l'inscription d'un partenaire ou d'un fournisseur.
-   **Services financiers** : authentifiez les entreprises avant l'ouverture d'un compte ou le traitement de transactions.
-   **Conformité et diligence raisonnable** : validez les informations d'entreprise dans le cadre de vos flux KYC/KYB.
-   **E-commerce et places de marché** : confirmez la légitimité d'une société avant de l'autoriser à vendre sur votre plateforme.

## Sources officielles et fiabilité

Nous nous connectons directement aux sources officielles du gouvernement espagnol afin de vous garantir des informations vérifiées et à jour.
Chaque requête est traitée dans le strict respect des normes de sécurité et de réglementation.

## Avantages clés

-   **Conformité automatisée** : simplifiez vos contrôles KYB pour prévenir la fraude sans ajouter de friction à vos partenaires.
-   **Résultats instantanés** : traitez les vérifications en quelques secondes, idéal pour l'onboarding en temps réel.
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
GET https://api.verifik.co/v2/es/company
```

- Paramètres de requête : `documentType`, `documentNumber`
