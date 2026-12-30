# L'objet Ticket de support

> Canonical docs: https://docs.verifik.co/verifik-fr/resources/the-support-ticket-object/
### Présentation

L'objet Ticket de support représente les tickets et leurs fils de discussion pour l'assistance client et le suivi des problèmes. Il contient toutes les informations nécessaires pour gérer et suivre les demandes de support.

### Attributs

#### `title`

**Type :** String
**Requis :** Oui

Titre ou objet du ticket de support.

#### `description`

**Type :** String
**Requis :** Oui

Description détaillée du problème ou de la demande.

#### `status`

**Type :** String
**Requis :** Oui

Statut actuel du ticket. Valeurs possibles :

* `open` - Le ticket est ouvert et attend une réponse
* `pending` - Le ticket est en attente d'une action
* `in_progress` - Le ticket est en cours de traitement
* `resolved` - Le ticket a été résolu
* `closed` - Le ticket est clos

#### `priority`

**Type :** String
**Requis :** Oui

Niveau de priorité du ticket. Valeurs possibles :

* `low` - Priorité basse
* `medium` - Priorité moyenne
* `high` - Priorité élevée
* `urgent` - Priorité urgente

#### `category`

**Type :** String
**Requis :** Oui

Catégorie du ticket. Valeurs possibles :

* `technical` - Problèmes techniques
* `billing` - Problèmes de facturation et de paiement
* `account` - Problèmes liés au compte
* `feature_request` - Demandes de fonctionnalités
* `general` - Questions générales

#### `client`

**Type :** string (identifiant de référence)
**Requis :** Oui

Référence au client qui a créé le ticket.

#### `assignedTo`

**Type :** string (identifiant de référence)
**Requis :** Non

Référence à l'agent de support chargé du ticket.

#### `threads`

**Type :** Array
**Requis :** Non

Tableau des fils de messages du ticket :

* `author` - Auteur du message
* `message` - Contenu du message
* `timestamp` - Date d'envoi du message
* `type` - Type de message (user, agent, system)

#### `attachments`

**Type :** Array
**Requis :** Non

Tableau des pièces jointes :

* `filename` - Nom du fichier
* `url` - URL d'accès au fichier
* `size` - Taille du fichier en octets
* `type` - Type de fichier / type MIME

#### `tags`

**Type :** Array
**Requis :** Non

Tableau d'étiquettes pour classer et filtrer les tickets.

#### `resolution`

**Type :** String
**Requis :** Non

Détails de la résolution une fois le ticket résolu.

#### `createdAt`

**Type :** Date
**Requis :** Oui

Date et heure de création du ticket.

#### `updatedAt`

**Type :** Date
**Requis :** Oui

Date et heure de la dernière mise à jour du ticket.

#### `resolvedAt`

**Type :** Date
**Requis :** Non

Date et heure de résolution du ticket.

#### `slaAnchorAt`

**Type :** Date
**Requis :** Non

Horodatage du début du décompte de l'accord de niveau de service (ANS / SLA). Pour les tickets ouverts par le client, la valeur par défaut est `createdAt`. Pour les tickets ouverts par l'équipe (messages sortants de Verifik ou de Pam AI), la valeur reste `null` jusqu'à la première réponse du client.

#### `firstResponseDueAt`

**Type :** Date
**Requis :** Non

Échéance visée pour la première réponse de l'équipe. Calculée selon la priorité du ticket et les horaires ouvrés (ou en continu pour les tickets critiques).

#### `resolutionDueAt`

**Type :** Date
**Requis :** Non

Échéance visée pour la résolution du ticket.

#### `firstRespondedAt`

**Type :** Date
**Requis :** Non

Date et heure d'envoi au client de la première réponse éligible de l'équipe.

#### `slaBreached`

**Type :** Boolean
**Requis :** Non
**Par défaut :** `false`

Indique si l'échéance de première réponse ou de résolution a été dépassée.

#### `slaContinuous`

**Type :** Boolean
**Requis :** Non
**Par défaut :** `false`

Indique si le décompte du SLA est continu 24h/24 et 7j/7 (p. ex. priorité critique ou contrat Enterprise Premium Support) au lieu d'être suspendu hors des horaires ouvrés.

### Exemple d'objet

```json
{
  "_id": "671e549f2b84260012e84c91",
  "number": 1678,
  "title": "API Integration Issue",
  "subject": "401 Unauthorized on Biometrics",
  "status": "pending",
  "priority": "high",
  "category": "technical",
  "client": "62e92c64b1f63b9e8fc92c64",
  "assignee": "6abf38677f9941c247005c81",
  "source": "client",
  "threads": [
    {
      "client": "62e92c64b1f63b9e8fc92c64",
      "message": "We are getting 401 errors when calling the biometric validation endpoint.",
      "createdAt": "2026-10-27T14:30:00.000Z",
      "updatedAt": "2026-10-27T14:30:00.000Z"
    }
  ],
  "slaAnchorAt": "2026-10-27T14:30:00.000Z",
  "firstResponseDueAt": "2026-10-27T18:30:00.000Z",
  "resolutionDueAt": "2026-10-29T17:00:00.000Z",
  "firstRespondedAt": null,
  "slaBreached": false,
  "slaContinuous": false,
  "createdAt": "2026-10-27T14:30:00.000Z",
  "updatedAt": "2026-10-27T14:30:00.000Z",
  "resolvedAt": null
}
```
