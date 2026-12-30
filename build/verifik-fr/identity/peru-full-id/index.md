# 🇵🇪 Pérou — DNI (données étendues)

> Vérification d'identité étendue pour les citoyens péruviens avec des informations complètes du DNI grâce à l'API KYC de Verifik. Connectez-vous aux sources officielles et vérifiez les données d'identité détaillées en quelques secondes.
> Canonical docs: https://docs.verifik.co/verifik-fr/identity/peru-full-id/

### Endpoint

**GET** `https://api.verifik.co/v3/pe/cedula/extra`

Retourne les données DNI étendues issues de sources officielles dérivées du RENIEC pour les citoyens péruviens : nom complet, état civil, date de naissance, adresse (département, province et district) et autres champs d'identité associés. Envoyez documentType=DNI et le documentNumber à 8 chiffres.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | Type de document. Valeur autorisée : DNI. |
| `documentNumber` | `string` | Yes | — | Numéro de DNI à 8 chiffres (sans espaces). Example: `44868598`. |

### Example Query

```json
{
  "documentType": "DNI",
  "documentNumber": "44868598"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "address": "SAN MARTIN-SAN MARTIN-SHAPAJA",
    "arrayName": [
      "JORGE",
      "EDUARDO",
      "VARGAS",
      "RAMIREZ"
    ],
    "civilStatus": "SOLTERO",
    "dateOfBirth": "03-04-1986",
    "documentNumber": "44868598",
    "documentType": "DNI",
    "expeditionDate": "not_available",
    "expirationDate": "not_available",
    "firstName": "JORGE EDUARDO",
    "fullName": "JORGE EDUARDO VARGAS RAMIREZ",
    "lastName": "VARGAS RAMIREZ",
    "maternalLastName": "RAMIREZ",
    "paternalLastName": "VARGAS",
    "photo": "not_available",
    "sex": "M",
    "ubigeoReniec": "not_available",
    "verificationDigit": "not_available",
    "department": "SAN MARTIN",
    "province": "SAN MARTIN",
    "district": "SHAPAJA",
    "homeDistrict": "SHAPAJA"
  },
  "signature": {
    "dateTime": "October 5, 2026 7:00 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "G2ZOZ"
}
```

#### 404

```json
{
  "code": "NotFound",
  "message": "Record not found."
}
```

#### 409 - Paramètres manquants

```json
{
  "code": "MissingParameter",
  "message": "missing documentType\n. missing documentNumber\n"
}
```

#### 409 - documentType invalide

```json
{
  "code": "MissingParameter",
  "message": "documentType must be one of: [DNI]"
}
```

L'API de vérification d'identité de Verifik vous permet d'effectuer une vérification d'identité étendue pour les citoyens péruviens à l'aide de leur numéro de DNI (*Documento Nacional de Identidad*). Elle est conçue pour automatiser vos processus KYC (Know Your Customer), prévenir la fraude et vous assurer de respecter sans effort toutes les exigences réglementaires.

Nous avons construit cette intégration pour les entreprises qui ont besoin d'un moyen rapide, sécurisé et automatisé d'accéder à des informations personnelles étendues, notamment le nom complet, l'état civil, la date de naissance, le détail de l'adresse (département, province et district) et d'autres champs d'identité associés.

**L'en-tête Authorization est requis pour authentifier l'accès à ces informations en toute sécurité.**

## Que valide cette API ?

Notre API se connecte directement à des sources officielles dérivées du RENIEC pour valider :

-   **Nom complet et numéro de DNI** : prend en charge les documents *Documento Nacional de Identidad* (DNI).
-   **Correspondance d'identité** : confirme que le nom fourni correspond au numéro de DNI.
-   **Données personnelles étendues** : retourne l'état civil, la date de naissance, le sexe, l'adresse, le département, la province et le district.
-   **Composantes du nom** : retourne `firstName`, `lastName`, `paternalLastName`, `maternalLastName` et `arrayName`.
-   **Informations sur le document** : retourne le type et le numéro de document.

Certains champs sont toujours présents dans la réponse mais retournent actuellement la chaîne `not_available` (ils ne sont pas omis) : `photo`, `expeditionDate`, `expirationDate`, `ubigeoReniec` et `verificationDigit`. La photo n'est pas actuellement proposée sur cet endpoint.

En vérifiant ces éléments, vous pouvez avoir la certitude que la personne avec qui vous traitez existe et possède un document valide, ce qui réduit considérablement les risques d'usurpation d'identité et de fraude.

### Champs de la réponse

| Champ | Valeur typique | Remarques |
| ----- | -------------- | ----- |
| `address`, `department`, `province`, `district`, `homeDistrict` | Chaînes renseignées | Hiérarchie officielle : `department` (département ou région, par exemple `ANCASH`), `province` (province, par exemple `HUAYLAS`), `district` (district, par exemple `CARAZ`). `homeDistrict` a la même valeur que `district`. `area` n'est pas renvoyé. |
| `arrayName`, `firstName`, `lastName`, `paternalLastName`, `maternalLastName`, `fullName` | Chaînes renseignées | Composantes du nom. |
| `civilStatus`, `dateOfBirth`, `sex` | Chaînes renseignées | Données démographiques. |
| `documentType`, `documentNumber` | Chaînes renseignées | Identifiant DNI. |
| `photo`, `expeditionDate`, `expirationDate`, `ubigeoReniec`, `verificationDigit` | `not_available` | Présents dans la réponse mais non renseignés sur le niveau de produit actuel. |

---

## Cas d'usage courants

-   **Processus KYC avancés** : effectuez une vérification d'identité complète pour renforcer la conformité et la détection de fraude.
-   **Services financiers** : vérifiez les données d'identité détaillées pour les demandes bancaires et financières.
-   **Vérification d'emploi** : validez les informations personnelles complètes pour les processus de recrutement.
-   **Conformité et diligence raisonnable** : assurez la conformité aux réglementations péruviennes exigeant des données d'identité étendues.
-   **Détection de fraude** : utilisez les données démographiques et d'adresse étendues pour une prévention avancée de la fraude.

## Sources officielles et fiabilité

Nous nous connectons directement à des sources officielles dérivées du RENIEC afin de vous garantir des informations vérifiées et à jour.
Chaque requête est traitée dans le strict respect des normes de sécurité et de réglementation.

## Avantages clés

-   **Conformité automatisée** : simplifiez vos contrôles KYC pour prévenir la fraude sans ajouter de friction pour vos utilisateurs.
-   **Accès aux données étendues** : obtenez des informations d'identité complètes, y compris l'adresse, l'état civil et les données démographiques.
-   **Résultats instantanés** : traitez les vérifications en quelques secondes, idéal pour la vérification d'identité en temps réel.
-   **Données fiables** : appuyez-vous sur des données issues de sources officielles dérivées du RENIEC.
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
GET https://api.verifik.co/v3/pe/cedula/extra
```

- Paramètres de requête : `documentType`, `documentNumber`
