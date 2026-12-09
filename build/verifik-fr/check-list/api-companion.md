# Check List — Guide API

> Enregistrez et chargez des Check Lists avec GET, POST, PUT et DELETE /v2/check-lists
> Canonical docs: https://docs.verifik.co/verifik-fr/check-list/api-companion/

Utilisez cette page lorsque votre **backend** doit enregistrer le même playbook que l’UI Smart-Agent. Pour le parcours produit, voir [Check List](/verifik-fr/check-list).

Le CRUD Check List **n’exécute pas** les consultations et **ne consomme pas** de crédits. Exécuter un service est un appel catalogue normal (la même URL que dans SmartCheck ou Postman).

## Authentification

Chaque route exige un **JWT client** (`Authorization: Bearer …`). Un jeton sans `clientId` renvoie `403` (`Client context required`). Les listes appartiennent à ce client.

## Endpoints

| Méthode | Chemin | Rôle |
| --- | --- | --- |
| `GET` | `/v2/check-lists` | [Lister les checklists](/verifik-fr/check-list/list-all-check-lists) |
| `POST` | `/v2/check-lists` | [Créer une checklist](/verifik-fr/check-list/create-a-check-list) |
| `GET` | `/v2/check-lists/{id}` | [Lire une checklist](/verifik-fr/check-list/retrieve-a-check-list) |
| `PUT` | `/v2/check-lists/{id}` | [Mettre à jour une checklist](/verifik-fr/check-list/update-a-check-list) |
| `DELETE` | `/v2/check-lists/{id}` | [Supprimer une checklist](/verifik-fr/check-list/delete-a-check-list) |

Paramètres de liste : `page`, `perPage` (ou `limit`), et `search` (ou `text`) pour filtrer par nom. Voir [Lister les checklists](/verifik-fr/check-list/list-all-check-lists) pour les deux formes de `200` (avec et sans `page`).

## Champs du corps

| Champ | Signification |
| --- | --- |
| `name` | Obligatoire à la création. 150 caractères max. |
| `countries` | Pays où vous opérez (par exemple `Colombia`). |
| `domains` | Onglets optionnels : `people`, `vehicles`, `businesses`. |
| `featureCodes` | Valeurs `code` AppFeature des services de la liste. |
| `status` | `draft` (défaut) ou `active`. Libellé uniquement — les deux fonctionnent pareil. |

Les `featureCodes` inconnus échouent. Un service dont le pays ne correspond pas à la liste échoue, sauf s’il est mondial (ou si la liste n’a pas encore de pays).

## Exemple de création

```
POST https://api.verifik.co/v2/check-lists
Authorization: Bearer <client-jwt>
Content-Type: application/json
```

```json
{
  "name": "KYC Colombia",
  "countries": ["Colombia"],
  "domains": [],
  "featureCodes": [],
  "status": "draft"
}
```

La réponse est `{ "data": { …checklist } }`. Conservez `data._id`. Quand l’utilisateur ajoute des services, `PUT` le même id avec les nouveaux `featureCodes`.

## Exécuter un service enregistré

Il n’y a **pas** d’endpoint « exécuter la checklist ». Pour chaque code de la liste, appelez l’URL catalogue de cette feature comme dans SmartCheck. Les crédits s’appliquent à ces appels.

Pour envoyer le mélange en fichier ou en file, utilisez [SmartBatch](/verifik-fr/smart-batch) (pays + codes + nom). Check List ne démarre pas le lot.

## Voir aussi

- [Check List](/verifik-fr/check-list) — parcours Smart-Agent
- [SmartBatch](/verifik-fr/smart-batch) — loter les services enregistrés
