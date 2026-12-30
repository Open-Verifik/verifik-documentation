# L'objet Data Retention Policy

> L'objet Data Retention Policy définit la durée de stockage, les modes et le comportement de purge selon les types de médias.

> Canonical docs: https://docs.verifik.co/verifik-fr/resources/data-retention/the-data-retention-policy-object/
### Présentation

L'objet Data Retention Policy représente les règles de stockage appliquées à votre compte, à vos projets ou à des flux de projet précis. Il détermine si les images KYC et les données personnelles sont conservées indéfiniment, stockées pendant une durée définie ou supprimées dès la vérification effectuée.

### Attributs

#### `mode`
**Type :** String
**Valeurs :** `"store"` | `"ephemeral"` | `"none"`
**Par défaut :** `"store"`

Mode de stockage principal de l'entité. Défini au niveau supérieur, il sert de mode par défaut pour tous les sous-types.

#### `types`
**Type :** Object
**Requis :** Oui

Règles de conservation détaillées par type de média. Contient les sous-objets suivants :

- **`types.documentImages`** : photos du recto et du verso du document.
- **`types.faceImages`** : photos du visage et selfies pris lors de la validation biométrique.
- **`types.ocrExtraction`** : données textuelles extraites du document.
- **`types.documentLiveness`** : photos d'inclinaison du document et de contrôle de vivacité.

Chaque sous-objet contient :
* `mode` (String): `"store"` | `"ephemeral"` | `"none"`
* `retentionHours` (Number ou null) : nombre d'heures de conservation des médias stockés. `null` ou absent signifie une conservation illimitée, jusqu'à un effacement manuel.

#### `webhookHoldHours`
**Type :** Number
**Par défaut :** `24`
**Minimum :** `24`
**Maximum :** `72`

Délai de sécurité, en heures, pendant lequel les données en mode `ephemeral` ou `none` sont conservées afin de garantir la réussite des notifications webhook et de leurs nouvelles tentatives avant la suppression.

#### `allowManualDelete`
**Type :** Boolean
**Par défaut :** `true`

Indique si les administrateurs et les clients API autorisés peuvent appeler les endpoints d'effacement manuel sur des enregistrements individuels.

---

### Exemple d'objet de politique

```json
{
  "mode": "store",
  "types": {
    "documentImages": {
      "mode": "store",
      "retentionHours": 720
    },
    "faceImages": {
      "mode": "ephemeral",
      "retentionHours": null
    },
    "ocrExtraction": {
      "mode": "store",
      "retentionHours": null
    },
    "documentLiveness": {
      "mode": "none",
      "retentionHours": null
    }
  },
  "webhookHoldHours": 24,
  "allowManualDelete": true
}
```
