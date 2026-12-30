# Colombie — Certificats Ministère du Travail (v3)

> Certificats du Ministère du Travail colombien, y compris formation en hauteur (*curso de alturas*), via GET v3.
> Canonical docs: https://docs.verifik.co/verifik-fr/certificates/colombia-ministerio-trabajo-certificados-v3/

### Endpoint

**GET** `https://api.verifik.co/v3/co/ministerio-de-trabajo/certificados`

GET with query parameters only for this route (no POST on the v3 router). The legacy v2 path uses the same parameter names with a different response shape; see Notes.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | L'une de CC, CE, PPT, PA. |
| `documentNumber` | `string` | Yes | — | Numéro de document sans espaces ni ponctuation. Example: `123456789`. |

### Example Query

```json
{
  "documentType": "CC",
  "documentNumber": "123456789"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "records": []
  },
  "signature": {
    "dateTime": "January 16, 2024 3:44 PM",
    "message": "Certified by Verifik.co"
  }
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
  "message": "documentType must be one of [CC, CE, PPT, PA]"
}
```

Ce point d'accès renvoie les certificats du **Ministère du Travail** for a Colombian individual, including data associated with **height / occupational safety** training (*curso de alturas*), sourced from Verifik’s **Bogotá microservice**. The **v3** handler returns the **full microservice payload** and exposes certificate rows under **`records`** (mapped from the upstream `constances` field).

Utilisez-le pour les contrôles de **conformité de l'emploi**, d'**intégration de prestataires** et de **sécurité au travail**, là où l'usage de ce registre est autorisé.

## Ce que renvoie l'API

- **`records`** — liste des certificats / attestations renvoyés par l'intégration (champ `constances` renommé par rapport à la source)
- Tout **champ supplémentaire** renvoyé par le microservice dans `data` (la structure peut évoluer avec la source)
- Une réponse Verifik **signée**

## Fonctionnalités

- **Types de document** : **CC**, **CE**, **PPT**, **PA**
- La réponse **v3** convertit **`constances` → `records`** dans les données renvoyées au client
- Paramètres de requête **GET**

## Cas d'usage

- Vérification des **formations au travail en hauteur** et à la **sécurité**
- Vérification des **employeurs** et conformité des **prestataires**

### Remarques

- Lorsqu'une personne n'a **aucune** donnée de formation au travail en hauteur, l'erreur de la source peut apparaître comme un **404** accompagné d'un message tel que *“No registra información en Curso de Alturas.”*
- L'endpoint **`v2`** **`/v2/co/ministerio-de-trabajo/certificados`** utilise le même microservice, mais renvoie des données **plus limitées** (seulement le tableau des certificats dans certains cas) ; préférez la **v3** si vous avez besoin de l'objet **complet** et de **`records`**.
- Le **jeton** et la **disponibilité** du microservice dépendent de l'environnement ; les interruptions peuvent renvoyer des erreurs **5xx**.
- Traitez les résultats comme des données **personnelles / professionnelles** au regard de la loi colombienne et de vos politiques.

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v3/co/ministerio-de-trabajo/certificados
```

- Paramètres de requête : `documentType`, `documentNumber`
