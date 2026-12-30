# Synchroniser le statut d'une inscription d'application

> Mettre à jour le statut et l'étape d'un processus d'inscription d'application
> Canonical docs: https://docs.verifik.co/verifik-fr/resources/app-registrations/sync-app-registration-status/

### Endpoint

**PUT** `https://api.verifik.co/v2/app-registrations/{id}/sync`

L'endpoint App Registration Sync met à jour le statut et l'étape d'un processus d'inscription d'application. Il est utile pour synchroniser le statut de l'inscription, en particulier lorsque certaines conditions ou certains critères sont remplis.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | Identifiant unique de l'inscription d'application à synchroniser. Il s'agit du _id renvoyé lors de la création de l'inscription d'application |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `step` | `string` | Yes | — | Indique l'étape à mettre à jour. Valeurs valides : skipKYC, instructions, signUpForm, basicInformation, document, liveness, form, end |
| `status` | `string` | Yes | — | Nouveau statut de l'inscription. Les valeurs valides dépendent de l'étape. Pour skipKYC : COMPLETED_WITHOUT_KYC. Pour instructions, signUpForm, basicInformation, document, liveness, form : ONGOING. Pour end : COMPLETED, FAILED ou NEEDS_MANUAL_VERIFICATION |

### Example Path Parameters

```json
{
  "id": "id_123456"
}
```

### Example Request Body

```json
{
  "step": "end",
  "status": "COMPLETED"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "firstName": "John",
    "lastName": "Doe",
    "fullName": "John Doe",
    "step": "signUpForm",
    "steps": {
      "signUpForm": "mandatory",
      "basicInformation": "skip",
      "document": "mandatory",
      "liveness": "mandatory",
      "form": "skip"
    },
    "appRegistrationId": "507f1f77bcf86cd799439011",
    "status": "ONGOING"
  }
}
```

#### 409

```json
{
  "code": "Conflict",
  "message": "signUpForm_validation_not_passed"
}
```

#### 404

```json
{
  "code": "AppRegistration_not_found",
  "message": "404:AppRegistration_not_found"
}
```

#### 500

```json
{
  "code": "step_not_supported",
  "message": "500:step_not_supported"
}
```

