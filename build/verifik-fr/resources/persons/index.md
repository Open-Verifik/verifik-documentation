# Personnes

> Gérez les fiches de personnes et les données biométriques dans votre système de vérification

> Canonical docs: https://docs.verifik.co/verifik-fr/resources/persons/
### Présentation

L'API Persons de **reconnaissance faciale** vous permet de créer, lister, récupérer, mettre à jour et supprimer les fiches de personnes utilisées pour l'enrôlement, la recherche et la vérification. Chaque fiche comprend généralement un **name**, des **images** (base64), des données démographiques facultatives, des **collections** et des champs côté serveur comme **`faceEncodings`**.

Pour la référence complète des champs, voir [L'objet Person](/verifik-fr/resources/the-person-object).

### Endpoints de l'API

Chemin de base : `https://api.verifik.co/v2/face-recognition/persons`

| Action | Méthode et chemin | Documentation |
| --- | --- | --- |
| Créer | `POST /v2/face-recognition/persons` | [Créer une personne](/verifik-fr/resources/create-a-person) |
| Créer avec détection de vivacité | `POST /v2/face-recognition/persons/search-live-face` | [Créer une personne avec détection de vivacité](/verifik-fr/resources/create-a-person-with-liveness) |
| Rechercher par nom | `GET /v2/face-recognition/persons/lookup` | [Rechercher une personne par nom](/verifik-fr/resources/lookup-a-person) |
| Lister | `GET /v2/face-recognition/persons` | [Lister toutes les personnes](/verifik-fr/resources/list-all-persons) |
| Récupérer | `GET /v2/face-recognition/persons/{id}` | [Récupérer une personne](/verifik-fr/resources/retrieve-a-person) |
| Mettre à jour | `PUT /v2/face-recognition/persons/{id}` | [Mettre à jour une personne](/verifik-fr/resources/persons/update-a-person) |
| Supprimer | `DELETE /v2/face-recognition/persons/{id}` | [Supprimer une personne](/verifik-fr/resources/persons/delete-a-person) |

### Statut de la personne (champ `status`)

Valeurs courantes pour les listes et les filtres :

- **`active`** : personne enrôlée et utilisable dans les flux de correspondance
- **`inactive`** : non utilisée pour les nouvelles opérations
- **`pending`** : fiche pas entièrement traitée ou approuvée

### Cas d'usage

- **Onboarding** : enrôlez les utilisateurs à partir de la capture de leur pièce d'identité ou d'une capture en direct
- **Déduplication** : détection de vivacité et recherche avant de créer un doublon
- **Accès et fraude** : maintenez une galerie par collection ou par projet
