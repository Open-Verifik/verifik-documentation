# Détection de vivacité

> Détecte si un visage est réel ou provient d'une image ou vidéo fixe
> Canonical docs: https://docs.verifik.co/verifik-fr/biometrics/liveness/

### Endpoint

**POST** `https://api.verifik.co/v2/face-recognition/liveness`

Détecte si une image de visage provient d'une personne vivante ou d'une usurpation (photo imprimée, rejeu sur écran, rejeu vidéo ou masque 3D). Renvoie un score de vivacité pour une seule image et un résultat réussite/échec selon liveness_min_score.

- Certifié iBeta niveau 2
- PAD ISO 30107 niveaux 1 et 2
- Contrôle passif sur une seule image

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `os` | `string` | Yes | — | Origine de la capture. Valeurs suggérées : `DESKTOP`, `IOS`, `ANDROID`. Values: `DESKTOP`, `IOS`, `ANDROID`. |
| `image` | `string` | Yes | — | Base64 image data (data URI or raw base64). If an `https` URL is provided, it will be downloaded and converted internally. Example: `<base64 or https url>`. |
| `collection_id` | `string` | No | — | Identifiant de collection facultatif (validé pour le client authentifié) à associer à la tentative de vivacité. |
| `liveness_min_score` | `number` | No | `0.6` | Seuil de réussite/échec. La réussite est déterminée par `liveness_score > min_score`. Example: `0.6`. |

### Example Request Body

```json
{
  "os": "DESKTOP",
  "image": "<base64 or https url>",
  "liveness_min_score": 0.6
}
```

### Sample Responses

#### 200 OK

Visage vivant détecté avec un score supérieur à liveness_min_score.

```json
{
  "id": "JQ4RM",
  "data": {
    "passed": true,
    "min_score": 0.6,
    "liveness_score": 0.98
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "January 16, 2024 3:44 PM"
  }
}
```

#### 401 Unauthorized

Jeton Bearer Authorization absent ou non valide.

```json
{
  "message": "Authentication required",
  "code": "UNAUTHORIZED"
}
```

#### 403 Forbidden

Jeton Bearer expiré.

```json
{
  "message": "token_expired",
  "code": "FORBIDDEN"
}
```

#### 409 MissingParameter

Paramètre requis absent du corps de la requête.

```json
{
  "message": "\"os\" is required",
  "code": "MissingParameter"
}
```

#### 500 Error

Erreur serveur inattendue.

```json
{
  "message": "internal_error",
  "code": "ERROR"
}
```

Pour l'endpoint centré sur le score, consultez [`POST /v2/face-recognition/liveness-score`](/verifik-fr/biometrics/liveness-score).

> **TIP: Vous cherchez à détecter la falsification de pièces d'identité ?**
Cet endpoint vérifie la **vivacité du visage** (personne vivante ou selfie usurpé). Pour vérifier que l'**image d'une pièce d'identité** montre une véritable carte physique, et non un rejeu sur écran, une copie imprimée, un portrait remplacé ou une retouche numérique, consultez [Vivacité des documents](/verifik-fr/resources/document-liveness).

## Détection des attaques de présentation (PAD)

La vivacité du visage de Verifik repose sur notre technologie biométrique avec détection des attaques de présentation (PAD). Elle est **certifiée iBeta Level 2** et conforme aux niveaux **ISO 30107 Level 1 et Level 2**. Elle est conçue pour détecter les vecteurs d'usurpation courants, comme les **photos imprimées, les rejeux vidéo et les masques 3D**, à partir d'une seule image.

## Exigences relatives à l'image

La détection de vivacité rejette les images inutilisables avant de les noter ; la qualité de la capture détermine donc votre taux de réussite. L'image doit contenir un seul visage entièrement visible, avec un cadre du visage d'au moins `224x224` pixels, une marge d'au moins 25 pixels par rapport aux bords, au moins 80 pixels entre les pupilles et une inclinaison ou rotation maximale de ±30 degrés. Les lunettes de soleil et les objectifs fish-eye ne sont pas pris en charge.

Consultez les [exigences relatives aux images de visage](/verifik-fr/biometrics/face-image-requirements) pour toutes les règles, les codes de motif de rejet et les consignes à afficher aux utilisateurs pour chacun.

## Remarques

- Vérifiez que `Authorization: Bearer <token>` est présent ; sinon, vous recevrez `401`/`403`.
- `image` peut être en base64 ou une URL `https`. S'il s'agit d'une URL, le service la récupère et la convertit en interne.
- La réussite ou l'échec est déterminé par `liveness_score > min_score` (`min_score` vaut `0.6` par défaut et se configure avec `liveness_min_score`).
- `collection_id` (facultatif) est validé pour le client authentifié.

Référence Markdown en texte brut

### Endpoint

```
POST https://api.verifik.co/v2/face-recognition/liveness
```

- En-têtes : `Content-Type: application/json`, `Authorization: Bearer <token>`
- Paramètres requis : `os` (`DESKTOP` | `IOS` | `ANDROID`), `image` (base64 ou URL https).
- Paramètres facultatifs : `collection_id` (string), `liveness_min_score` (number, par défaut `0.6`).
