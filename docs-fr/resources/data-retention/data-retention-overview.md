---
id: data-retention-overview
title: "API de conservation des données et de confidentialité"
sidebar_label: "API de conservation des données et de confidentialité"
description: "Endpoints d'API pour gérer les politiques de conservation des données, le droit à l'effacement et les processus de purge automatisés"
slug: /resources/data-retention/data-retention-overview
---

### Présentation

Les API de conservation des données vous permettent de gérer les politiques de stockage, de configurer des cycles de vie conformes au RGPD et au Habeas Data, et d'exécuter des demandes d'effacement manuelles sur des enregistrements individuels ou des projets entiers.

### Endpoints disponibles

| Méthode | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | [`/v2/data-retention/policy`](/verifik-fr/resources/data-retention/retrieve-data-retention-policy) | Récupérer la politique de conservation des données applicable à un compte ou à un projet |
| `PUT` | [`/v2/client-settings/data`](/verifik-fr/resources/data-retention/update-client-retention-policy) | Mettre à jour les paramètres de conservation des données de tout le compte |
| `PUT` | [`/v2/projects/:id/data-retention`](/verifik-fr/resources/data-retention/update-project-retention-policy) | Configurer des dérogations de conservation par projet |
| `DELETE` | [`/v2/document-validations/:id/files`](/verifik-fr/resources/data-retention/delete-document-validation-files) | Effacer les images de documents stockées tout en conservant les résultats de vérification |
| `DELETE` | [`/v2/app-registrations/:id/data`](/verifik-fr/resources/data-retention/delete-app-registration-data) | Droit à l'effacement : supprimer définitivement toutes les images et données personnelles d'une personne inscrite |
| `POST` | [`/v2/data-retention/erase`](/verifik-fr/resources/data-retention/erase-data-bulk) | Lancer un effacement en masse asynchrone sur plusieurs projets |

Pour une explication détaillée des modes de conservation, des types de médias et du fonctionnement de la purge automatique en arrière-plan, consultez le [guide SmartEnroll sur la conservation des données et la confidentialité](/verifik-fr/smartenroll/data-retention).
