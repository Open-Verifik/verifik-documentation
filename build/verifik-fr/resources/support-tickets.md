# Tickets d'assistance

> Gérer les tickets de support et les échanges avec le service client

> Canonical docs: https://docs.verifik.co/verifik-fr/resources/support-tickets/
### Présentation

Les tickets de support sont essentiels pour gérer les demandes du service client et l'assistance technique. Le système de tickets de Verifik vous aide à suivre et résoudre efficacement les problèmes des clients.

#### Principaux composants

-   **Gestion des tickets** - Créer et suivre les tickets de support
-   **Système de fils** - Conserve l'historique des conversations
-   **Niveaux de priorité** - Classer les tickets par urgence
-   **Suivi du statut** - Suivre l'avancement de la résolution
-   **Pièces jointes** - Envoi de documents pris en charge
-   **Système d'attribution** - Attribuer les tickets aux agents de support

### Fonctionnement des tickets d'assistance

Chaque ticket de support représente un échange unique avec le service client et regroupe les problèmes, questions et demandes de l'utilisateur. Lorsqu'une personne envoie une demande, Verifik crée un ticket pour gérer tout le processus, de l'envoi initial à la résolution.

1. **Création** - Les clients ou l'équipe créent des tickets via l'API
2. **Classement** - Les tickets sont classés par type et priorité
3. **Attribution** - Les tickets peuvent être attribués à des agents de support
4. **Communication** - Les messages sont ajoutés au ticket sous forme de fils
5. **Résolution** - Les tickets passent par différents statuts jusqu'à leur résolution
6. **Clôture** - Les tickets résolus sont clos avec des notes de résolution

### Ce que suivent les tickets d'assistance

Les tickets de support constituent un système de suivi complet des échanges avec le service client :

#### Informations du ticket

-   Titre et description
-   Catégorie et niveau de priorité
-   Statut actuel
-   Dates de création et de mise à jour
-   Agent d'assistance assigné

#### Processus d'assistance

-   Évolution du statut (open → in_progress → resolved → closed)
-   Escalade de priorité
-   Affectation d'un agent
-   Suivi de la résolution

#### Communication

-   Fils de messages entre le client et le support
-   Notes et commentaires internes
-   Pièces jointes
-   Horodatage des réponses

### Endpoints de l'API

#### Créer un ticket de support

**POST** `/v2/support-tickets`

Crée un ticket de support avec les informations indiquées.

#### Récupérer un ticket de support

**GET** `/v2/support-tickets/:id`

Récupère les détails d'un ticket de support.

#### Lister tous les tickets de support

**GET** `/v2/support-tickets`

Liste tous les tickets de support, avec filtres facultatifs.

### Structure de l'objet ticket d'assistance

Pour en savoir plus sur l'objet Ticket de support et ses propriétés, consultez [L'objet Ticket de support](/verifik-fr/resources/the-support-ticket-object).

### Cas d'usage

-   **Support client** - Gérer et suivre les demandes du service client
-   **Résolution des problèmes** - Simplifiez les processus de résolution
-   **Gestion du SLA** - Suivre les délais de réponse et les indicateurs de résolution
-   **Communication** - Maintenir une communication claire avec les utilisateurs
