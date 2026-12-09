# 🇨🇴 Colombie — Vérification facturier légal

> Validez l'enregistrement de facturier légal auprès de la DIAN pour les entreprises colombiennes avec l'API KYB de Verifik.
> Canonical docs: https://docs.verifik.co/verifik-fr/business-validation/colombia-legal-invoicer-verification/

L'API de vérification de facturier légal de Verifik vous aide à valider si une entreprise colombienne possède un facturier légal enregistré auprès de la DIAN (*Dirección de Impuestos y Aduanas Nacionales*). Elle est conçue pour fluidifier vos processus KYB (Know Your Business), prévenir la fraude et vous assurer de respecter sans effort toutes les exigences réglementaires.

Nous avons construit cette intégration pour les entreprises qui ont besoin d'un moyen rapide, sécurisé et automatisé de confirmer le statut d'enregistrement de facturier des entreprises, partenaires ou fournisseurs colombiens.

## Que valide cette API ?

Notre API se connecte directement aux registres officiels de la DIAN pour valider :

-   **NIT de l'entreprise et enregistrement de facturation électronique** : prend en charge le *Número de Identificación Tributaria* (NIT).
-   **Contact du facturier** : renvoie l'**e-mail** du facturier enregistré et les champs associés lorsque la DIAN les expose.
-   **Contrôle d'enregistrement** : confirme que l'entité apparaît dans le jeu de données **facturier légal** de la DIAN pour la facturation électronique (distinct du statut fiscal général — voir [Vérification DIAN](/verifik-fr/business-validation/colombia-dian-verification)).

En vérifiant ces éléments, vous pouvez avoir la certitude que l'entreprise dispose des capacités de facturation appropriées et est conforme aux exigences DIAN, ce qui réduit considérablement les risques de fraude et garantit la conformité.

## Référence API

### Point d'accès

```
GET https://api.verifik.co/v2/co/company/dian/invoicer
```

Même chemin sur l'application : `GET https://verifik.app/v2/co/company/dian/invoicer`.

### En-têtes

| Nom | Valeur |
| --- | --- |
| Accept | `application/json` |
| Authorization | `Bearer <token>` |

### Paramètres

| Nom | Type | Requis | Description |
| --- | --- | --- | --- |
| `documentType` | string | Oui | Doit être **`NIT`**. |
| `documentNumber` | string | Oui | NIF (NIT). Les espaces sont supprimés côté serveur ; vous pouvez inclure ou omettre le chiffre de vérification. Longueur minimale **5** caractères (validation API). |

### Requête

#### Node.js

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v2/co/company/dian/invoicer", {
  params: { documentType: "NIT", documentNumber: "901708460" },
  headers: { Accept: "application/json", Authorization: `Bearer ${process.env.VERIFIK_TOKEN}` },
});
console.log(data);
```

#### Python

```python
import os, requests

url = "https://api.verifik.co/v2/co/company/dian/invoicer"
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
params = {"documentType": "NIT", "documentNumber": "901708460"}
r = requests.get(url, headers=headers, params=params)
print(r.json())
```

### Réponse

#### 200

```json
{
  "data": {
    "documentNumber": "901708460",
    "documentType": "NIT",
    "email": "info@sayshannon.com",
    "nit": "901708460"
  },
  "signature": {
    "dateTime": "October 10, 2025 5:11 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "JS4GP"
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
  "message": "documentType must be one of: [NIT]"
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

- **`GET` en query uniquement** — pas de corps. Utilisez **`Accept`** (pas `Content-Type`) pour les réponses JSON.
- Cette route renvoie les données d'**enregistrement de facturier légal / facturation électronique** (p. ex. **e-mail** lorsqu'il est disponible). Pour le **statut fiscal général** et les obligations, utilisez **[Vérification DIAN](/verifik-fr/business-validation/colombia-dian-verification)** (`GET /v2/co/company/dian`).
- **404** peut survenir lorsque la DIAN ne renvoie pas l'**e-mail** du facturier pour ce NIT (voir la logique d'intégration).

---

## Cas d'usage courants

-   **Onboarding B2B** : vérifiez les entreprises instantanément lors de l'enregistrement de partenaires ou fournisseurs.
-   **Services financiers** : authentifiez les entreprises avant l'ouverture de comptes ou le traitement de transactions.
-   **Conformité et due diligence** : validez l'enregistrement de facturier dans vos flux KYC/KYB.
-   **E-commerce et marketplaces** : confirmez les capacités de facturation avant d'autoriser la vente sur votre plateforme.

## Sources officielles et fiabilité

Nous nous connectons directement aux sources officielles de la DIAN (autorité fiscale colombienne) pour vous garantir des informations vérifiées et à jour.
Chaque requête est traitée dans le strict respect des normes de sécurité et réglementaires.

## Avantages clés

-   **Conformité automatisée** : fluidifiez vos contrôles KYB pour prévenir la fraude sans friction pour vos partenaires.
-   **Résultats instantanés** : traitez les vérifications en quelques secondes, idéal pour l'onboarding en temps réel.
-   **Données fiables** : comptez sur des données issues directement des registres fiscaux officiels.
-   **Intégration facile** : connectez-vous via notre API REST ou nos SDK compatibles.

## Conformité et sécurité

Nous priorisons la sécurité de vos données. Verifik utilise un chiffrement avancé (HTTPS/TLS 1.3) et des normes strictes de gestion de la confidentialité.
Notre service est surveillé 24 h/24 pour la disponibilité et propose des contrôles d'accès basés sur les rôles.

## À propos de Verifik

Verifik est une plateforme leader de vérification d'identité, conformité et prévention de la fraude en Amérique latine.
Nos API automatisent les processus KYC, KYB, AML et de validation biométrique, connectant les entreprises aux sources de données officielles en Colombie, Mexique, Pérou, Chili, Uruguay, Argentine, Brésil et au-delà.
