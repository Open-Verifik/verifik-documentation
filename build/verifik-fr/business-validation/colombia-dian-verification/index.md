# 🇨🇴 Colombie — Vérification DIAN

> Validez le statut DIAN des entreprises colombiennes avec l'API KYB de Verifik. Connectez-vous aux sources officielles et vérifiez les données fiscales en quelques secondes.
> Canonical docs: https://docs.verifik.co/verifik-fr/business-validation/colombia-dian-verification/

L'API de vérification DIAN de Verifik vous aide à authentifier le statut fiscal des entreprises colombiennes à partir de données gouvernementales officielles. Elle est conçue pour fluidifier vos processus KYB (Know Your Business), prévenir la fraude et vous assurer de respecter sans effort toutes les exigences réglementaires.

Nous avons construit cette intégration pour les entreprises qui ont besoin d'un moyen rapide, sécurisé et automatisé de confirmer le statut fiscal et la légitimité d'entreprises, partenaires ou fournisseurs colombiens.

## Que valide cette API ?

Notre API se connecte directement aux registres officiels de la DIAN (*Dirección de Impuestos y Aduanas Nacionales*) pour valider :

-   **Raison sociale et NIT** : prend en charge le *Número de Identificación Tributaria* (NIT).
-   **Statut fiscal** : renvoie le statut d'enregistrement de l'entreprise auprès de la DIAN.
-   **Correspondance d'entreprise** : confirme que les informations correspondent au NIT et valide les responsabilités fiscales actives.

En vérifiant ces éléments, vous pouvez avoir la certitude que l'entreprise avec laquelle vous traitez est légitime, correctement enregistrée auprès de l'autorité fiscale et possède des obligations fiscales actives, ce qui réduit considérablement les risques de fraude et garantit la conformité.

## Référence API

### Point d'accès

```
GET https://api.verifik.co/v2/co/company/dian
```

Même chemin sur l'application : `GET https://verifik.app/v2/co/company/dian`.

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

const { data } = await axios.get("https://api.verifik.co/v2/co/company/dian", {
  params: { documentType: "NIT", documentNumber: "901708460" },
  headers: { Accept: "application/json", Authorization: `Bearer ${process.env.VERIFIK_TOKEN}` },
});
console.log(data);
```

#### Python

```python
import os, requests

url = "https://api.verifik.co/v2/co/company/dian"
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
params = {"documentType": "NIT", "documentNumber": "901708460"}
r = requests.get(url, headers=headers, params=params)
print(r.json())
```

### Réponse

L'API peut renvoyer deux types de réponses réussies (200) :

1. **Réponse entreprise** : informations standard d'entreprise
2. **Réponse personne naturelle** : lorsque le NIT appartient à une « persona natural » enregistrée à la DIAN, la réponse inclut des champs de nom supplémentaires découpés par les fonctions internes de Verifik.

#### 200 - Entreprise

```json
{
  "data": {
    "date": "2025-10-10T16:49:00Z",
    "descripcion": "Los datos de la persona estan activos, es decir tiene vigentes sus responsabilidades ",
    "estado": "REGISTRO ACTIVO",
    "nombreRazon": "SAY SHANNON COLOMBIA SAS",
    "nit": "901708460"
  },
  "signature": {
    "dateTime": "October 10, 2025 4:49 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "5RCBO"
}
```

#### 200 - Personne naturelle

```json
{
  "data": {
    "date": "2026-01-20T22:07:00Z",
    "descripcion": "Los datos de la persona estan activos, es decir tiene vigentes sus responsabilidades ",
    "estado": "REGISTRO ACTIVO",
    "nombreRazon": "RODRIGUEZ MARTINEZ CARLOS ANDRES",
    "nit": "1234567890",
    "fullName": "CARLOS ANDRES RODRIGUEZ MARTINEZ",
    "firstName": "CARLOS ANDRES",
    "lastName": "RODRIGUEZ MARTINEZ",
    "arrayName": [
      "RODRIGUEZ",
      "MARTINEZ",
      "CARLOS",
      "ANDRES"
    ]
  },
  "signature": {
    "dateTime": "January 20, 2026 10:07 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "5SQEM"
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
- Utilisez une chaîne NIT valide ; l'intégration gère le formatage et le chiffre de vérification tel que renvoyé par la DIAN.
- **Découpage du nom pour les personnes naturelles** : lorsque la réponse concerne une « persona natural », Verifik découpe automatiquement le nom du champ `nombreRazon` en `firstName`, `lastName`, `fullName` et `arrayName`. Comme la source renvoie le nom dans un seul champ (`nombreRazon`), le découpage peut ne pas être exact à 100 %. Le champ `nombreRazon` contient toujours le nom original tel que renvoyé par la DIAN.

---

## Cas d'usage courants

-   **Onboarding B2B** : vérifiez les entreprises instantanément lors de l'enregistrement de partenaires ou fournisseurs.
-   **Services financiers** : authentifiez les entreprises avant l'ouverture de comptes ou le traitement de transactions.
-   **Conformité et due diligence** : validez le statut fiscal dans vos flux KYC/KYB.
-   **E-commerce et marketplaces** : confirmez la légitimité et la conformité fiscale avant d'autoriser la vente sur votre plateforme.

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
