# L'objet Person

> Canonical docs: https://docs.verifik.co/verifik-fr/resources/the-person-object/
### Présentation

L'objet Person représente les individus dans le système de reconnaissance faciale. Il contient toutes les informations nécessaires pour gérer et suivre les personnes dans vos projets Verifik.

### Attributs

#### `name`

**Type :** String
**Requis :** Requis

Nom de la personne à ajouter à la base de données.

#### `gender`

**Type :** String
**Requis :** Requis

Sexe de la personne à ajouter à la base de données. Options : `M` (masculin) ou `F` (féminin).

#### `date_of_birth`

**Type :** Object
**Requis :** Requis

Date de naissance de la personne à ajouter à la base de données.

#### `nationality`

**Type :** String
**Requis :** Requis

Nationalité de la personne à ajouter à la base de données.

#### `images`

**Type :** tableau de String
**Requis :** Requis

Images encodées en Base64 pour la reconnaissance faciale. Vous pouvez en fournir plusieurs pour améliorer la précision.

#### `collections`

**Type :** tableau de string (identifiant de référence)
**Requis :** Facultatif

Tableau des ID de collections associées à cette personne. Les collections aident à organiser les personnes en groupes.

#### `notes`

**Type :** String
**Requis :** Facultatif

Notes supplémentaires sur la personne.

#### `client`

**Type :** string (identifiant de référence)
**Requis :** Requis

Référence au client propriétaire de cette fiche de personne.

#### `status`

**Type :** String
**Requis :** Facultatif

Statut de la fiche de personne. Valeurs possibles :

* `active` - La personne est active dans le système
* `inactive` - La personne est inactive
* `pending` - La fiche de la personne est en attente d'approbation

#### `faceEncodings`

**Type :** Array
**Requis :** Facultatif

Encodages faciaux calculés pour la reconnaissance faciale (générés automatiquement).

#### `createdAt`

**Type :** Date
**Requis :** Requis

Horodatage de création de la fiche de personne.

#### `updatedAt`

**Type :** Date
**Requis :** Requis

Horodatage de la dernière mise à jour de la fiche de personne.

### Exemple d'objet

```json
{
  "_id": "person_123456789",
  "name": "John Doe",
  "gender": "M",
  "date_of_birth": {
    "year": 1990,
    "month": 1,
    "day": 15
  },
  "nationality": "US",
  "images": [
    "base64_encoded_image_1",
    "base64_encoded_image_2"
  ],
  "collections": ["collection_123456789"],
  "notes": "VIP customer",
  "client": "client_123456789",
  "status": "active",
  "faceEncodings": [
    "face_encoding_1",
    "face_encoding_2"
  ],
  "createdAt": "2024-01-15T10:30:00Z",
  "updatedAt": "2024-01-15T10:30:00Z"
}
```

### Endpoints associés

- [Créer une personne](/verifik-fr/resources/create-a-person)
- [Créer une personne avec détection de vivacité](/verifik-fr/resources/create-a-person-with-liveness)
- [Lister toutes les personnes](/verifik-fr/resources/list-all-persons)
- [Récupérer une personne](/verifik-fr/resources/retrieve-a-person)
- [Mettre à jour une personne](/verifik-fr/resources/persons/update-a-person)
- [Supprimer une personne](/verifik-fr/resources/persons/delete-a-person)