> **WARNING**
Le jeton JWT à utiliser pour exécuter le `Sync` est fourni à la création de l'`App Registration`. Vous devez utiliser le jeton renvoyé lors de la création d'une [inscription d'application](/verifik-fr/resources/app-registrations/create-an-app-registration) pour authentifier cette requête.

### Options d'étape et combinaisons de statuts

#### Étape `skipKYC`

**Statut :** `COMPLETED_WITHOUT_KYC`

**Description :** ignorer la vérification KYC

**Déroulement :**
- Valide les exigences du formulaire d'inscription
- Fait passer le statut à ONGOING si les étapes KYC ne sont pas obligatoires
- Envoie les données à l'intégration HubSpot
- Renvoie la réponse du formulaire d'inscription avec un jeton

**Remarque :** cette étape ne fonctionne que si aucune étape KYC (basicInformation, document, form, liveness) n'est définie sur "mandatory" dans la configuration du flux de projet.

> **WARNING**
**IMPORTANT** : l'étape `skipKYC` est essentielle pour les flux de type `onboarding`, car elle fournit le jeton d'authentification dont les utilisateurs ont besoin pour se connecter à votre système. C'est ce jeton qui leur donne accès à votre application.

#### Étape `instructions`

**Statut :** `ONGOING`

**Description :** poursuivre avec les instructions

**Déroulement :**
- Fait passer le statut à ONGOING
- Passe à l'étape suivante du flux

#### Étape `signUpForm`

**Statut :** `ONGOING`

**Description :** poursuivre avec le formulaire d'inscription

**Déroulement :**
- Valide les exigences du formulaire d'inscription
- Fait passer le statut à ONGOING
- Renvoie la réponse du formulaire d'inscription avec un jeton

#### Étape `basicInformation`

**Statut :** `ONGOING`

**Description :** poursuivre avec les informations de base

**Déroulement :**
- Fait passer le statut à ONGOING
- Passe à l'étape suivante du flux

#### Étape `document`

**Statut :** `ONGOING`

**Description :** poursuivre avec la vérification du document

**Déroulement :**
- Fait passer le statut à ONGOING
- Renvoie la réponse du formulaire d'inscription avec un jeton

#### Étape `liveness`

**Statut :** `ONGOING`

**Description :** poursuivre avec la détection de vivacité

**Déroulement :**
- Fait passer le statut à ONGOING
- Renvoie la réponse de détection de vivacité avec un jeton

#### Étape `form`

**Statut :** `ONGOING`

**Description :** poursuivre avec le remplissage du formulaire

**Déroulement :**
- Fait passer le statut à ONGOING
- Passe à l'étape suivante du flux

#### Étape `end` ⭐ **ESSENTIELLE POUR LES FLUX D'ONBOARDING**

**Statut :** `COMPLETED`, `FAILED` ou `NEEDS_MANUAL_VERIFICATION`

**Description :** terminer l'inscription avec succès

**Déroulement :**
- **Valide tous les champs et toutes les vérifications requis**
- **Fait passer le statut à COMPLETED, FAILED ou NEEDS_MANUAL_VERIFICATION**
- **Renvoie le jeton d'authentification pour la connexion de l'utilisateur**
- Envoie les données de finalisation à l'intégration HubSpot
- Déclenche les événements webhook

> **WARNING**
**IMPORTANT** : l'étape `end` est essentielle pour les flux de type `onboarding`, car elle fournit le jeton d'authentification dont les utilisateurs ont besoin pour se connecter à votre système. Tant que cette étape n'est pas terminée, ils ne peuvent pas accéder à leur compte.

### Remarques

- **Ce n'est pas une URL de reprise hébergée** : cet endpoint met à jour l'étape et le statut **à l'intérieur** d'une session active. Il ne génère pas `https://access.verifik.co/verify/{projectId}?token=...`. Pour renvoyer un utilisateur vers le SmartEnroll hébergé, utilisez [Renvoyer un lien d'inscription d'application](/verifik-fr/resources/app-registrations/resend-an-app-registration-link).
- **Génération du jeton** : l'étape `end` est la seule qui garantit la génération d'un jeton pour l'authentification de l'utilisateur
- **Exigences de validation** : chaque étape peut comporter des exigences de validation spécifiques à respecter
- **Logique d'omission du KYC** : il n'est possible d'ignorer le KYC que si aucune étape de vérification obligatoire n'est configurée
- **Intégration des webhooks** : tous les changements de statut déclenchent des événements webhook s'ils sont configurés dans le flux de projet
- **Contrôle du flux de statuts** :
  - `ONGOING` - Poursuit le processus d'inscription vers l'étape suivante
  - `COMPLETED` - Finalise l'inscription et donne un accès complet
  - `FAILED` - Marque l'inscription comme échouée, mais fournit tout de même un jeton d'accès
  - `NEEDS_MANUAL_VERIFICATION` - Nécessite un examen humain avant la finalisation

### Cas d'usage courants

- **Terminer l'inscription** : utilisez l'étape `end` avec le statut `COMPLETED` pour finaliser l'inscription de l'utilisateur
- **Ignorer la vérification** : utilisez l'étape `skipKYC` pour contourner les exigences de vérification lorsque c'est approprié
- **Examen manuel** : utilisez l'étape `end` avec le statut `NEEDS_MANUAL_VERIFICATION` pour les inscriptions signalées
- **Progression des étapes** : utilisez les étapes intermédiaires pour faire avancer les utilisateurs dans le flux d'inscription

Cet endpoint offre un contrôle complet du processus d'inscription d'application : vous pouvez gérer la progression des utilisateurs, traiter les cas particuliers et garantir la bonne génération du jeton d'authentification pour les flux d'onboarding.

Référence Markdown en texte brut

### Endpoint

```
PUT https://api.verifik.co/v2/app-registrations/{id}/sync
```

- Paramètres de chemin : `id`
- Paramètres du corps : `step`, `status`
