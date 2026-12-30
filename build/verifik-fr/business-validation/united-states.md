# Vérification d'entreprises aux États-Unis

> Validez des entreprises américaines avec l'API KYB de Verifik. Connectez-vous aux sources officielles et vérifiez les données d'entreprise en quelques secondes.
> Canonical docs: https://docs.verifik.co/verifik-fr/business-validation/united-states/

### Endpoint

**GET** `https://api.verifik.co/v2/usa/company`

Recherchez une entreprise américaine par son nom complet ou partiel dans les données SEC EDGAR. Nom au catalogue : United States - United States Business Verification (usa_api_company). Envoyez le paramètre de requête requis business dans une requête GET. Prix catalogue : 0,30 $ par appel. Les plans avec abonnement peuvent être moins chers.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `business` | `string` | Yes | — | Nom complet ou partiel de l'entreprise. Example: `APPLE INC`. |

### Example Query

```json
{
  "business": "APPLE INC"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "addresses": {
      "mailing": {
        "street1": "ONE APPLE PARK WAY",
        "street2": null,
        "city": "CUPERTINO",
        "stateOrCountry": "CA",
        "zipCode": "95014",
        "stateOrCountryDescription": "CA",
        "isForeignLocation": 0,
        "foreignStateTerritory": null,
        "country": null,
        "countryCode": null
      },
      "business": {
        "street1": "ONE APPLE PARK WAY",
        "street2": null,
        "city": "CUPERTINO",
        "stateOrCountry": "CA",
        "zipCode": "95014",
        "stateOrCountryDescription": "CA",
        "isForeignLocation": null,
        "foreignStateTerritory": null,
        "country": null,
        "countryCode": null
      }
    },
    "categor": "Large accelerated filer",
    "cik": "0000320193",
    "description": "",
    "ein": "942404110",
    "entityType": "operating",
    "exchanges": [
      "Nasdaq"
    ],
    "fiscalYearEnd": "0927",
    "flags": "",
    "formerNames": [
      {
        "name": "APPLE INC",
        "from": "2007-01-10T05:00:00.000Z",
        "to": "2019-08-05T04:00:00.000Z"
      },
      {
        "name": "APPLE COMPUTER INC",
        "from": "1994-01-26T05:00:00.000Z",
        "to": "2007-01-04T05:00:00.000Z"
      },
      {
        "name": "APPLE COMPUTER INC/ FA",
        "from": "1997-07-28T04:00:00.000Z",
        "to": "1997-07-28T04:00:00.000Z"
      }
    ],
    "investorWebsite": "",
    "name": "Apple Inc.",
    "phone": "(408) 996-1010",
    "sic": "3571",
    "sicDescription": "Electronic Computers",
    "stateOfIncorporation": "CA",
    "stateOfIncorporationDescription": "CA",
    "tickers": [
      "AAPL"
    ],
    "website": "",
    "business": "APPLE INC"
  },
  "signature": {
    "dateTime": "October 10, 2025 5:45 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "N2A12"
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
  "message": "missing business\n"
}
```

#### 500

```json
{
  "code": "InternalServerError",
  "message": "Server error."
}
```

L'API de vérification d'entreprises de Verifik vous aide à authentifier des entreprises américaines à partir des données publiques officielles de SEC EDGAR. Elle est conçue pour simplifier vos processus KYB (Know Your Business), prévenir la fraude et vous aider à respecter facilement toutes les exigences réglementaires.

Nous avons conçu cette intégration pour les entreprises qui ont besoin d'un moyen rapide, sûr et automatisé de confirmer la légitimité de sociétés, partenaires ou fournisseurs.

## Que valide cette API ?

Notre API se connecte directement aux registres officiels SEC EDGAR pour valider :

-   **Nom et informations de l'entreprise** : permet de rechercher des entreprises américaines par leur nom.
-   **Informations sur l'entreprise** : renvoie le nom, le CIK, l'EIN, les adresses, le type d'entité, les bourses, les symboles boursiers, les codes SIC, etc.
-   **Correspondance de l'entreprise** : confirme que les informations de l'entreprise correspondent aux registres officiels de la SEC.

En vérifiant ces informations, vous avez l'assurance que l'entreprise est légitime et dûment enregistrée, ce qui réduit nettement le risque de fraude et garantit la conformité.

## Référence de l'API

### Remarques

- Utilisez des noms précis pour obtenir de meilleures correspondances ; les noms partiels sont acceptés, mais peuvent renvoyer plusieurs résultats.

---

## Cas d'usage courants

-   **Intégration B2B** : vérifiez les entreprises instantanément lors de l'enregistrement de partenaires ou de fournisseurs.
-   **Services financiers** : authentifiez les entreprises avant d'ouvrir des comptes ou de traiter des transactions.
-   **Conformité et diligence raisonnable** : validez les informations des entreprises dans vos processus KYC/KYB.
-   **E-commerce et places de marché** : confirmez la légitimité des entreprises avant de les autoriser à vendre sur votre plateforme.

## Sources officielles et fiabilité

Nous nous connectons directement aux sources officielles SEC EDGAR pour vous fournir des informations vérifiées et à jour.
Chaque requête est traitée dans le strict respect des normes de sécurité et de la réglementation.

## Principaux avantages

-   **Conformité automatisée** : simplifiez vos contrôles KYB pour prévenir la fraude sans gêner vos partenaires commerciaux.
-   **Résultats instantanés** : traitez les vérifications en quelques secondes, idéal pour l'intégration d'entreprises en temps réel.
-   **Données fiables** : appuyez-vous sur des données provenant directement des registres officiels de la SEC.
-   **Intégration facile** : connectez-vous simplement via notre API REST ou utilisez nos SDK compatibles.

## Conformité et sécurité

Nous accordons la priorité à la sécurité de vos données. Verifik utilise un chiffrement avancé (HTTPS/TLS 1.3) et des normes strictes de gestion de la vie privée pour garantir la confidentialité.
Notre service est surveillé 24h/24 et 7j/7 et propose des contrôles d'accès par rôle pour protéger l'accès de votre équipe.

## À propos de Verifik

Verifik est une plateforme de référence pour la vérification d'identité, la conformité et la prévention de la fraude en Amérique latine, en Amérique du Nord et au-delà.
Nos API automatisent les processus KYC, KYB, AML et de validation biométrique, en connectant les entreprises aux sources officielles en Colombie, au Mexique, au Pérou, au Chili, en Uruguay, en Argentine, au Brésil, aux États-Unis et au-delà.

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/usa/company
```

- Paramètres de requête : `business`
