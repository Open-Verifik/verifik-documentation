# Vérification d'entreprises en Bolivie

> Validez des entreprises boliviennes avec l'API KYB de Verifik. Connectez-vous aux sources officielles et vérifiez les données d'entreprise en quelques secondes.
> Canonical docs: https://docs.verifik.co/verifik-fr/business-validation/bolivia/

### Endpoint

**GET** `https://api.verifik.co/v2/bo/company`

Recherchez une entreprise bolivienne avec documentType NIT et documentNumber. Renvoie les données d'enregistrement utiles au KYB, au contrôle des fournisseurs et à la conformité.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | `string` | Yes | — | Identifiant de l'entreprise. Example: `1234567`. |
| `documentType` | `string` | Yes | — | Type de document. Valeur autorisée : NIT. Values: `NIT`. |

### Example Query

```json
{
  "documentNumber": "1234567",
  "documentType": "NIT"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "businessName": "INETYF AUTOMATIZACION",
    "dateLastState": "",
    "documentNumber": "5287278014",
    "documentType": "NIT",
    "status": "ACTIVO"
  },
  "signature": {
    "dateTime": "October 10, 2025 10:47 AM",
    "message": "Certified by Verifik.co"
  },
  "id": "80NJ4"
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

L'API de vérification d'entreprises de Verifik vous aide à authentifier des entreprises boliviennes à partir de données publiques officielles. Elle est conçue pour simplifier vos processus KYB (Know Your Business), prévenir la fraude et vous aider à respecter facilement toutes les exigences réglementaires.

Nous avons conçu cette intégration pour les entreprises qui ont besoin d'un moyen rapide, sûr et automatisé de confirmer la légitimité de sociétés, partenaires ou fournisseurs.

## Que valide cette API ?

Notre API se connecte directement aux registres officiels pour valider :

-   **Raison sociale et numéro NIT** : prend en charge le *Número de Identificación Tributaria* (NIT).
-   **Informations sur l'entreprise** : renvoie le nom, le statut et les données d'enregistrement de l'entreprise.
-   **Correspondance de l'entreprise** : confirme que les informations de l'entreprise correspondent au numéro NIT.

En vérifiant ces informations, vous avez l'assurance que l'entreprise est légitime et dûment enregistrée, ce qui réduit nettement le risque de fraude et garantit la conformité.

## Référence de l'API

### Remarques

- Contactez le support pour obtenir tous les champs du jeu de données.

---

## Cas d'usage courants

-   **Intégration B2B** : vérifiez les entreprises instantanément lors de l'enregistrement de partenaires ou de fournisseurs.
-   **Services financiers** : authentifiez les entreprises avant d'ouvrir des comptes ou de traiter des transactions.
-   **Conformité et diligence raisonnable** : validez les informations des entreprises dans vos processus KYC/KYB.
-   **E-commerce et places de marché** : confirmez la légitimité des entreprises avant de les autoriser à vendre sur votre plateforme.

## Sources officielles et fiabilité

Nous nous connectons directement aux sources publiques officielles boliviennes pour vous fournir des informations vérifiées et à jour.
Chaque requête est traitée dans le strict respect des normes de sécurité et de la réglementation.

## Principaux avantages

-   **Conformité automatisée** : simplifiez vos contrôles KYB pour prévenir la fraude sans gêner vos partenaires commerciaux.
-   **Résultats instantanés** : traitez les vérifications en quelques secondes, idéal pour l'intégration d'entreprises en temps réel.
-   **Données fiables** : appuyez-vous sur des données provenant directement des registres officiels.
-   **Intégration facile** : connectez-vous simplement via notre API REST ou utilisez nos SDK compatibles.

## Conformité et sécurité

Nous accordons la priorité à la sécurité de vos données. Verifik utilise un chiffrement avancé (HTTPS/TLS 1.3) et des normes strictes de gestion de la vie privée pour garantir la confidentialité.
Notre service est surveillé 24h/24 et 7j/7 et propose des contrôles d'accès par rôle pour protéger l'accès de votre équipe.

## À propos de Verifik

Verifik est une plateforme de référence pour la vérification d'identité, la conformité et la prévention de la fraude en Amérique latine.
Nos API automatisent les processus KYC, KYB, AML et de validation biométrique, en connectant les entreprises aux sources officielles en Colombie, au Mexique, au Pérou, au Chili, en Uruguay, en Argentine, au Brésil, en Bolivie et au-delà.

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/bo/company
```

- Paramètres de requête : `documentNumber`, `documentType`
