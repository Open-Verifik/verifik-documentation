# Recherche faciale 1:N (recadrages)

> Recherche 1:N optimisée pour les petits recadrages de visage (par ex. max. ~120×120)
> Canonical docs: https://docs.verifik.co/verifik-fr/biometrics/search-crops/

### Endpoint

**POST** `https://api.verifik.co/v2/face-recognition/search/crops`

Identification faciale 1:N spécialement adaptée aux recadrages serrés de visage (environ 120×120) produits par des pipelines de détection ou des caméras basse résolution. Accepte les recadrages en base64 ou les URL d'images HTTPS.

- Adapté aux recadrages serrés de visage (~120×120)
- Accepte le base64 ou les URL HTTPS

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `images` | `string[]` | Yes | — | Recadrages de visage en base64 et/ou URL d'images HTTPS du même sujet. |
| `min_score` | `number` | Yes | — | Seuil de correspondance (`0.5`–`1.0`). Example: `0.7`. |
| `search_mode` | `string` | Yes | — | Mode du moteur de recherche (`FAST` ou `ACCURATE`). Values: `FAST`, `ACCURATE`. |
| `collection_id` | `string` | No | — | UUID de collection `code` facultatif. Example: `<collection_uuid_code>`. |
| `max_results` | `number` | No | `10` | Nombre maximal de résultats à renvoyer (jusqu'à `100`). |

### Example Request Body

```json
{
  "images": [
    "<base64-small>"
  ],
  "collection_id": "<collection_uuid_code>",
  "min_score": 0.7,
  "search_mode": "FAST",
  "max_results": 10
}
```

### Sample Responses

#### 200 OK

Personnes candidates classées correspondant au recadrage du visage.

```json
{
  "id": "SC01",
  "data": [
    {
      "id": "person_id",
      "name": "John Doe",
      "score": 0.91,
      "thumbnails": [
        {
          "id": "thumb_id",
          "thumbnail": "<base64>"
        }
      ]
    }
  ],
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "January 16, 2024 3:44 PM"
  }
}
```

#### 409 MissingParameter

```json
{
  "message": "\"min_score\" is required",
  "code": "MissingParameter"
}
```

#### 401 Unauthorized

```json
{
  "message": "Authentication required",
  "code": "UNAUTHORIZED"
}
```

## Documentation associée

1. **[Recherche faciale (1:N)](/verifik-fr/biometrics/search)** — recherche standard dans une galerie avec des images de visage complètes (`min_score` `0.2`–`1`).
2. **[Recherche faciale 1:N (en direct)](/verifik-fr/biometrics/search-live-face)** — vivacité sur l'image probe, puis recherche 1:N.
3. **[Recherche faciale 1:N (utilisateur actif)](/verifik-fr/biometrics/search-active-user)** — recherche 1:N sans vivacité pour les sessions actives.
4. **[Vérifier un visage (1:1)](/verifik-fr/biometrics/verify-face)** — comparez des recadrages ou des images avec l'identifiant d'une personne déjà enregistrée.
5. **[Détection de visage](/verifik-fr/biometrics/face-validation)** — détectez les visages dans une image avant de lancer la recherche.
6. **[Lister toutes les personnes](/verifik-fr/resources/list-all-persons)** — consultez les personnes enregistrées et leurs métadonnées pour votre client.

Référence Markdown en texte brut

### Endpoint

```
POST https://api.verifik.co/v2/face-recognition/search/crops
```

- En-têtes : `Content-Type: application/json`, `Authorization: Bearer <token>`
- Corps requis : `images`, `min_score` (`0.5`–`1.0`), `search_mode`. Facultatif : `collection_id`, `max_results`.
