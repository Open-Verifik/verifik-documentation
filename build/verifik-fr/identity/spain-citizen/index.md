# Vérification d'identité en Espagne

> Vérifier l'identité des personnes en Espagne avec l'API KYC Verifik (DNI/NIE).
> Canonical docs: https://docs.verifik.co/verifik-fr/identity/spain-citizen/

L'API de vérification d'identité de Verifik vous permet d'authentifier les citoyens et résidents espagnols à partir des données officielles du gouvernement. Elle est conçue pour fluidifier vos processus KYC (Know Your Customer), prévenir la fraude et vous assurer de respecter sans effort toutes les exigences réglementaires.

Nous avons construit cette intégration pour les entreprises qui ont besoin d'un moyen rapide, sécurisé et automatisé de confirmer la véritable identité de leurs utilisateurs, employés ou clients.

## Que valide cette API ?

Notre API se connecte directement aux registres officiels pour valider :

-   **Nom complet et numéro de document** : prend en charge le *Documento Nacional de Identidad* (DNI) et le *Número de Identidad de Extranjero* (NIE).
-   **Correspondance d'identité** : confirme que le nom fourni correspond au numéro de document.
-   **Vérification de la date d'expiration** : valide la date d'expiration du document.

En vérifiant ces éléments, vous pouvez avoir la certitude que la personne avec qui vous traitez existe et possède un document valide, ce qui réduit considérablement les risques d'usurpation d'identité et de fraude.

## Référence de l'API

### Endpoint

```
GET https://api.verifik.co/v2/es/cedula
```

Vérifie l’identité d’une personne en Espagne auprès de sources officielles avec **`documentType`** (`DNIES` ou `NIE`), **`documentNumber`** (sans espaces) et **`expirationDate`** (`JJ/MM/AAAA`) pour `DNIES` et les `NIE` qui ne commencent pas par `X`, `Y` ou `Z` (comme les NIE commençant par `M`). Les `NIE` commençant par `X`, `Y` ou `Z` exigent **`supportNumber`** (`C` + 8 chiffres pour le certificat d'enregistrement UE, `E` + 8 chiffres pour le TIE). Conçu pour le **KYC**, la **prévention de la fraude** et l’**onboarding réglementé**.

### En-têtes (Headers)

| Nom            | Valeur              |
| -------------- | ------------------- |
| Content-Type   | `application/json`  |
| Authorization  | `Bearer <token>`    |

### Paramètres

| Nom              | Type   | Requis       | Description                                                  |
| ---------------- | ------ | ------------ | ------------------------------------------------------------ |
| `documentType`   | string | **Oui**      | Type de document. Valeurs autorisées : `DNIES`, `NIE`.       |
| `documentNumber` | string | **Oui**      | Numéro de document sans espaces.                             |
| `expirationDate` | string | Conditionnel | Date de validité au format `JJ/MM/AAAA`. Obligatoire pour `DNIES` et pour les `NIE` ne commençant pas par `X`, `Y` ou `Z` (p. ex. NIE en `M`). Refusée comme seule preuve pour les NIE commençant par `X`, `Y` ou `Z`. |
| `supportNumber`  | string | Conditionnel | Obligatoire pour les `NIE` commençant par `X`, `Y` ou `Z`. Formats acceptés : `C` + 8 chiffres (certificat d'enregistrement UE) ou `E` + 8 chiffres (carte de séjour TIE). Un `C` ou `E` suivi de 1 à 7 chiffres est complété par des zéros après la lettre ; les espaces et tirets sont ignorés. |

### Requête (Request)

#### Node.js

```javascript
import axios from "axios";

// DNIES ou NIE ne commençant pas par X, Y ou Z (expirationDate requis)
const { data } = await axios.get("https://api.verifik.co/v2/es/cedula", {
  params: { documentType: "DNIES", documentNumber: "123456789", expirationDate: "17/07/2024" },
  headers: { "Content-Type": "application/json", Authorization: `Bearer ${process.env.VERIFIK_TOKEN}` },
});
console.log(data);

// NIE commençant par X, Y ou Z (supportNumber requis : C + 8 chiffres ou E + 8 chiffres)
// params: { documentType: "NIE", documentNumber: "X1234567L", supportNumber: "E25758657" }
```

#### Python

```python
import os, requests

url = "https://api.verifik.co/v2/es/cedula"
headers = {"Content-Type": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
# DNIES ou NIE ne commençant pas par X, Y ou Z (expirationDate requis)
params = {"documentType": "DNIES", "documentNumber": "123456789", "expirationDate": "17/07/2024"}
r = requests.get(url, headers=headers, params=params)
print(r.json())

# NIE commençant par X, Y ou Z (supportNumber requis : C + 8 chiffres ou E + 8 chiffres)
# params = {"documentType": "NIE", "documentNumber": "X1234567L", "supportNumber": "E25758657"}
```

### Réponse (Response)

#### 200

```json
{
  "data": {
    "documentType": "DNIES",
    "documentNumber": "123456789",
    "fullName": "Juan Pérez",
    "names": ["Juan", "Pérez"]
  },
  "signature": {"message": "Certified by Verifik.co", "dateTime": "January 16, 2024 3:44 PM"},
  "id": "ES001"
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

#### 409

```json
{
  "code": "MissingParameter",
  "message": "supportNumber is required for NIE numbers starting with X, Y or Z. Use C followed by 8 digits for the EU registration certificate, or E followed by 8 digits for the TIE. expirationDate is not accepted as proof for this NIE type."
}
```

```json
{
  "code": "InvalidParameter",
  "message": "supportNumber must be C or E followed by 8 digits (C + 8 digits for the EU registration certificate, E + 8 digits for the TIE)."
}
```

```json
{
  "code": "MissingParameter",
  "message": "expirationDate is required for DNIES"
}
```

```json
{
  "code": "MissingParameter",
  "message": "missing documentType\n"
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
  "message": "documentType must be one of: [DNIES, NIE]"
}
```

### Notes

- `expirationDate` doit respecter le format `JJ/MM/AAAA` et est obligatoire pour `DNIES` ainsi que pour les `NIE` ne commençant pas par `X`, `Y` ou `Z` (p. ex. NIE en `M`).
- Les `NIE` commençant par `X`, `Y` ou `Z` exigent `supportNumber` (`C` + 8 chiffres pour le certificat d'enregistrement UE, `E` + 8 chiffres pour le TIE). L'absence ou un format invalide renvoie une erreur `409` non facturée.

---

## Cas d'usage courants

-   **Fintech et banque** : vérifiez les identités instantanément lors d'une ouverture de compte ou d'une demande de prêt.
-   **E-commerce et livraison** : authentifiez les utilisateurs et coursiers avant qu'ils n'opèrent sur votre plateforme.
-   **RH et recrutement** : validez les documents des candidats dans le cadre de votre processus d'embauche.
-   **Assurance et santé** : confirmez les identités avant d'émettre des polices ou d'accorder des prestations médicales.

## Sources officielles et fiabilité

Nous nous connectons directement aux sources officielles du gouvernement espagnol afin de vous garantir des informations vérifiées et à jour.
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

Verifik est une plateforme leader pour la vérification d'identité, la conformité et la prévention de la fraude en Amérique latine et en Europe.
Nos API automatisent les processus KYC, KYB, AML et de validation biométrique, en connectant les entreprises à des sources de données officielles en Colombie, au Mexique, au Pérou, au Chili, en Uruguay, en Argentine, au Brésil, en Espagne et au-delà.
