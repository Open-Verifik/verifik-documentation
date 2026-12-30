---
id: data-retention
title: "Conservation des données et confidentialité"
sidebar_label: "Conservation des données et confidentialité"
description: "Configurez dans Verifik le cycle de vie automatisé du stockage, le masquage des données personnelles, le chiffrement et la conformité RGPD / Habeas Data."
slug: /smartenroll/data-retention
---

import { Shield, Clock, Lock, Trash2, Key, Database, RefreshCw, AlertTriangle } from 'lucide-react';

# Conservation des données et confidentialité

Verifik propose des politiques de conservation configurables et des mécanismes de purge automatisés pour aider les organisations à respecter les réglementations mondiales, dont le **RGPD (Règlement général sur la protection des données)**, la **Ley 1581 de Colombie (Habeas Data)** et les normes de minimisation des données **ISO 27001**.

Grâce à des contrôles de conservation par type de média, les organisations peuvent stocker les images le moins longtemps possible, masquer les données personnelles (PII), chiffrer les données sensibles extraites et effectuer des suppressions définitives par API ou par tâches automatisées.

---

## Fonctionnalités principales

<div className="row">
  <div className="col col--4">
    <div className="card">
      <div className="card__header">
        <h3><Shield size={20} style={{display: 'inline', marginRight: '8px', color: '#3b82f6'}} />Granular Retention Modes</h3>
      </div>
      <div className="card__body">
        <p>Choose between <code>store</code>, <code>ephemeral</code>, and <code>none</code> per document type and media category.</p>
      </div>
    </div>
  </div>
  <div className="col col--4">
    <div className="card">
      <div className="card__header">
        <h3><Lock size={20} style={{display: 'inline', marginRight: '8px', color: '#10b981'}} />Encrypted OCR & PII Masking</h3>
      </div>
      <div className="card__body">
        <p>Credit-card style masking for dashboard reviews, with AES-256-GCM encryption for automated government matching.</p>
      </div>
    </div>
  </div>
  <div className="col col--4">
    <div className="card">
      <div className="card__header">
        <h3><Clock size={20} style={{display: 'inline', marginRight: '8px', color: '#f59e0b'}} />Automated Purge & Redaction</h3>
      </div>
      <div className="card__body">
        <p>Scheduled background workers delete DigitalOcean Spaces objects, unset PII, and record tamper-evident audit logs.</p>
      </div>
    </div>
  </div>
</div>

<div className="row" style={{marginTop: '1.5rem'}}>
  <div className="col col--4">
    <div className="card">
      <div className="card__header">
        <h3><Trash2 size={20} style={{display: 'inline', marginRight: '8px', color: '#ef4444'}} />Right to Erasure (GDPR)</h3>
      </div>
      <div className="card__body">
        <p>Dedicated single-record and bulk erasure endpoints permanently delete images and identity fields upon request.</p>
      </div>
    </div>
  </div>
  <div className="col col--4">
    <div className="card">
      <div className="card__header">
        <h3><RefreshCw size={20} style={{display: 'inline', marginRight: '8px', color: '#8b5cf6'}} />Webhook Hold Windows</h3>
      </div>
      <div className="card__body">
        <p>Guaranteed 24h to 72h safety floor to ensure webhook deliveries and retries complete before purging data.</p>
      </div>
    </div>
  </div>
  <div className="col col--4">
    <div className="card">
      <div className="card__header">
        <h3><Database size={20} style={{display: 'inline', marginRight: '8px', color: '#06b6d4'}} />Isolated Spaces Storage</h3>
      </div>
      <div className="card__body">
        <p>All KYC uploads are isolated by client and project IDs under strictly scoped hierarchical keys.</p>
      </div>
    </div>
  </div>
</div>

---

## Modes de conservation

Verifik prend en charge trois modes de stockage, configurables par compte, projet ou flux de projet :

