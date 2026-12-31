# Vérification du permis de conduire au Canada

> Validez les permis de conduire canadiens (Ontario) avec l'API KYC Verifik.
> Canonical docs: https://docs.verifik.co/verifik-fr/identity/canada/

### Endpoint

**GET** `https://api.verifik.co/v2/ca/ontario/driver-license`

Le service Permis de conduire de l'Ontario vous permet d'obtenir rapidement les informations essentielles concernant un permis délivré dans la province de l'Ontario, au Canada. En fournissant le numéro de document, vous pouvez accéder au statut du permis et au numéro de vérification associé.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | `string` | Yes | — | Permis de conduire à interroger ; les données doivent être saisies exactement telles qu'elles figurent sur le document. Example: `S123456789123456`. |

### Example Query

```json
{
  "documentNumber": "S123456789123456"
}
```

### Sample Responses

#### 200 - Ontario

```json
{
  "data": {
    "documentNumber": "S123456789123456",
    "licenceStatus": "Valid",
    "verificationNumber": "123V5"
  },
  "signature": {
    "dateTime": "March 12, 2024 3:47 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "8X9FD"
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

L'API de vérification du permis de conduire de Verifik vous permet d'authentifier les permis canadiens à partir des données officielles du gouvernement. Elle est conçue pour fluidifier vos processus KYC (Know Your Customer), prévenir la fraude et vous assurer de respecter sans effort toutes les exigences réglementaires.

Nous avons construit cette intégration pour les entreprises qui ont besoin d'un moyen rapide, sécurisé et automatisé de confirmer la validité des permis de conduire délivrés en Ontario.

## Que valide cette API ?

Notre API se connecte directement aux registres officiels pour valider :

-   **Numéro du permis de conduire** : confirme l'authenticité du numéro de permis.
-   **Statut du permis** : confirme si le permis est actuellement valide.

En vérifiant ces éléments, vous pouvez avoir la certitude que le permis est authentique et valide, ce qui réduit considérablement les risques de fraude.

Les services de validation d'identité au Canada incluent la vérification du permis de conduire pour l'Ontario. Ce service vous permet de confirmer l'authenticité et la validité des permis délivrés en Ontario.

## Provinces prises en charge

| Province | Endpoint | Description |
|----------|----------|-------------|
| **Ontario** | `/v2/ca/ontario/driver-license` | Vérifiez les permis de l'Ontario avec le numéro de document. |

## Permis de conduire — Ontario

## Cas d'usage courants

-   **Fintech et banque** : vérifiez les permis de conduire instantanément lors d'une ouverture de compte ou d'une demande de prêt.
-   **VTC et livraison** : authentifiez les conducteurs avant qu'ils n'opèrent sur votre plateforme.
-   **RH et recrutement** : validez les habilitations de conduite dans le cadre de votre processus d'embauche.
-   **Assurance et automobile** : confirmez la validité d'un permis avant d'émettre une police ou de traiter un sinistre.

## Sources officielles et fiabilité

Nous nous connectons directement au système officiel de délivrance de permis de l'Ontario afin de vous garantir des informations vérifiées et à jour.
Chaque requête est traitée dans le strict respect des normes de sécurité et de réglementation.

## Avantages clés

-   **Conformité automatisée** : simplifiez vos contrôles pour prévenir la fraude sans ajouter de friction pour vos utilisateurs.
-   **Résultats instantanés** : traitez les vérifications en quelques secondes, idéal pour l'onboarding numérique en temps réel.
-   **Données fiables** : appuyez-vous sur des données issues directement des registres provinciaux officiels.
-   **Intégration facile** : connectez-vous aisément via notre API REST ou utilisez nos SDK compatibles.

## Conformité et sécurité

Nous accordons la priorité à la sécurité de vos données. Verifik utilise un chiffrement avancé (HTTPS / TLS 1.3) et des normes strictes de gestion de la confidentialité pour garantir la confidentialité.
Notre service est surveillé 24h/24 et 7j/7 et offre des contrôles d'accès basés sur les rôles pour sécuriser l'accès de votre équipe.

## À propos de Verifik

Verifik est une plateforme leader pour la vérification d'identité, la conformité et la prévention de la fraude en Amérique latine et en Amérique du Nord.
Nos API automatisent les processus KYC, KYB, AML et de validation biométrique, en connectant les entreprises à des sources de données officielles en Colombie, au Mexique, au Pérou, au Chili, en Uruguay, en Argentine, au Brésil, au Canada et au-delà.

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/ca/ontario/driver-license
```

- Paramètres de requête : `documentNumber`
