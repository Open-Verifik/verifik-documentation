# L'objet Collection

> Canonical docs: https://docs.verifik.co/verifik-fr/resources/the-collection-object/
### Présentation

Une collection est l'espace où sont stockés tous les visages générés par les services de détection de vivacité de Verifik. La plupart des services ont besoin d'une collection pour fonctionner ; il est donc essentiel de savoir en créer une et la manipuler via l'API.

### Attributs

#### `name`
**Type :** String
**Requis :** Oui

Nom à donner à la collection.

#### `description`
**Type :** String
**Requis :** Non

Brève description de l'usage de la collection ou toute note à conserver.

#### `_id`
**Type :** string (identifiant de ressource)
**Requis :** Oui

Identifiant unique de la collection.

#### `deleted`
**Type :** Boolean
**Requis :** Oui

Indique si la collection a été marquée comme supprimée (indicateur de suppression logique, le cas échéant).

#### `project`
**Type :** string (identifiant de référence)
**Requis :** Non

Référence au modèle Project lorsque la collection est liée à un projet précis.

#### `client`
**Type :** string (identifiant de référence)
**Requis :** Oui

Référence au modèle Client, qui relie la collection à un compte client précis.

#### `code`
**Type :** String
**Requis :** Oui

Code unique (UUID) de la collection utilisé dans les opérations d'API avec le moteur facial (parfois appelé identifiant de collection dans d'autres services).

#### `createdAt`
**Type :** Date
**Requis :** Oui

Horodatage de création de la collection.

#### `updatedAt`
**Type :** Date
**Requis :** Oui

Horodatage de la dernière mise à jour de la collection.

#### `__v`
**Type :** Number
**Requis :** Oui

Clé de version du document de la collection.

### Exemple d'objet

```json
{
  "_id": "65b9592267cc4f096dbe743d",
  "deleted": false,
  "name": "Ejemplo Ene 30",
  "project": "65b955fe0577440932c77481",
  "description": "default collection for project 65b955fe0577440932c77481",
  "client": "6158e492dd0767a2b8b3f829",
  "code": "d96db430-27d2-4f43-bcff-c4b239ac6d2e",
  "updatedAt": "2024-01-30T20:16:34.841Z",
  "createdAt": "2024-01-30T20:16:34.841Z",
  "__v": 0
}
```
