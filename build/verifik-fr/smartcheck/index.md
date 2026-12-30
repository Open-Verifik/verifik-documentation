# SmartCheck

> Recherchez et testez le catalogue actuel de Verifik par pays : identité, entreprises, véhicules, conducteurs, antécédents, juridique, santé et vote.
> Canonical docs: https://docs.verifik.co/verifik-fr/smartcheck/

**SmartCheck est le catalogue de vérification de Verifik.** Recherchez une source officielle, consultez les champs requis, testez l'endpoint dans Smart-Agent et utilisez le même service via REST, SmartBatch, SmartReports ou MCP.

    **Essayer le catalogue**
    Ouvrez le SmartCheck API Playground, choisissez un endpoint et testez-le avec les identifiants de votre compte.

  [Ouvrir SmartCheck →](https://ai.verifik.co/postman)

## Un catalogue, quatre façons de l'utiliser

    - [SmartCheck](https://ai.verifik.co/postman): Recherchez, filtrez, testez et examinez chaque API de vérification dans le SmartCheck API Playground.

    - [API REST](/verifik-fr/api-reference/overview): Explorez les parcours hébergés, plus de 240 endpoints par pays documentés, SmartBatch et les API de gestion.

    - [SmartBatch](/verifik-fr/smart-batch): Lancez des vérifications répétées depuis un fichier ou l'API, enchaînez les consultations dépendantes et traitez en asynchrone.

    - [MCP Verifik](/verifik-fr/ai/mcp): Permettez à Claude, Cursor, VS Code et aux autres clients MCP de découvrir en toute sécurité les endpoints de votre compte.

## Ce que couvre SmartCheck

- **Identité :** pièces d'identité nationales, documents de résidents étrangers, identifiants fiscaux, licences professionnelles et registres du personnel de santé.
- **Entreprises :** registres du commerce, identifiants fiscaux, insolvabilité, sanctions et recherches sur les bénéficiaires effectifs.
- **Véhicules :** immatriculation, plaque, VIN, assurance, contrôle technique, véhicules volés et registres de transport.
- **Antécédents :** casiers judiciaires, contrôle des PEP, sanctions, listes de surveillance, police, tribunaux et sources de conformité.
- **Registres spécialisés :** vérifications juridiques, de vote, de santé, financières, de conducteurs, de certificats et de communication.

## Comment utiliser un endpoint du catalogue

1. Choisissez un pays et un type de vérification.
2. Ouvrez le guide de l'endpoint et consultez le type de document et les champs requis.
3. Créez ou réutilisez un jeton dans [Smart-Agent, Settings → API Keys](https://ai.verifik.co/settings/api-key).
4. Lancez la vérification de façon interactive dans le [SmartCheck API Playground](https://ai.verifik.co/postman) ou [SmartCheck AI Chat](https://ai.verifik.co/chat).
5. Utilisez la route REST documentée depuis votre backend, ou connectez MCP pour explorer avec l'aide d'un agent.
6. Avant la mise en production, examinez la structure de la réponse, les erreurs, les données de prix et les limites propres à chaque source.

> **TIP: Un catalogue toujours à jour**
La grille de couverture est générée à chaque build de la documentation à partir du menu principal. Les nouveaux endpoints par pays apparaissent ici automatiquement.
