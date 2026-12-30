# Chili - Certificado de Antecedentes

> Vérifiez le Certificado de Antecedentes d'un chauffeur ou d'un candidat chilien auprès du Registro Civil à l'aide de son folio et de son code de vérification. Utilise l'endpoint des certificats du Registro Civil.
> Canonical docs: https://docs.verifik.co/verifik-fr/background-check/chile-antecedentes/

Le **Certificado de Antecedentes** est l'extrait de casier judiciaire délivré par le Registro Civil (SRCEI) du Chili. Les plateformes de VTC et de livraison demandent généralement aux chauffeurs d'en fournir un lors de l'inscription.

Verifik le vérifie avec l'endpoint [Vérification des certificats du Registro Civil](/verifik-fr/background-check/chile-certificate-verify). Vous n'avez pas besoin d'un produit distinct.

## Ce que le candidat doit fournir

| Champ              | Où le trouver sur le certificat | Exemple        |
| ------------------ | ----------------------------------- | -------------- |
| `folio`            | Numéro de folio, de 10 à 15 caractères   | `50070080804`  |
| `verificationCode` | Código Verificador                  | `2aacbb9a636a` |

## Requête

```bash
curl -G "https://api.verifik.co/v2/cl/registro-civil/certificado" \
  -H "Authorization: Bearer $VERIFIK_TOKEN" \
  --data-urlencode "folio=50070080804" \
  --data-urlencode "verificationCode=2aacbb9a636a"
```

La réponse confirme que le Registro Civil a délivré le certificat. Elle renvoie le `name`, le `run` et la `dateOfBirth` du titulaire, chaque registre de condamnations avec son entrée `fines` (par exemple `No registra anotaciones`), ainsi que le PDF officiel sous `urlPDF` et `pdfBase64`. Consultez la [référence complète](/verifik-fr/background-check/chile-certificate-verify) pour tous les champs et toutes les erreurs.

## Contrôles à l'inscription

- **Vérifiez le titulaire.** Comparez `details.run` avec la pièce d'identité du candidat. Vous pouvez confirmer le RUN avec [Citoyen chilien](/verifik-fr/identity/chile).
- **Vérifiez la date de délivrance.** De nombreux programmes n'acceptent que les certificats délivrés au cours des 60 derniers jours. La date de délivrance figure sur le PDF renvoyé.
- **Examinez les registres.** Chaque entrée de `details.registers` nomme un registre et ce qu'il contient. Déterminez quelles entrées bloquent l'inscription selon votre politique.

Une recherche de casier judiciaire à partir du seul RUN exige la ClaveÚnica du candidat ; le folio du certificat est donc le moyen de le vérifier avec Verifik.

## Voir aussi

- [Chili - Véhicule au registre des transports (D80)](/verifik-fr/background-check/chile-d80)
- [API d'utilisation](/verifik-fr/resources/usage) pour indiquer le nombre de vérifications effectuées par pays
