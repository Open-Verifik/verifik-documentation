# Guide visuel de SmartReports

> Guide illustré pas à pas de l'espace SmartBatch, des packs du mode simple, de Verifik Default Studio, du Custom PDF Builder et des aperçus sans crédits.
> Canonical docs: https://docs.verifik.co/verifik-fr/smart-reports/visual-walkthrough/

Suivez ce guide complet pour créer, concevoir, prévisualiser et livrer un SmartReport dans le **portail Smart-Agent**, du choix des vérifications à l'export d'un PDF prêt à imprimer. Les images sont en anglais.

> **TIP: Explorez sans risque en Sandbox**
Passez le sélecteur de la barre supérieure sur **Sandbox** pendant que vous concevez ou prévisualisez des modèles. Les aperçus et les PDF d'exemple en Sandbox utilisent des données simulées et coûtent **`$0.00`** : aucun crédit réel n'est débité et aucune donnée personnelle réelle n'est consultée.

```mermaid
flowchart LR
    A["1. Espace SmartBatch\n(Cartes / Tableau)"] --> B["2. Choisir les vérifications\n(Mode simple)"]
    B --> C{"3. Choisir le mode de conception"}
    C -->|"Option A (par défaut)"| D["4. Verifik Default Studio\n(Dossier A4 verrouillé)"]
    C -->|"Option B (avancée)"| E["5. Custom PDF Builder\n(Canevas libre)"]
    D --> F["6. Prévisualiser ($0.00)\net livrer"]
    E --> F
```

---

## 1. Gérer et filtrer les flux dans l'espace SmartBatch

Ouvrez **SmartReports → SmartBatch** (`/smart-batch/workspace`) pour voir au même endroit toutes vos configurations et tous vos modèles de rapport enregistrés.

- **Les plus récents d'abord :** vos propres configurations sont triées selon la dernière mise à jour de la configuration et de son modèle de rapport associé, avant les préréglages système non clonés.
- **Filtrage rapide :** recherchez par nom, ID, pays ou endpoint ; filtrez par mode de conception du rapport (**All** / **Verifik Default** / **PDF Builder**), pays ou équipe.
- **Vue Cards ou Table :** passez des cartes visuelles (avec les endpoints et les vignettes des rapports) à un tableau opérationnel compact.

![Espace SmartBatch en vue Cards avec la recherche, les filtres de mode, la configuration propre en premier et les modèles prêts à l](/img/smartreports/01-workspace-cards.png)

### Vue Table et modèles prêts à l'emploi

Cliquez sur **Table** dans la barre d'outils pour une vue dense avec les statuts, le mode de conception, le nombre d'endpoints, l'équipe, la date de mise à jour et les actions rapides. Les modèles **Ready-to-use templates** non clonés apparaissent dans leur propre section en dessous, pour garder vos flux actifs bien lisibles.

![Espace SmartBatch en vue Table avec la section des modèles prêts à l](/img/smartreports/02-workspace-table.png)

---

## 2. Choisir vite les vérifications en mode simple

Cliquez sur **+ Create Configuration** (ou ouvrez `/smart-reports/builder`) pour composer un flux de vérification en quelques secondes :

- Partez d'un préréglage par usage (comme **HR / Employees**, **Landlords / Tenants**, **Compliance / AML** ou **Quick ID Check**).
- Activez ou désactivez les blocs facultatifs de conformité, de PEP ou de listes de surveillance internationales, jusqu'à chaque source.
- Les consultations enchaînées reprennent automatiquement les données d'identité vérifiées du contrôle d'identité principal : l'utilisateur final ne fournit que le type et le numéro de document.

![Mode simple de SmartReports Builder avec les préréglages par usage et les blocs de conformité facultatifs](/img/smartreports/03-simple-mode-packs.png)

---

## 3. Choisir un mode de conception

Pour la mise en page du rapport, choisissez entre deux modes de conception totalement indépendants :

