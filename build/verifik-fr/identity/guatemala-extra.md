# Vérification d'identité au Guatemala (Extra)

> Validez l'identité de personnes au Guatemala avec des informations supplémentaires comme la date de naissance et le genre.
> Canonical docs: https://docs.verifik.co/verifik-fr/identity/guatemala-extra/

### Endpoint

**GET** `https://api.verifik.co/v2/gt/cedula/extra`

Validez l'identité de personnes au Guatemala avec des informations supplémentaires comme la date de naissance et le genre.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | Type de document. Valeur autorisée : CUI. Values: `CUI`. |
| `documentNumber` | `string` | Yes | — | Numéro du document. Example: `2222624190903`. |
| `dateOfBirth` | `string` | Yes | — | Date de naissance (DD/MM/YYYY). Exigée par la validation de cette route. Example: `12/03/1984`. |

### Example Query

```json
{
  "documentType": "CUI",
  "documentNumber": "2222624190903",
  "dateOfBirth": "12/03/1984"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "arrayName": [
      "ERICK",
      "ROBERTO",
      "RAMIREZ",
      "MORALES"
    ],
    "birthDate": "1984-03-12",
    "documentNumber": "2222624190903",
    "documentType": "CUI",
    "firstName": "ERICK ROBERTO",
    "fullName": "ERICK ROBERTO RAMIREZ MORALES",
    "gender": "MASCULINO",
    "lastName": "RAMIREZ MORALES"
  },
  "signature": {
    "dateTime": "January 15, 2026 1:56 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "OQPT8"
}
```

#### 409

```json
{
  "code": "MissingParameter",
  "message": "missing documentType\n. missing documentNumber\n. missing dateOfBirth\n"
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

L'API de vérification d'identité de Verifik vous aide à authentifier les citoyens guatémaltèques à partir de données gouvernementales officielles. Cet endpoint fournit des informations supplémentaires comme la date de naissance et le genre.

## Que valide cette API ?

Notre API se connecte directement aux registres officiels pour valider :

-   **Nom complet et numéro CUI** : prend en charge la *Cédula de Vecindad* ou le *Documento Personal de Identificación* (CUI).
-   **Correspondance d'identité** : confirme que le nom fourni correspond au numéro CUI.
-   **Données supplémentaires** : récupère la **date de naissance** et le **genre**.

En vérifiant ces informations, vous avez l'assurance que la personne à laquelle vous avez affaire est réelle et détient un document valide, ce qui réduit nettement le risque d'usurpation d'identité et de fraude.

## Référence de l'API

### Remarques

- `documentType` doit être `CUI`.
- `dateOfBirth` est obligatoire et doit être au format **`DD/MM/YYYY`** (par exemple, `12/03/1984`), même si la date de naissance de la réponse provient d'une consultation SAT distincte.

---

## Cas d'usage courants

-   **Fintech et banque** : vérifiez les identités instantanément lors de l'ouverture de comptes ou des demandes de prêt.
-   **E-commerce et livraison** : authentifiez les utilisateurs et les coursiers avant leur activation sur votre plateforme.
-   **RH et recrutement** : validez les documents des candidats dans votre processus d'embauche.
-   **Assurance et santé** : confirmez les identités avant d'émettre des polices ou de fournir des prestations médicales.

## Sources officielles et fiabilité

Nous nous connectons directement aux sources officielles du gouvernement guatémaltèque pour vous fournir des informations vérifiées et à jour à la minute près.
Chaque requête est traitée dans le strict respect des normes de sécurité et de la réglementation.

## Principaux avantages

-   **Conformité automatisée** : simplifiez vos contrôles KYC pour prévenir la fraude sans gêner vos utilisateurs.
-   **Résultats instantanés** : traitez les vérifications en quelques secondes, idéal pour l'inscription numérique en temps réel.
-   **Données fiables** : appuyez-vous sur des données provenant directement des registres officiels.
-   **Informations supplémentaires** : obtenez des données approfondies grâce à la vérification de la date de naissance et du genre.
-   **Intégration facile** : connectez-vous simplement via notre API REST ou utilisez nos SDK compatibles.

## Conformité et sécurité

Nous accordons la priorité à la sécurité de vos données. Verifik utilise un chiffrement avancé (HTTPS/TLS 1.3) et des normes strictes de gestion de la vie privée pour garantir la confidentialité.
Notre service est surveillé 24h/24 et 7j/7 et propose des contrôles d'accès par rôle pour protéger l'accès de votre équipe.

## À propos de Verifik

Verifik est une plateforme de référence pour la vérification d'identité, la conformité et la prévention de la fraude en Amérique latine.
Nos API automatisent les processus KYC, KYB, AML et de validation biométrique, en connectant les entreprises aux sources officielles en Colombie, au Mexique, au Pérou, au Chili, en Uruguay, en Argentine, au Brésil, au Guatemala et au-delà.

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/gt/cedula/extra
```

- Paramètres de requête : `documentType`, `documentNumber`, `dateOfBirth`
