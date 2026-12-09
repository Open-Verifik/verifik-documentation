# Vérification d'entreprise en Argentine

> Validez les entreprises argentines avec l'API KYB de Verifik. Connectez-vous aux sources officielles et vérifiez les données en quelques secondes.
> Canonical docs: https://docs.verifik.co/verifik-fr/business-validation/argentina/

L'API de vérification d'entreprise de Verifik vous permet d'authentifier les sociétés argentines à partir de données gouvernementales officielles. Elle est conçue pour fluidifier vos processus KYB (Know Your Business), prévenir la fraude et respecter sans effort toutes les exigences réglementaires.

Nous avons construit cette intégration pour les entreprises qui ont besoin de confirmer rapidement, de manière sécurisée et automatisée, la légitimité de sociétés, partenaires ou fournisseurs.

## Que valide cette API ?

Notre API se connecte directement aux registres officiels pour valider :

-   **Nom de société et numéro CUIT** : prend en charge le *Código Único de Identificación Tributaria* (CUIT).
-   **Informations sur la société** : retourne le nom, la forme juridique, la date de contrat et les activités économiques.
-   **Activités économiques** : fournit les codes et descriptions des activités principales et secondaires.
-   **Correspondance de société** : confirme que les informations correspondent au numéro CUIT.

En vérifiant ces éléments, vous pouvez confirmer que la société est légitime et correctement enregistrée, réduisant considérablement les risques de fraude.

## Référence de l'API

### Point d'accès

```
GET https://api.verifik.co/v2/ar/company
```

Consultez une société argentine avec **`documentType`** `CUIT` et **`documentNumber`**. Retourne des champs d'enregistrement pour la **KYB**, le **screening fournisseurs** et la **conformité**.

### En-têtes

| Nom           | Valeur             |
| ------------- | ------------------ |
| Content-Type  | `application/json` |
| Authorization | `Bearer <token>`   |

### Paramètres

| Nom              | Type   | Requis | Description                                |
| ---------------- | ------ | ---- | ------------------------------------------ |
| `documentType`   | string | Oui | Type de document. Valeur autorisée : `CUIT`. |
| `documentNumber` | string | Oui | CUIT de 11 chiffres sans tirets.           |

### Requête

#### Node.js

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v2/ar/company", {
  params: { documentType: "CUIT", documentNumber: "33516727409" },
  headers: { Accept: "application/json", Authorization: `Bearer ${process.env.VERIFIK_TOKEN}` },
});
console.log(data);
```

#### Python

```python
import os, requests

url = "https://api.verifik.co/v2/ar/company"
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
params = {"documentType": "CUIT", "documentNumber": "33516727409"}
r = requests.get(url, headers=headers, params=params)
print(r.json())
```

### Réponse

#### 200

```json
{
    "data": {
        "businessName": "MERCADOLIBRE S.R.L.",
        "contractDate": "15-07-1999",
        "documentNumber": "30703088534",
        "documentType": "CUIT",
        "economicActivities": {
            "mainActivity": [
                {
                    "code": "620900 (F-883)",
                    "description": "SERVICIOS DE INFORMÁTICA N.C.P.",
                    "startDate": "04/2015"
                }
            ],
            "secondaryActivity": [
                {
                    "code": "731009 (F-883)",
                    "description": "SERVICIOS DE PUBLICIDAD N.C.P.",
                    "startDate": "12/2014"
                },
                {
                    "code": "649999 (F-883)",
                    "description": "SERVICIOS DE FINANCIACIÓN Y ACTIVIDADES FINANCIERAS N.C.P.",
                    "startDate": "12/2014"
                },
                {
                    "code": "829900 (F-883)",
                    "description": "SERVICIOS EMPRESARIALES N.C.P.",
                    "startDate": "12/2014"
                },
                {
                    "code": "523090 (F-883)",
                    "description": "SERVICIOS DE GESTIÓN Y LOGÍSTICA PARA EL TRANSPORTE DE MERCADERÍAS N.C.P.",
                    "startDate": "08/2017"
                }
            ]
        },
        "legalForm": "S.R.L."
    },
    "signature": {
        "dateTime": "October 10, 2025 10:26 AM",
        "message": "Certified by Verifik.co"
    },
    "id": "AXR7A"
}
```

#### 404

```json
{
    "code": "NotFound",
    "message": "Record not found."
}
```

### Notes

- `documentNumber` doit comporter 11 chiffres sans tirets.

---

## Cas d'usage courants

-   **Onboarding B2B** : vérifiez les sociétés instantanément lors de l'enregistrement de partenaires ou fournisseurs.
-   **Services financiers** : authentifiez les entreprises avant l'ouverture de comptes ou le traitement de transactions.
-   **Conformité et due diligence** : validez les informations de société dans vos workflows KYC/KYB.
-   **E-commerce et marketplaces** : confirmez la légitimité des entreprises avant d'autoriser la vente.

## Sources officielles et fiabilité

Nous nous connectons directement aux sources gouvernementales officielles argentines pour garantir des informations vérifiées et à jour.
Chaque requête est traitée dans le strict respect des normes de sécurité et de réglementation.

## Principaux avantages

-   **Conformité automatisée** : simplifiez vos contrôles KYB sans ajouter de friction pour vos partenaires.
-   **Résultats instantanés** : traitez les vérifications en quelques secondes, idéal pour l'onboarding d'entreprises en temps réel.
-   **Données fiables** : reposez-vous sur des données issues directement des registres officiels.
-   **Intégration facile** : connectez-vous via notre API REST ou nos SDK compatibles.

## Conformité et sécurité

Nous priorisons la sécurité de vos données. Verifik utilise un chiffrement avancé (HTTPS/TLS 1.3) et des normes strictes de gestion de la confidentialité.
Notre service est surveillé 24h/24 et 7j/7 et propose des contrôles d'accès basés sur les rôles.

## À propos de Verifik

Verifik est une plateforme leader de vérification d'identité, de conformité et de prévention de la fraude en Amérique latine.
Nos API automatisent les processus KYC, KYB, AML et biométriques, connectant les entreprises aux sources de données officielles en Colombie, Mexique, Pérou, Chili, Uruguay, Argentine et au-delà.
