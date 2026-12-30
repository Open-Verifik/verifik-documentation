# 🇨🇱 Chili — Vérification d'entreprise

> Consultation d'entreprise par RUT : raison sociale, activités et données officielles pour KYB.
> Canonical docs: https://docs.verifik.co/verifik-fr/business-validation/chilean/

### Endpoint

**GET** `https://api.verifik.co/v2/cl/company`

Recherchez les sociétés chiliennes par RUT : raison sociale, catégorie d'activité, secteur et lignes de service autorisées à partir des données officielles, pour le KYB et la diligence fournisseurs.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | Type de document. Valeur autorisée : RUT. |
| `documentNumber` | `string` | Yes | — | RUT de la société à interroger ; saisissez ce paramètre avec les points et tirets tels qu'établis par la documentation officielle. Example: `33516727409`. |

### Example Query

```json
{
  "documentType": "RUT",
  "documentNumber": "212957739"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "activities": "Contribuyente presenta Inicio de Actividades: SI",
    "currentEconomicActivities": [
      {
        "activity": "ELABORACION DE PRODUCTOS DE PANADERIA Y PASTELERIA",
        "code": "107100",
        "category": "Primera",
        "affectIVA": "Si",
        "date": "05-09-2014"
      },
      {
        "activity": "VENTA AL POR MENOR DE ALIMENTOS EN COMERCIOS ESPECIALIZADOS (ALMACENES",
        "code": "472101",
        "category": "Primera",
        "affectIVA": "Si",
        "date": "05-09-2014"
      }
    ],
    "documentNumber": "76409396",
    "documentType": "RUT",
    "fullRUT": "76409396-8",
    "name": "PANADERIA R&M SPA",
    "stampedDocuments": [],
    "startDate": "05-09-2014"
  },
  "signature": {
    "dateTime": "September 4, 2023 3:07 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "azbnj"
}
```

#### 404

```json
{
  "code": "NotFound",
  "message": "No existe contribuyente asociado a la CUIT ingresada"
}
```

#### 409

```json
{
  "code": "MissingParameter",
  "message": "missing documentType\n. missing documentNumber\n"
}
```

#### 409 (2)

```json
{
  "code": "MissingParameter",
  "message": "documentType must be one of: [RUT]"
}
```

#### 409 - Validation

```json
{
  "code": "MissingParameter",
  "message": "documentType must be one of: [RUT]"
}
```

L'API de vérification d'entreprise de Verifik vous permet d'authentifier les sociétés chiliennes à partir des données officielles du gouvernement. Elle est conçue pour fluidifier vos processus KYB (Know Your Business), prévenir la fraude et vous assurer de respecter sans effort toutes les exigences réglementaires.

Nous avons construit cette intégration pour les entreprises qui ont besoin d'un moyen rapide, sécurisé et automatisé de confirmer la légitimité de sociétés, partenaires ou fournisseurs.

Ce service vous permet d'obtenir les informations d'une société au Chili en fournissant son type et son numéro de document. La réponse retourne le nom de la société, sa catégorie d'activité, sa sous-catégorie et son activité, ainsi que la liste des services pour lesquels elle est habilitée à opérer.

## Que valide cette API ?

Notre API se connecte directement aux registres officiels pour valider :

-   **Nom de la société et numéro de RUT** : prend en charge le *Rol Único Tributario* (RUT).
-   **Informations sur l'entreprise** : retourne la raison sociale, les activités économiques, les catégories d'activité et les détails d'habilitation.
-   **Activités économiques** : fournit le détail des activités économiques avec codes, catégories, statut IVA et dates.
-   **Correspondance d'entreprise** : confirme que les informations correspondent au numéro de RUT.

En vérifiant ces éléments, vous pouvez avoir la certitude que la société avec laquelle vous traitez est légitime et dûment enregistrée, ce qui réduit considérablement les risques de fraude et garantit votre conformité.

## Cas d'usage courants

-   **Onboarding B2B** : vérifiez instantanément les sociétés lors de l'inscription d'un partenaire ou d'un fournisseur.
-   **Services financiers** : authentifiez les entreprises avant l'ouverture d'un compte ou le traitement de transactions.
-   **Conformité et diligence raisonnable** : validez les informations d'entreprise dans le cadre de vos flux KYC/KYB.
-   **E-commerce et places de marché** : confirmez la légitimité d'une société avant de l'autoriser à vendre sur votre plateforme.

## Sources officielles et fiabilité

Nous nous connectons directement aux sources officielles du gouvernement chilien afin de vous garantir des informations vérifiées et à jour.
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

Verifik est une plateforme leader pour la vérification d'identité, la conformité et la prévention de la fraude en Amérique latine.
Nos API automatisent les processus KYC, KYB, AML et de validation biométrique, en connectant les entreprises à des sources de données officielles en Colombie, au Mexique, au Pérou, au Chili, en Uruguay, en Argentine, au Brésil et au-delà.

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/cl/company
```

- Paramètres de requête : `documentType`, `documentNumber`