| Option | `renderMode` | Idéal pour |
| --- | --- | --- |
| **Option A : Verifik Default** *(par défaut pour les nouveaux rapports)* | `"system_dossier"` | Dossiers A4 homogènes et prêts à imprimer, dont la mise en page et la pagination ne bougent jamais. |
| **Option B : Custom PDF Builder** | `"builder"` | Mises en page sur mesure de plusieurs pages, avec sections en glisser-déposer, graphiques, filigranes et signatures. |

![Cartes de choix entre l](/img/smartreports/04-design-mode-chooser.png)

---

## 4. Personnaliser la marque et la langue dans Verifik Default Studio

En mode **Verifik Default**, la structure du dossier A4 reste verrouillée pour que chaque PDF s'imprime proprement. Utilisez le panneau de gauche pour personnaliser :

- **Langue du rapport (`ES | EN`) :** traduit les en-têtes, les titres de section, les libellés des champs et les badges d'état du dossier.
- **Marque :** importez votre logo, définissez le nom de votre entreprise, la couleur d'accent (`#RRGGBB`), l'e-mail de contact et le WhatsApp ou téléphone.
- **Résumé Trust Score :** affichez ou masquez le bloc d'en-tête Trust Score.
- **Facturation de la marque blanche :** indique si le retrait du logo Verifik est inclus dans votre forfait (`$0.00 / report`) ou utilise le supplément Starter/PAYG (`+$1.00 USD / report`, débité une seule fois lors de la génération, du téléchargement, de l'envoi ou du lien signé réels ; toujours `$0.00` en aperçu et en Sandbox).

![Verifik Default Studio avec l](/img/smartreports/05-verifik-default-studio.png)

---

## 5. Modifier librement la mise en page dans Custom PDF Builder

Vous préférez un contrôle visuel complet ? Passez à **PDF Builder** avec le sélecteur de mode au-dessus de **Your lookups**. Vous pouvez déplacer, redimensionner et styliser les blocs, ajouter du texte, des formes et des graphiques, configurer des filigranes ou des signatures numériques, et revenir à **Verifik Default** à tout moment.

![Canevas en glisser-déposer du Custom PDF Builder avec le sélecteur de mode au-dessus de Your lookups](/img/smartreports/06-custom-pdf-builder.png)

---

## 6. Prévisualiser, exécuter et livrer

Cliquez sur **Continue →** (ou sur **Preview** dans une carte de configuration ou de modèle) pour examiner le dossier A4 pour **`$0.00`**. Changez `ES | EN` directement dans la barre d'en-tête, puis passez à **3 Deliver** pour générer ou télécharger le PDF, créer un lien signé de courte durée ou envoyer le rapport par e-mail.

![Étape 2 Preview de SmartReport avec le dossier Verifik Default en pleine largeur et le sélecteur ES/EN](/img/smartreports/07-preview-and-deliver.png)

---

## 7. Réutiliser les mises en page depuis Report Templates

Passez à l'onglet **Report Templates** pour gérer vos mises en page réutilisables :

- **My Templates** affiche d'abord vos modèles personnalisés, triés par mise à jour récente, avec un menu `⋮` pour copier les ID, modifier, attribuer des équipes, exporter en JSON ou supprimer.
- **System Presets** permet de prévisualiser ou de cloner en un clic les modèles conçus par Verifik.

![Onglet Report Templates avec My Templates et System Presets et leurs vignettes d](/img/smartreports/08-templates-tab.png)

---

## Étapes suivantes

- [Présentation de SmartReports](/verifik-fr/smart-reports) : architecture, tableaux de prix, règles de facturation de la marque blanche et profils de score.
- [Consulter le droit de marque blanche](/verifik-fr/smart-reports/get-branding-entitlement) : vérifiez par programme si la marque blanche est disponible (`GET /v2/smart-report-templates/branding-entitlement`).
- [Guide de l'API sans interface](/verifik-fr/smart-reports/headless-api-guide) : lancez des rapports et des lots depuis votre backend, sans aucune interface.
