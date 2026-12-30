# Forfaits et tarifs

> Les forfaits d'abonnement globaux unifiés de Verifik (Pay-as-you-go, SmartBasic, SmartPlus, SmartBusiness, SmartEnterprise), qui couvrent SmartCheck, SmartEnroll + HumanID, SmartAccess, SmartFleet, SmartScan et la vivacité documentaire.
> Canonical docs: https://docs.verifik.co/verifik-fr/plans-and-pricing/

Verifik utilise un modèle d'**abonnement global unifié** : un seul forfait par espace de travail débloque des remises par appel sur **tous les produits Verifik**, sans forfaits distincts pour SmartCheck, SmartEnroll, SmartAccess et SmartFleet.

---

## Niveaux de l'abonnement global unifié

| Forfait | Mensuel | Annuel *(2 mois offerts)* | Produits inclus | Idéal pour |
| --- | ---: | ---: | --- | --- |
| **Paiement à l'usage** | **0 $ / mois** | — | Toutes les API au tarif catalogue (recharge minimale de crédits : `$10`) | Prototypes, équipes à faible volume et tests |
| **SmartBasic** | **129 $ / mois** | **1 290 $ / an** | SmartCheck, SmartEnroll + HumanID, SmartAccess, SmartFleet, SmartScan, vivacité documentaire | Applications en croissance et premiers parcours KYC/KYB |
| **SmartPlus** | **299 $ / mois** | **2 990 $ / an** | Tous les produits, avec des remises par appel plus élevées et un support prioritaire | Plateformes fintech, de mobilité et places de marché en expansion |
| **SmartBusiness** | **649 $ / mois** | **6 490 $ / an** | Tous les produits, avec des remises unitaires pour gros volumes et un support dédié | Équipes de vérification d'entreprise à fort débit |
| **SmartEnterprise** | **1 300 $ / mois** | **13 000 $ / an** | Remises par appel maximales (par ex. `$0.04` par document pour la vivacité documentaire), SLA sur mesure et conformité d'entreprise | Institutions financières réglementées et flottes mondiales |

