# Vérification d'entreprise au Panama

> Vérifier les entreprises au Panama avec l'API KYB Verifik (RUC et chiffre clé).
> Canonical docs: https://docs.verifik.co/verifik-fr/business-validation/panama/

### Endpoint

**GET** `https://api.verifik.co/v2/pa/company`

Interrogez le registre RUC (*Registro Único de Contribuyente*) du Panama. Transmettez documentType (RUC), le documentNumber de la société et le dv (chiffre clé). Les usages courants incluent le KYB, l'onboarding des fournisseurs et les revues de conformité lorsque vous avez besoin, en une seule réponse HTTPS, de la raison sociale, du s…

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | Type de document. Valeur autorisée : RUC. |
| `documentNumber` | `string` | Yes | — | Identifiant de la société. Example: `155703400-2-2021`. |
| `dv` | `string` | Yes | — | Chiffre clé (DV). Example: `39`. |

### Example Query

```json
{
  "documentType": "RUC",
  "documentNumber": "155703400-2-2021",
  "dv": "39"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "address": "PROVINCIA PANAMÁ",
    "businessName": "MATA ENTERPRISES, S.A.",
    "capital": "1,000.00",
    "currencyType": "Dólares americanos",
    "currentStatus": "DISUELTO",
    "documentNumber": "155703400-2-2021",
    "documentType": "RUC",
    "dv": "39",
    "folioOrFincaOrFicha": "(MERCANTIL) Folio Nº 126965 (S)",
    "idFolio": "1183912",
    "organizationType": "SOCIEDAD ANONIMA",
    "recordType": "Mercantil",
    "registrationDate": "13/03/1984",
    "representatives": {
      "director": "ABDIEL NU#EZ",
      "president": "JOSE ALBERTO RUIZ",
      "representative": "EL PRESIDENTE, EN SU AUSENCIA EL TESORERO O EL SECRETARIO.",
      "residentAgent": "JURGEN MOSSACK",
      "secretary": "LETICIA MONTOYA",
      "subscriber": "DIVA ARGELIS PATINO DE DONADO",
      "secretarioAsistente": "ABDIEL NU#EZ",
      "tesoreroAsistente": "CORNELIO MCKAY",
      "treasurer": "FRANCIS PEREZ",
      "vicePresident": "ABDIEL NU#EZ"
    },
    "status": "",
    "validity": "PERPETUA"
  },
  "signature": {
    "dateTime": "October 10, 2025 5:25 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "1SPK4"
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
  "message": "documentType must be one of: [RUC]"
}
```

#### 409 (2)

```json
{
  "code": "MissingParameter",
  "message": "missing documentNumber\n"
}
```

#### 409 (3)

```json
{
  "code": "MissingParameter",
  "message": "missing documentType\n"
}
```

L'API de vérification d'entreprise de Verifik vous permet d'authentifier les sociétés panaméennes à partir des données officielles du gouvernement. Elle est conçue pour fluidifier vos processus KYB (Know Your Business), prévenir la fraude et vous assurer de respecter sans effort toutes les exigences réglementaires.

Nous avons construit cette intégration pour les entreprises qui ont besoin d'un moyen rapide, sécurisé et automatisé de confirmer la légitimité de sociétés, partenaires ou fournisseurs.

## Que valide cette API ?

Notre API se connecte directement aux registres officiels pour valider :

-   **Nom et numéro RUC** : prend en charge le *Registro Único de Contribuyente* (RUC).
-   **Informations sur l'entreprise** : retourne la raison sociale, l'adresse, le capital, le type d'organisation, la date d'enregistrement et les représentants.
-   **Statut de la société** : indique le statut actuel, la durée de validité et les détails d'enregistrement.
-   **Correspondance d'entreprise** : confirme que les informations correspondent au numéro RUC.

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

Nous nous connectons directement aux sources officielles du gouvernement panaméen afin de vous garantir des informations vérifiées et à jour.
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
Nos API automatisent les processus KYC, KYB, AML et de validation biométrique, en connectant les entreprises à des sources de données officielles en Colombie, au Mexique, au Pérou, au Chili, en Uruguay, en Argentine, au Brésil, au Panama et au-delà.

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/pa/company
```

- Paramètres de requête : `documentType`, `documentNumber`, `dv`
