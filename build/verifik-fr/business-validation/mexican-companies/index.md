# Vérification d'entreprise au Mexique

> Validez les entreprises mexicaines avec l'API KYB Verifik et les sources officielles.
> Canonical docs: https://docs.verifik.co/verifik-fr/business-validation/mexican-companies/

L'API de vérification d'entreprise de Verifik vous permet d'authentifier les sociétés mexicaines à partir des données officielles du gouvernement. Elle est conçue pour fluidifier vos processus KYB (Know Your Business), prévenir la fraude et vous assurer de respecter sans effort toutes les exigences réglementaires.

Nous avons construit cette intégration pour les entreprises qui ont besoin d'un moyen rapide, sécurisé et automatisé de confirmer la légitimité de sociétés, partenaires ou fournisseurs.

## Que valide cette API ?

Notre API se connecte directement aux registres officiels pour valider :

-   **Nom et numéro FME** : prend en charge le *Folio Mercantil Electrónico* (FME).
-   **Informations sur l'entreprise** : retourne la raison sociale, la ville et les détails d'enregistrement.
-   **Correspondance d'entreprise** : confirme que les informations correspondent au numéro FME.

En vérifiant ces éléments, vous pouvez avoir la certitude que la société avec laquelle vous traitez est légitime et dûment enregistrée, ce qui réduit considérablement les risques de fraude et garantit votre conformité.

## Référence de l'API

### Endpoint

```
https://api.verifik.co/v2/mx/company
```

Cet endpoint recherche une entité juridique mexicaine via son identifiant **FME** (*Folio Mercantil Electrónico*). Utilisez la méthode GET avec `documentType=FME` et `documentNumber` pour récupérer les détails d'enregistrement officiels — raison sociale et ville — issus des sources du registre du commerce.

### En-têtes (Headers)

| Nom            | Valeur              |
| -------------- | ------------------- |
| Content-Type   | `application/json`  |
| Authorization  | `Bearer <token>`    |

### Paramètres

| Nom              | Type   | Requis  | Description                                            |
| ---------------- | ------ | ------- | ------------------------------------------------------ |
| `documentType`   | string | **Oui** | Type de document. Valeur autorisée : `FME`.            |
| `documentNumber` | string | **Oui** | Identifiant FME (ex. : `N-2021007002`).                |

### Requête (Request)

#### Node.js

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v2/mx/company", {
  params: { documentType: "FME", documentNumber: "N-2021007002" },
  headers: { Accept: "application/json", Authorization: `Bearer ${process.env.VERIFIK_TOKEN}` },
});
console.log(data);
```

#### Python

```python
import os, requests

url = "https://api.verifik.co/v2/mx/company"
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
params = {"documentType": "FME", "documentNumber": "N-2021007002"}
r = requests.get(url, headers=headers, params=params)
print(r.json())
```

### Réponse (Response)

#### 200

```json
{
  "data": {
    "business": "AMASIJO INSUMOS",
    "city": "CHIHUAHUA",
    "detail": {
      "acts": [
        {
          "act": "Constitución de Sociedad por Acciones Simplificada",
          "documentNumber": "",
          "entryDate": "09/02/2021",
          "modality": "Inscripción vía web inmediata",
          "nci": "202100022232",
          "preCodedForm": "M47 - Constitución de Sociedad por Acciones Simplificada",
          "registrationDate": "09/02/2021"
        }
      ],
      "businessLine": "",
      "companyDuration": "INDEFINIDA",
      "corporatePurpose": "Comercio al por mayor de pan y pasteles y otros productos de panadería",
      "curp": "",
      "federalEntity": "Chihuahua",
      "fme": "N-2021007002",
      "fmeStatus": "Open",
      "legalName": "AMASIJO INSUMOS",
      "legalRegime": "Sociedad por Acciones Simplificada",
      "mainPartner": "LYDIA ESPARZA VARELA",
      "municipality": "Chihuahua",
      "nationality": "Mexican",
      "personType": "Legal entity",
      "registrationBackground": "",
      "registrationDate": "09/02/2021",
      "registrationOffice": "Chihuahua",
      "rfc": "",
      "socialAddress": "COLEGIO SAN MARCOS  1631,  , MISIONES UNIVERSIDAD, CHIHUAHUA, C. P. 31124"
    },
    "documentNumber": "N-2021007002",
    "documentType": "FME"
  },
  "signature": {
    "dateTime": "June 2, 2026 5:11 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "DG5PL"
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
  "message": "documentType must be one of: [FME]"
}
```
```json
{
  "code": "MissingParameter",
  "message": "missing documentNumber\n"
}
```
```json
{
  "code": "MissingParameter",
  "message": "missing documentType\n"
}
```

#### 500

```json
{
  "code": "InternalServerError",
  "message": "Server error."
}
```

### Notes

- `documentNumber` doit correspondre à un enregistrement FME existant.

---

## Cas d'usage courants

-   **Onboarding B2B** : vérifiez instantanément les sociétés lors de l'inscription d'un partenaire ou d'un fournisseur.
-   **Services financiers** : authentifiez les entreprises avant l'ouverture d'un compte ou le traitement de transactions.
-   **Conformité et diligence raisonnable** : validez les informations d'entreprise dans le cadre de vos flux KYC/KYB.
-   **E-commerce et places de marché** : confirmez la légitimité d'une société avant de l'autoriser à vendre sur votre plateforme.

## Sources officielles et fiabilité

Nous nous connectons directement aux sources officielles du gouvernement mexicain afin de vous garantir des informations vérifiées et à jour.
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
