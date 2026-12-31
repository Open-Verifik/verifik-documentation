# Renouveler votre jeton (JWT)

> Renouvelez votre jeton d'accès pour prolonger sa durée de validité. Cette méthode renouvelle le jeton d'accès généré par les autres endpoints de connexion, dont la durée de validité est de 30 jours.
> Canonical docs: https://docs.verifik.co/verifik-fr/authentication/renew-your-token-jwt/

### Endpoint

**GET** `https://api.verifik.co/v2/auth/session`

Prolongez la durée de validité d'un jeton d'accès JWT Verifik actif avant son expiration à 30 jours. Transmettez votre jeton valide actuel dans l'en-tête Authorization avec origin=refresh et une durée expiresIn facultative en mois.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `origin` | `string` | No | — | Définit l'action à effectuer avec le jeton. Dans ce cas, l'action est "refresh". |
| `expiresIn` | `number` | No | — | Nombre à partir de 1, sans limite supérieure. Chaque unité représente un mois : 1 = 1 mois, 2 = deux mois, 100 = 100 mois. Example: `120`. |

### Example Query

```json
{
  "origin": "refresh",
  "expiresIn": 120
}
```

### Sample Responses

#### 200

```json
{
  "accessToken": "eyJhbGcpXVCJ9.eyJjbGllbnR...JZCIYiUzNjEaIWxYShWeBaRs",
  "tokenType": "bearer"
}
```

#### 401

```json
{
  "code": "Unauthorized",
  "message": "Invalid or expired token.",
  "signature": {
    "dateTime": "August 31, 2022 3:24 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 409

```json
{
  "code": "MissingParameter",
  "message": "missing Authorization header"
}
```

### Fonctionnalités

-   **Renouvellement du jeton** : renouvelez les jetons d'accès pour prolonger leur durée de validité
-   **Validité de 30 jours** : les jetons prolongés restent valables 30 jours
-   **Procédure simple** : seul le jeton valide existant est nécessaire
-   **Réponse structurée** : format de données organisé pour une intégration facile
-   **Plusieurs langages de programmation** : prise en charge de JavaScript, Python, PHP et Swift
-   **Gestion des erreurs** : réponses d'erreur complètes pour différents scénarios

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/auth/session
```

- Paramètres de requête : `origin`, `expiresIn`
