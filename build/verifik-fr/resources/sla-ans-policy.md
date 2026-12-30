# Accord de niveau de service (SLA / ANS)

> Objectifs officiels de délai de réponse et de résolution, horaires ouvrés et règles des tickets ouverts par l'équipe.

> Canonical docs: https://docs.verifik.co/verifik-fr/resources/sla-ans-policy/
### Présentation

Verifik propose des accords de niveau de service (SLA / *Acuerdos de Nivel de Servicio - ANS*) clairs et garantis pour l'assistance technique, les questions de facturation et la gestion des incidents de production. Chaque ticket créé sur notre plateforme de support est suivi par un moteur de conformité automatisé qui mesure le délai de première réponse et le délai de résolution complète.

---

### Niveaux de priorité et engagements de service

Les demandes de support sont réparties en trois niveaux de priorité officiels :

| Priorité | Objectif de première réponse | Délai de résolution cible | Plage de couverture |
| :--- | :--- | :--- | :--- |
| **Critique (`critical`)** | **< 1 heure** | **< 24 heures** | **24h/24 et 7j/7 (astreinte)** |
| **Élevée (`high`)** | **< 4 heures ouvrées** | **< 2 jours ouvrés (18h)** | **Heures ouvrées** |
| **Normale / basse (`low`)** | **< 8 heures ouvrées** | **< 5 jours ouvrés (45h)** | **Heures ouvrées** |

> [!NOTE]
> > Pour les clients Enterprise titulaires d'un contrat **Premium Support**, le décompte est continu 24h/24 et 7j/7 (`slaContinuous: true`) pour tous les niveaux de priorité.

---

### Heures ouvrées et jours fériés observés

Pour les tickets de priorité **haute** et **normale / basse**, le décompte du SLA court pendant les horaires officiels du support :

- **Horaires ouvrés :** du lundi au vendredi, de **08:00 à 17:00** (America/Bogota, UTC-5).
- **Envoi hors horaires :** pour les tickets envoyés après 17:00 ou le week-end, le décompte du SLA commence à **08:00 America/Bogota le jour ouvré suivant**.
- **Jours fériés reconnus :** le décompte est automatiquement suspendu pendant les jours fériés fédéraux et nationaux bancaires observés en **Colombie**, aux **États-Unis** et au **Canada**.

---

### Politique relative aux tickets sortants ouverts par le personnel

Pour améliorer la communication, l'équipe Verifik et ses assistants automatisés (comme Pam AI) ouvrent parfois des tickets proactifs directement sur les comptes clients. Exemples courants :
- Messages de bienvenue dans un nouvel espace de travail (p. ex. *Bienvenida a Verifik*).
- Examens proactifs des documents KYC et de vérification.
- Avis de maintenance planifiée et de sécurité de la plateforme.
- Annonces de fonctionnalités et recommandations d'optimisation.

#### Application du SLA aux tickets sortants :
1. **Le chronomètre reste inactif (`slaAnchorAt: null`) :**
   Comme ces tickets relèvent d'une prise de contact proactive, sans demande client en attente, le décompte de l'ANS ne démarre **pas** à la création. Les échéances (`firstResponseDueAt`, `resolutionDueAt`) restent à `null` et le ticket n'est jamais marqué comme en dépassement.
2. **Le chronomètre démarre à la réponse du client :**
   Si le client répond à un ticket sortant par une question ou une demande, le décompte de l'ANS démarre aussitôt, à l'horodatage de son message (`slaAnchorAt = clientReply.createdAt`).
3. **Calcul des réponses :**
   Le message initial de l'équipe ne consomme pas le délai de réponse ; la réponse suivante de l'équipe Verifik est comptée comme première réponse officielle.

---

### Suivi et statut via l'API

Lorsque vous récupérez des tickets via `GET /v2/support-tickets/{id}`, les champs de métadonnées SLA suivants sont disponibles :

- **`slaAnchorAt`** : horodatage exact du début du décompte du SLA.
- **`firstResponseDueAt`** : échéance de la première réponse de l'équipe.
- **`resolutionDueAt`** : échéance de résolution du ticket.
- **`firstRespondedAt`** : horodatage de la première réponse éligible de l'équipe.
- **`slaBreached`** : indicateur booléen (`true` ou `false`) précisant si une échéance a été dépassée.
