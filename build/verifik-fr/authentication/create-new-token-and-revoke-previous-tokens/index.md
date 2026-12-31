# Créer un nouveau jeton et révoquer les précédents

> Créez un nouveau jeton et révoquez tous les jetons précédents par sécurité
> Canonical docs: https://docs.verifik.co/verifik-fr/authentication/create-new-token-and-revoke-previous-tokens/

### Endpoint

**POST** `https://api.verifik.co/v2/auth/renew-and-revoke`

Fait expirer tous les jetons précédents et émet un nouveau JWT Verifik valable 30 jours, à l'aide de votre jeton actif actuel.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Authorization` | `Bearer <token>` | Yes |

### Sample Responses

#### 200

```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

## Faire expirer et renouveler le jeton (POST)

Ce service effectue deux actions :

1. Il fait expirer tous les jetons générés auparavant avec l'un des autres services mentionnés.
2. Il crée un jeton entièrement nouveau. Ce jeton expire dans 30 jours, comme un jeton Verifik normal.

Il suffit de fournir un jeton valide, et le service fait le reste. Après l'utilisation de ce service, le seul jeton utilisable sera celui qu'il a généré.

**Utilisez ce service si vous pensez qu'un de vos jetons est utilisé par quelqu'un d'autre, ou si vous n'êtes pas sûr que votre équipe et vous soyez les seuls à utiliser les services Verifik.**

Référence Markdown en texte brut

### Endpoint

```
POST https://api.verifik.co/v2/auth/renew-and-revoke
```