| Mode | Comportement | Usage recommandé |
| :--- | :--- | :--- |
| **`store`** | Conserve les fichiers dans DigitalOcean Spaces pendant une durée définie (`retentionHours`). Sans `retentionHours`, les fichiers sont conservés sans limite, jusqu'à un changement de politique ou une suppression manuelle. | Audit à long terme, nouvelle vérification KYC, conformité bancaire réglementée. |
| **`ephemeral`** | Conserve temporairement les images pendant la session active. Une fois le webhook livré ou la session terminée (plus la fenêtre de rétention des webhooks), les objets sont purgés. | Vérification à court terme lorsque des systèmes en aval archivent les fichiers. |
| **`none`** | **Mode sans stockage**. Les numérisations sont traitées en mémoire. Les images ne sont pas stockées de façon permanente dans DigitalOcean Spaces. Les résultats sont renvoyés de façon synchrone à l'appelant. | Haute sécurité, conformité RGPD stricte, exigences d'absence totale de persistance. |

---

## Types de médias détaillés

La conservation peut être réglée par type de média :

1. **`documentImages`** : photos recto et verso du document prises lors de la numérisation.
2. **`faceImages`** : photos du visage et selfies pris lors de l'enrôlement biométrique et des contrôles de vivacité. *(Remarque : pendant une inscription active, les images temporaires du visage sont conservées jusqu'à la fin de la comparaison.)*
3. **`ocrExtraction`** : données textuelles extraites du document.
4. **`documentLiveness`** : photos de présence physique du document et images d'analyse d'inclinaison.

---

## Masquage OCR et chiffrement AES-256-GCM

Pour concilier conformité et examen opérationnel, Verifik utilise un modèle de sécurité OCR à deux niveaux :

1. **`documentNumber` racine non masqué** : le numéro de document de premier niveau est stocké en clair pour permettre l'indexation, la recherche exacte d'utilisateurs et le rapprochement d'audit.
2. **Affichage masqué (`OCRExtraction`)** : les données personnelles de l'extraction (numéro de document, noms, adresse) sont masquées comme une carte bancaire (p. ex. `10****2104|RS**DLXD` ou `JU*N MI***L`). Les réviseurs peuvent ainsi identifier le document dans Smart-Agent sans voir toutes les données personnelles.
3. **Chiffrement AES-256-GCM (`encryptedOcr`)** : l'OCR brut complet est chiffré avec la `RETENTION_PRIVATE_KEY` du client ou du système, un vecteur d'initialisation (IV) aléatoire de 12 octets et une balise d'authentification.
4. **Déchiffrement à la demande** : les étapes de vérification comme `nameValidation` et les consultations officielles (`colombia_api_identity_lookup`, `getCitizenByCountry`) déchiffrent les données en mémoire, à la demande, pour comparer les noms.
5. **Purge à 30 jours** : l'OCR brut chiffré est purgé automatiquement après 30 jours (`retention.encryptedOcrPurgeAfter`), ce qui détruit définitivement les données personnelles brutes tout en conservant l'enregistrement masqué pour l'historique d'audit.

---

## Durée minimale de rétention pour les webhooks

En mode `ephemeral` ou `none`, Verifik applique une **fenêtre de rétention des webhooks de 24 heures** minimum (configurable jusqu'à 72 heures). 

Cela garantit que :
- Si l'endpoint webhook d'un client est momentanément injoignable, les nouvelles tentatives (jusqu'à environ 23 heures) auront toujours accès aux données jusqu'à la livraison.
- Une fois le dernier webhook confirmé, le compte à rebours de la purge démarre.

---

## Hiérarchie d'héritage des politiques

Les politiques s'appliquent par hiérarchie, avec des limites de sécurité strictes :

```
System Defaults ➔ Client Account ➔ Project Override ➔ Project Flow Override
```

> [!IMPORTANT]
> > **Plancher de conformité :** une politique moins restrictive ne peut pas remplacer une politique parente plus restrictive. Par exemple, si un compte impose le mode `none`, un flux de projet enfant ne peut pas revenir au mode `store`.

---

## Droit à l'effacement et suppression manuelle

Les organisations peuvent déclencher un effacement immédiat via l'API :

- **Effacer uniquement les images** : `DELETE /v2/document-validations/:id/files` supprime les objets Spaces tout en conservant le score et le statut de vérification pour la facturation.
- **Effacer les données d'un inscrit (RGPD)** : `DELETE /v2/app-registrations/:id/data` efface définitivement toutes les images, selfies et données personnelles d'un inscrit.
- **Effacement groupé** : `POST /v2/data-retention/erase` lance une purge asynchrone de tout le projet avant une date donnée.
