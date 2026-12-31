# Chili - Véhicule au registre des transports (D80)

> Confirmez un taxi ou un véhicule D80 chilien par sa plaque dans le registre du ministère des Transports (MTT). Renvoie serviceType, vehicleStatus et l'expiration du service depuis l'endpoint des véhicules de transport.
> Canonical docs: https://docs.verifik.co/verifik-fr/background-check/chile-d80/

Au Chili, les plateformes de VTC demandent aux chauffeurs s'ils utilisent une voiture particulière, un taxi ou un véhicule **D80**. Les taxis et les véhicules D80 doivent être enregistrés auprès du ministère des Transports et des Télécommunications (MTT).

Verifik vérifie cet enregistrement par plaque avec l'endpoint [Véhicule de transport au Chili](/verifik-fr/vehicle-validation/chile/transport-vehicle). Vous n'avez pas besoin d'un produit distinct.

## Requête

```bash
curl -G "https://api.verifik.co/v2/cl/transport-vehicle" \
  -H "Authorization: Bearer $VERIFIK_TOKEN" \
  --data-urlencode "plate=BBCC12"
```

Envoyez la plaque sans espaces, points ni tirets.

## Ce qu'il faut vérifier dans la réponse

| Champ               | À utiliser pour                                                                                  |
| ------------------- | ------------------------------------------------------------------------------------------ |
| `serviceType`       | Confirmer la catégorie pour laquelle le véhicule est enregistré, comme `TRANSPORTE URBANO DE PASAJEROS`. Comparez-la aux catégories acceptées par votre programme. |
| `vehicleStatus`     | N'accepter que les véhicules dont le statut est `VIGENTE`.                                            |
| `serviceExpiryDate` | Refuser ou signaler les enregistrements qui expirent avant votre prochaine révision.                          |
| `serviceResponsibleName` | Comparer avec le chauffeur ou le propriétaire de la flotte figurant dans vos dossiers.                                   |
| `brand`, `model`, `plate` | Vérifier la correspondance avec le véhicule déclaré par le chauffeur.                                               |

Une plaque absente du registre du MTT renvoie `404`. Cela signifie que le véhicule n'est pas enregistré pour le transport de passagers, ce qui est le résultat attendu pour une voiture particulière.

Consultez la [référence complète](/verifik-fr/vehicle-validation/chile/transport-vehicle) pour tous les champs et toutes les erreurs.

## Voir aussi

- [Chili - Certificado de Antecedentes](/verifik-fr/background-check/chile-antecedentes)
- [API d'utilisation](/verifik-fr/resources/usage) pour indiquer le nombre de vérifications effectuées par pays