> **INFO: Un seul forfait pour toute la plateforme**
Passer à un abonnement unifié supérieur réduit automatiquement vos tarifs unitaires par appel sur :
- **SmartCheck** : plus de 240 endpoints documentés d'identité, d'entreprise (KYB), de véhicules et circulation, et d'antécédents dans 51 pays
- **SmartEnroll + HumanID** : inscription KYC/KYB hébergée ou auto-hébergée avec des identifiants HumanID unifiés à divulgation nulle de connaissance
- **SmartAccess** : authentification sans mot de passe, passkeys, liens magiques, MFA et sessions OIDC. Les **50 000 premières personnes par mois sont gratuites avec tous les forfaits** ([tarifs SmartAccess](#smartaccess-pricing))
- **SmartFleet** : règles et alertes de surveillance continue des véhicules et des conducteurs d'une flotte
- **SmartScan (Scan Agent et Scan Prompt)** : OCR de documents par IA et historique des validations
- **Vivacité documentaire** : protection contre la falsification de documents en 4 contrôles (de `$0.24` en Pay-as-you-go à `$0.04` par document avec SmartEnterprise ; rapport d'expertise par IA facultatif inclus pour `$0` de plus)

---

## Exemple de prix unitaires : vivacité documentaire

| Forfait | Prix / document | 1 contrôle | 2 contrôles | 3 contrôles | Les 4 contrôles |
| --- | ---: | ---: | ---: | ---: | ---: |
| **Paiement à l'usage** | `$0.24` | `$0.06` | `$0.12` | `$0.18` | `$0.24` |
| **SmartBasic** | `$0.19` | `$0.0475` | `$0.095` | `$0.1425` | `$0.19` |
| **SmartPlus** | `$0.14` | `$0.035` | `$0.07` | `$0.105` | `$0.14` |
| **SmartBusiness** | `$0.09` | `$0.0225` | `$0.045` | `$0.0675` | `$0.09` |
| **SmartEnterprise** | `$0.04` | `$0.01` | `$0.02` | `$0.03` | `$0.04` |

Les vérifications auprès des registres officiels dans SmartCheck commencent à **0,05 $** par appel (prix catalogue médian : **0,30 $**). Certains registres tiers spécialisés gardent un tarif fixe pour tous les niveaux ; consultez toujours les prix en direct de chaque endpoint pour votre espace de travail avant de lancer des traitements en masse.

---

## Tarifs SmartAccess {#smartaccess-pricing}

**Les 50 000 premières personnes qui se connectent chaque mois sont gratuites avec tous les forfaits, y compris Pay-as-you-go.** Les connexions par passkey et lien magique n'ont pas de frais par connexion. Les codes par e-mail, SMS et WhatsApp sont payés avec vos crédits. Ajoutez **HumanID** lorsque vous avez besoin de la preuve qu'une personne réelle et vérifiée se connecte, et payez par utilisateur actif ou par contrôle.

| Forfait | Personnes gratuites / mois | Chaque personne au-delà de 50 000 | HumanID par utilisateur actif / mois | HumanID par contrôle | Remise HumanID |
| --- | ---: | ---: | ---: | ---: | ---: |
| **Paiement à l'usage** | 50,000 | `$0.02` | `$0.20` | `$0.10` | — |
| **SmartBasic** | 50,000 | `$0.015` (25 % de remise) | `$0.19` | `$0.095` | 5 % de remise |
| **SmartPlus** | 50,000 | `$0.012` (40 % de remise) | `$0.17` | `$0.085` | 15 % de remise |
| **SmartBusiness** | 50,000 | `$0.009` (55 % de remise) | `$0.15` | `$0.075` | 25 % de remise |
| **SmartEnterprise** | 50,000 | `$0.005` (75 % de remise) | `$0.14` | `$0.07` | 30 % de remise |

- **Par utilisateur actif (recommandé) :** un seul débit par personne et par mois civil, avec un nombre illimité de connexions HumanID ce mois-là.
- **Par contrôle :** un débit pour chaque connexion HumanID réussie.

Un utilisateur actif coûte toujours le même prix que deux contrôles : **le tarif par utilisateur actif est donc plus avantageux dès la troisième connexion du mois, avec tous les forfaits**.

> **TIP: Exemple**
1 000 personnes qui se connectent chacune 8 fois par mois avec HumanID coûtent **200 $** par utilisateur actif ou **800 $** par contrôle en Pay-as-you-go. Avec SmartBusiness, le même mois coûte **150 $** par utilisateur actif.

Le montant mensuel de chaque forfait payant vous est aussi rendu sous forme de crédits, à dépenser sur n'importe quel produit Verifik. Consultez les [tarifs SmartAccess en détail](/verifik-fr/smartaccess#pricing) pour savoir ce qui compte comme une personne, le réglage de projet `humanIdBilling` et les règles de facturation.

---

## Consulter votre forfait actif et les prix des endpoints en direct

### Via l'API REST
- **Lister les forfaits d'abonnement unifiés** : `GET https://api.verifik.co/v2/subscription-plans`
- **Consulter votre forfait actif** : `GET https://api.verifik.co/v2/client-subscription-plans/current`
- **Consulter le coût par appel sur les API compatibles** : ajoutez `?includeCost=true` pour recevoir les crédits exacts débités dans les métadonnées de la réponse.

### Via Verifik MCP (découverte gratuite)
Les agents IA connectés à `https://mcp.verifik.co/mcp` peuvent consulter votre niveau exact et les prix des endpoints pour **0 $** :
- `verifik_account_status` : renvoie le niveau d'abonnement actif, le solde de crédits et le mode sandbox.
- `verifik_list_subscription_plans` / `verifik_get_my_subscription` : liste les niveaux unifiés et les remises de votre abonnement actif.
- `verifik_get_feature` : renvoie le prix exact en crédits de n'importe quel endpoint du catalogue pour votre niveau actuel.

---

## Règles de facturation et maîtrise des coûts

- **Mode Sandbox (`$0.00`)** : testez vos intégrations sans débiter de crédits lorsque votre compte ou votre jeton est en mode Sandbox.
- **Aucun débit pour les vérifications non exécutées** : les refus de validation préalable (`400`, `409`, `413`, `422`) et l'indisponibilité de la source (`503`) rendent les crédits automatiquement. Consultez la [politique de facturation](/verifik-fr/legal/billing-policy) pour les conditions complètes.
- **Centres de coûts et budgets par sous-équipe** : plafonnez les dépenses par service ou intégration dans les [centres de coûts Smart-Agent](https://ai.verifik.co/settings/cost-centers).
- **Page des tarifs en direct** : consultez les tarifs commerciaux actuels sur [verifik.co/en/pricing](https://verifik.co/en/pricing/).

## Ressources associées

- [Politique de facturation](/verifik-fr/legal/billing-policy) : règles détaillées des crédits, des requêtes dynamiques et des remboursements
- [Tarifs et fiabilité de la vivacité documentaire](/verifik-fr/resources/document-liveness/capture-pricing-and-reliability)
- [Configuration IA et MCP](/verifik-fr/ai/mcp) : consultation gratuite du compte et des prix pour les agents IA
