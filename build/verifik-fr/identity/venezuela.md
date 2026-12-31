# Vérification d'identité au Venezuela

> Vérification d'identité nationale au Venezuela—cédula CCVE par numéro de document via GET /v2/ve/cedula pour KYC et lutte contre la fraude.
> Canonical docs: https://docs.verifik.co/verifik-fr/identity/venezuela/

### Endpoint

**GET** `https://api.verifik.co/v2/ve/cedula`

Cette route retourne les données d'identité des ressortissants vénézuéliens via la classe de document CCVE (*Cédula de Identidad*). Transmettez le numéro de cédula via documentNumber ; l'API résout l'enregistrement et retourne des champs de nom structurés pour le KYC, l'onboarding et les contrôles de fraude. Pour les résidents étranger…

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | `string` | Yes | — | Numéro de cédula nationale (CCVE). Les points et espaces sont retirés. N'envoyez pas documentType — cette route applique toujours CCVE. Example: `10000001`. |

### Example Query

```json
{
  "documentNumber": "10000001"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "arrayName": [
      "CARLA",
      "SARAI",
      "PULIDO",
      "RAMIREZ"
    ],
    "documentNumber": "30246051",
    "documentType": "CCVE",
    "firstName": "CARLA SARAI",
    "fullName": "CARLA SARAI PULIDO RAMIREZ",
    "lastName": "PULIDO RAMIREZ"
  },
  "signature": {
    "dateTime": "November 13, 2025 3:52 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "OHZC9"
}
```

#### 200 (avec champs optionnels)

```json
{
  "data": {
    "arrayName": [
      "NEIVIS",
      "JOSEFINA",
      "PEREZ",
      "VARGAS"
    ],
    "birthDate": "1998-03-01",
    "documentNumber": "28055196",
    "documentType": "CCVE",
    "firstName": "NEIVIS JOSEFINA",
    "fullName": "NEIVIS JOSEFINA PEREZ VARGAS",
    "gender": "FEMENINO",
    "lastName": "PEREZ VARGAS"
  },
  "signature": {
    "dateTime": "November 13, 2025 8:12 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "GGLIK"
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

L'API de vérification d'identité de Verifik vous permet d'authentifier les citoyens vénézuéliens à partir des données officielles du gouvernement. Elle est conçue pour fluidifier vos processus KYC (Know Your Customer), prévenir la fraude et vous assurer de respecter sans effort toutes les exigences réglementaires.

Nous avons construit cette intégration pour les entreprises qui ont besoin d'un moyen rapide, sécurisé et automatisé de confirmer la véritable identité de leurs utilisateurs, employés ou clients.

## Que valide cette API ?

Notre API se connecte directement aux registres officiels pour valider :

-   **Nom complet et numéro de document** : prend en charge les pièces d'identité vénézuéliennes (CCVE).
-   **Correspondance d'identité** : confirme que le nom fourni correspond au numéro de document.
-   **Données personnelles facultatives** : peuvent inclure la date de naissance, le sexe et l'état civil lorsqu'elles sont disponibles.

En vérifiant ces éléments, vous pouvez avoir la certitude que la personne avec qui vous traitez existe et possède un document valide, ce qui réduit considérablement les risques d'usurpation d'identité et de fraude.

## Référence de l'API

### Remarques

- `documentNumber` est requis. Les points et espaces sont retirés. N'envoyez pas `documentType`.
- La réponse inclut les champs de nom (`arrayName`, `firstName`, `lastName`, `fullName`). `birthDate`, `gender` et `maritalStatus` apparaissent lorsqu'ils sont disponibles.
- Sandbox : `10000001`–`10000010` sont stables. `90040401` renvoie 404. `90050001` renvoie 500.
- Si le service est temporairement indisponible, l'API renvoie `409` avec `code: "Endpoint_out_of_service"`.

---

## Cas d'usage courants

-   **Fintech et banque** : vérifiez les identités instantanément lors d'une ouverture de compte ou d'une demande de prêt.
-   **E-commerce et livraison** : authentifiez les utilisateurs et coursiers avant qu'ils n'opèrent sur votre plateforme.
-   **RH et recrutement** : validez les documents des candidats dans le cadre de votre processus d'embauche.
-   **Assurance et santé** : confirmez les identités avant d'émettre des polices ou d'accorder des prestations médicales.

## Fiabilité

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
Nos API automatisent les processus KYC, KYB, AML et de validation biométrique, en connectant les entreprises à des sources de données officielles en Colombie, au Mexique, au Pérou, au Chili, en Uruguay, en Argentine, au Brésil, au Venezuela et au-delà.

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/ve/cedula
```

- Paramètres de requête : `documentNumber`
