# Vérification d'identité au Costa Rica

> Vérification de cédula nationale (CCCR) au Costa Rica via GET /v2/cr/cedula pour KYC et lutte contre la fraude.
> Canonical docs: https://docs.verifik.co/verifik-fr/identity/costa-rica/

### Endpoint

**GET** `https://api.verifik.co/v2/cr/cedula`

Cet endpoint vérifie la CCCR (*Cédula de Identidad Costarricense*) auprès des sources officielles. Transmettez documentType valant CCCR et le documentNumber (numéro de cédula sans espaces) sur une requête GET ; la réponse retourne des champs de nom structurés pour le KYC, l'onboarding et les contrôles de fraude.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | Type de document. Valeur autorisée : CCCR. |
| `documentNumber` | `string` | Yes | — | Numéro de cédula sans espaces. Example: `010000001`. |

### Example Query

```json
{
  "documentType": "CCCR",
  "documentNumber": "010000001"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "documentType": "CCCR",
    "documentNumber": "010000001",
    "firstName": "MARIA ELENA",
    "lastName": "LOPEZ GARCIA",
    "fullName": "MARIA ELENA LOPEZ GARCIA"
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "July 27, 2026 3:00 PM"
  }
}
```

#### 200 (Renouvellement requis)

```json
{
  "data": {
    "documentType": "CCCR",
    "documentNumber": "020000002",
    "status": "requires_renewal",
    "expired": true,
    "message": {
      "es": "La fecha de vencimiento de su última solicitud, es menor a doce meses, por lo que debe renovar su documento en las oficinas del TSE",
      "en": "The expiration date on file for this citizen's last request is less than twelve months away, so the document must be renewed in person at a TSE office."
    }
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "July 27, 2026 3:00 PM"
  }
}
```

#### 400

```json
{
  "message": "Invalid document number",
  "code": "INVALID_DOCUMENT"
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

L'API de vérification d'identité de Verifik vous permet d'authentifier les citoyens costariciens à partir des données officielles du gouvernement. Elle est conçue pour fluidifier vos processus KYC (Know Your Customer), prévenir la fraude et vous assurer de respecter sans effort toutes les exigences réglementaires.

Nous avons construit cette intégration pour les entreprises qui ont besoin d'un moyen rapide, sécurisé et automatisé de confirmer la véritable identité de leurs utilisateurs, employés ou clients.

## Que valide cette API ?

Notre API se connecte directement aux registres officiels pour valider :

-   **Nom complet et numéro CCCR** : prend en charge la *Cédula de Identidad Costarricense* (CCCR).
-   **Correspondance d'identité** : confirme que le nom fourni correspond au numéro CCCR.

En vérifiant ces éléments, vous pouvez avoir la certitude que la personne avec qui vous traitez existe et possède un document valide, ce qui réduit considérablement les risques d'usurpation d'identité et de fraude.

## Référence de l'API

### Remarques

- Transmettez le numéro sans espaces ni points.
- Une cédula qui n'est pas éligible à la réimpression en ligne selon les règles de renouvellement du TSE est quand même renvoyée avec succès (`200`) avec `status: "requires_renewal"` et `expired: true`, plutôt qu'une erreur. L'objet `message` bilingue (`es`/`en`) explique que le citoyen doit renouveler le document en personne dans un bureau du TSE.

---

## Cas d'usage courants

-   **Fintech et banque** : vérifiez les identités instantanément lors d'une ouverture de compte ou d'une demande de prêt.
-   **E-commerce et livraison** : authentifiez les utilisateurs et coursiers avant qu'ils n'opèrent sur votre plateforme.
-   **RH et recrutement** : validez les documents des candidats dans le cadre de votre processus d'embauche.
-   **Assurance et santé** : confirmez les identités avant d'émettre des polices ou d'accorder des prestations médicales.

## Sources officielles et fiabilité

Nous nous connectons directement aux sources officielles du gouvernement costaricien afin de vous garantir des informations vérifiées et à jour.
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
Nos API automatisent les processus KYC, KYB, AML et de validation biométrique, en connectant les entreprises à des sources de données officielles en Colombie, au Mexique, au Pérou, au Chili, en Uruguay, en Argentine, au Brésil, au Costa Rica et au-delà.

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/cr/cedula
```

- Paramètres de requête : `documentType`, `documentNumber`
