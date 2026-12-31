# API de vérification d'identité en Colombie (cédula / Registraduría)

> Vérifiez une cédula colombienne dans les registres de la Registraduría avec l'API de vérification d'identité de Verifik.
> Canonical docs: https://docs.verifik.co/verifik-fr/identity/colombia/

### Endpoint

**GET** `https://api.verifik.co/v2/co/cedula`

Vérifiez en temps réel les citoyens colombiens et les migrants dans les registres officiels de la Registraduría Nacional del Estado Civil. Prend en charge la Cédula de Ciudadanía (CC) et le Permiso por Protección Temporal (PPT). POST avec les mêmes champs est également pris en charge.

- Source officielle : Registraduría
- Conforme à la Ley 1581 de 2012
- Prend aussi en charge POST /v2/co/cedula

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | **`CC`** (Cédula de Ciudadanía) ou **`PPT`** (Permiso por Protección Temporal) uniquement (pas `NIT` ni `CE`). Values: `CC`, `PPT`. |
| `documentNumber` | `string` | Yes | — | **5 à 10** caractères (validation de l'API). Saisissez uniquement des chiffres, sans espaces ni points. Example: `123456789`. |

Le même chemin est aussi accessible via `GET https://verifik.app/v2/co/cedula`. `POST` avec les mêmes champs est également pris en charge.

### Example Query

```json
{
  "documentType": "CC",
  "documentNumber": "123456789"
}
```

### Sample Responses

#### 200 OK

Identité vérifiée renvoyée depuis les registres de la Registraduría.

```json
{
  "data": {
    "arrayName": [
      "MARIA",
      "ELENA",
      "LOPEZ",
      "GARCIA"
    ],
    "documentNumber": "123456789",
    "documentType": "CC",
    "firstName": "MARIA ELENA",
    "fullName": "MARIA ELENA LOPEZ GARCIA",
    "lastName": "LOPEZ GARCIA"
  },
  "signature": {
    "dateTime": "October 8, 2025 8:21 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "I70IL"
}
```

#### 404 Not Found

Aucun enregistrement correspondant trouvé dans le registre officiel.

```json
{
  "code": "NotFound",
  "message": "Record not found."
}
```

#### 409 Missing Type

Paramètre de requête obligatoire documentType manquant.

```json
{
  "code": "MissingParameter",
  "message": "missing documentType\n"
}
```

#### 409 Invalid Type

La valeur documentType fournie n'est pas prise en charge.

```json
{
  "code": "MissingParameter",
  "message": "documentType must be one of: [CC,PPT]"
}
```

#### 409 Missing Number

Paramètre de requête obligatoire documentNumber manquant.

```json
{
  "code": "MissingParameter",
  "message": "missing documentNumber\n"
}
```

Voir la page du produit : [Colombia KYC API](https://verifik.co/en/colombia-kyc-api/).

L'API de vérification d'identité de Verifik vous aide à authentifier les citoyens colombiens à partir de données gouvernementales officielles. Elle est conçue pour simplifier vos processus KYC (Know Your Customer), prévenir la fraude et vous aider à respecter sans effort toutes les exigences réglementaires.

Nous avons conçu cette intégration pour les entreprises qui ont besoin d'un moyen rapide, sûr et automatisé de confirmer l'identité réelle de leurs utilisateurs, employés ou clients.

## Que valide cette API ?

Notre API se connecte directement aux registres officiels pour valider :

-   **Nom complet et numéro d'identité** : *Cédula de Ciudadanía* (**CC**) et *Permiso por Protección Temporal* (**PPT**) sur cet endpoint — pas **CE** (utilisez les endpoints CE dédiés aux pièces d'identité étrangères).
-   **Statut du document** : vérifie le statut actuel dans la base de données de la *Registraduría Nacional del Estado Civil*.
-   **Délivrance et validité** : vérifie la date de délivrance et si le document est actuellement valide.
-   **Correspondance d'identité** : confirme que le nom fourni correspond au numéro d'identité.

En vérifiant ces informations, vous avez l'assurance que la personne à laquelle vous avez affaire est réelle et détient un document valide, ce qui réduit nettement le risque d'usurpation d'identité et de fraude.

### Remarques

- Utilisez `documentType=CC` pour la carte de citoyenneté ; `PPT` pour le permis de protection temporaire.
- Même chemin : `GET https://verifik.app/v2/co/cedula`. **`POST`** avec les mêmes champs est également pris en charge.

---

## Cas d'usage courants

-   **Fintech et banque** : vérifiez les identités instantanément lors de l'ouverture de comptes ou des demandes de prêt.
-   **E-commerce et livraison** : authentifiez les utilisateurs et les coursiers avant leur activation sur votre plateforme.
-   **RH et recrutement** : validez les documents des candidats dans votre processus d'embauche.
-   **Assurance et santé** : confirmez les identités avant d'émettre des polices ou de fournir des prestations médicales.

## Sources officielles et fiabilité

Nous nous connectons directement à la *Registraduría Nacional del Estado Civil* de Colombie pour vous fournir des informations vérifiées et à jour à la minute près.
Chaque requête est traitée dans le strict respect des normes de sécurité et de la réglementation, notamment :

-   **Ley 1581 de 2012** (protection des données personnelles)
-   **Circulaires KYC/AML** de l'UIAF et de la Superintendencia Financiera de Colombia

## Principaux avantages

-   **Conformité automatisée** : simplifiez vos contrôles KYC pour prévenir la fraude sans gêner vos utilisateurs.
-   **Résultats instantanés** : traitez les vérifications en quelques secondes, idéal pour l'inscription numérique en temps réel.
-   **Données fiables** : appuyez-vous sur des données provenant directement du gouvernement colombien.
-   **Intégration facile** : connectez-vous simplement via notre API REST ou utilisez nos SDK compatibles.

## Conformité et sécurité

Nous accordons la priorité à la sécurité de vos données. Verifik utilise un chiffrement avancé (HTTPS/TLS 1.3) et des normes strictes de gestion de la vie privée pour garantir la confidentialité.
Notre service est surveillé 24h/24 et 7j/7 et propose des contrôles d'accès par rôle pour protéger l'accès de votre équipe.

## À propos de Verifik

Verifik est une plateforme de référence pour la vérification d'identité, la conformité et la prévention de la fraude en Amérique latine.
Nos API automatisent les processus KYC, KYB, AML et de validation biométrique, en connectant les entreprises aux sources officielles en Colombie, au Mexique, au Pérou, au Chili, en Uruguay et au-delà.

## API associées

Découvrez d'autres services de vérification de l'écosystème colombien :

-   [**Vérification d'antécédents INPEC**](/verifik-fr/background-check/colombia-inpec) : vérifiez le casier judiciaire et l'historique judiciaire.
-   [**Vérification des agents publics SIGEP**](/verifik-fr/legal/sigep-public-servant-by-number) : validez le statut d'emploi dans la fonction publique.
-   [**Validation de véhicules RUNT**](/verifik-fr/vehicle-validation/colombia/runt-vehicle-by-plate) : consultez l'historique et la propriété des véhicules.

## Foire aux questions (FAQ)

  Cette API est-elle conforme aux lois colombiennes sur la protection des données ?

    Oui, Verifik respecte la **Ley 1581 de 2012 (Habeas Data)** et la réglementation KYC/AML établie par l'UIAF et la Superintendencia Financiera. Nous veillons à ce que toutes les données soient traitées de manière sécurisée et avec l'autorisation appropriée.

  Quels types de documents peuvent être vérifiés ?

    L'API prend en charge la **Cédula de Ciudadanía (CC)** pour les citoyens colombiens et le **Permiso por Protección Temporal (PPT)** pour les migrants vénézuéliens.

  Les données sont-elles récupérées en temps réel ?

    Oui, notre API se connecte directement aux sources gouvernementales officielles pour fournir des informations à jour en **temps réel**, afin que vous disposiez toujours du dernier statut d'une identité.

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/co/cedula
```

- En-têtes : `Accept: application/json`, `Authorization: Bearer <token>`
- Paramètres de requête obligatoires : `documentType` (`CC` | `PPT`), `documentNumber` (5 à 10 caractères, sans espaces ni points).
