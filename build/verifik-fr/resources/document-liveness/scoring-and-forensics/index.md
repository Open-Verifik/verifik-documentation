# Scores, calibrations et analyse forensique

> Tout savoir sur les probabilités de la Vivacité des documents, les seuils SOFT/REGULAR/HARD, aggregatedScore, decisionConfidence et les rapports forensicAnalysis par IA en option.
> Canonical docs: https://docs.verifik.co/verifik-fr/resources/document-liveness/scoring-and-forensics/

La Vivacité des documents sépare la **probabilité d'authenticité calibrée** des **seuils de décision** et de l'**explication forensique qualitative**, ce qui donne à votre équipe risque un contrôle total sur l'équilibre entre friction et prévention de la fraude.

---

## 1. Signification des probabilités et des scores

Chaque pipeline activé produit une **probabilité de vivacité** comprise entre `0.0000` et `1.0000` :

- **`1.0000`** → Indices solides d'un document physique authentique et non altéré pour ce contrôle.
- **`0.0000`** → Indices solides d'une attaque par présentation ou d'une altération pour ce contrôle.
- Dans `rawResponse.pipeline_results[]`, chaque pipeline indique aussi `fraud_probability`, qui en est le complément exact (`1 - liveness_probability`).

### Comment chaque pipeline réussit ou échoue

Pour chaque pipeline activé `p` :

```text
pipeline_is_live(p) = (liveness_probability(p) >= threshold(calibration(p)))
```

### Comment `isLive` et `aggregatedScore` sont calculés globalement

La Vivacité des documents applique une **agrégation par le maillon le plus faible** sur l'ensemble des pipelines activés :

1. **`aggregatedScore`** est la `liveness_probability` **minimale** parmi tous les pipelines activés (`Math.min(...)`), arrondie à 4 décimales.
2. **`isLive`** vaut `true` **si et seulement si chaque pipeline activé atteint son propre seuil de calibrage**.

> **INFO: Pourquoi retenir le maillon le plus faible ?**
Un document qui n'est manifestement pas une copie imprimée (`0.97`) et ne présente aucune retouche de texte (`0.95`), mais qui a été photographié sur l'écran d'un iPhone (`0.14`), reste frauduleux. Retenir le minimum garantit qu'un contrôle échoué ne puisse jamais être compensé par la moyenne des contrôles réussis.

---

## 2. Niveaux de calibration (`SOFT`, `REGULAR`, `HARD`)

Chacun des quatre pipelines accepte son propre paramètre de calibrage (`screenReplayCalibration`, `printedCopyCalibration`, `portraitSubstitutionCalibration`, `digitalManipulationCalibration`) :

| Calibration | Score de vivacité minimum (`isLive = true`) | Tolérance à la fraude | Cas d'usage recommandé |
| :--- | :--- | :--- | :--- |
| **`SOFT`** | `>= 0.35` | Plus de confort, taux de faux rejets le plus bas | Onboarding grand public à forte conversion, photos mobiles bruitées en faible luminosité, ou flux associés à un examen manuel des scores limites |
| **`REGULAR`** *(par défaut)* | `>= 0.50` | Équilibre entre conversion et détection de la fraude | KYC général, places de marché, travail indépendant à la tâche et onboarding réglementé standard |
| **`HARD`** | `>= 0.70` | Niveau antifraude le plus strict | Banque, versements crypto/fintech, prêts de montant élevé et programmes de conformité stricts |

### Combiner les calibrations par pipeline

Vous n'êtes pas obligé d'appliquer le même seuil à tous les vecteurs d'attaque. En production, il est courant de durcir les contrôles d'altération numérique et de portrait tout en gardant équilibrés ceux qui dépendent des conditions de capture :

```json
{
  "image": "<base64-or-allowlisted-url>",
  "validateScreenReplay": true,
  "validatePrintedCopy": true,
  "validatePortraitSubstitution": true,
  "validateDigitalManipulation": true,
  "screenReplayCalibration": "REGULAR",
  "printedCopyCalibration": "SOFT",
  "portraitSubstitutionCalibration": "HARD",
  "digitalManipulationCalibration": "HARD"
}
```

> **NOTE: Alias rétrocompatible**
`screenReplayCalibration` (forme canonique) et l'ancienne graphie `sreenReplayCalibration` sont toutes deux acceptées. Si les deux sont envoyées, `screenReplayCalibration` est prioritaire.

---

## 3. Confiance calibrée (`decisionConfidence`)

En plus de la probabilité d'authenticité, la réponse inclut `decisionConfidence` :

```json
"decisionConfidence": {
  "screenReplay": 0.9412,
  "printedCopy": 0.8841,
  "portraitSubstitution": 0.9688,
  "digitalManipulation": 0.9521,
  "overall": 0.8841
}
```

- La confiance de chaque pipeline (`0–1`) indique à quel point les indices visuels étaient concluants pour ce contrôle (élevée lorsque les éléments sont nets et sans ambiguïté ; plus faible en cas de fort flou de mouvement, de reflets extrêmes ou de recadrages minuscules en basse résolution).
- `decisionConfidence.overall` est la confiance minimale parmi tous les pipelines activés.

### Utiliser la confiance pour éliminer les angles morts

Ne vous fiez pas uniquement au booléen `isLive` pour les flux à fort enjeu. Combinez `isLive`, `aggregatedScore` et `decisionConfidence.overall` dans une politique de routage à trois issues :

| Condition | Action recommandée |
| :--- | :--- |
| `isLive === true` **et** `decisionConfidence.overall >= 0.75` **et** aucun avertissement critique | **Approbation automatique** : poursuivre avec l'OCR, la comparaison faciale ou la vérification au registre |
| `isLive === true` **et** (`decisionConfidence.overall < 0.75` **ou** `aggregatedScore` à moins de `+0.10` du seuil) | **Examen manuel ou nouvelle capture** : demander une photo plus nette à l'utilisateur ou envoyer le dossier dans la file des réviseurs |
| `isLive === false` **et** `aggregatedScore < 0.30` | **Rejet automatique** : attaque par présentation ou falsification manifeste |
| `isLive === false` **et** `aggregatedScore >= 0.30` | **Nouvelle capture ou examen** : rejet limite ; consulter `forensicAnalysis` ou autoriser 1 nouvelle tentative de capture |

---

## 4. Analyse forensique par IA facultative (`includeForensicReport: true`)

Définissez `"includeForensicReport": true` pour joindre un objet **`forensicAnalysis`** structuré, prêt pour les réviseurs, qui explique *pourquoi* le document a été accepté ou refusé :

```json
"forensicAnalysis": {
  "summary": "The submitted image displays a horizontal moire interference grid and specular bezel reflection along the upper edge consistent with photographing a backlit LCD display.",
  "suspiciousRegions": [
    {
      "region": "Upper-right border and display frame",
      "finding": "Visible dark monitor bezel and backlit edge bloom",
      "severity": "HIGH"
    },
    {
      "region": "Central background field",
      "finding": "Repeating diagonal RGB moire grid across light card surfaces",
      "severity": "HIGH"
    }
  ],
  "visualIndicators": [
    "LCD subpixel moire grid",
    "Screen bezel visible along upper edge",
    "Uniform planar backlight glare"
  ],
  "recommendation": "REJECT"
}
```

### Champs du rapport forensique

| Champ | Type | Description |
| :--- | :--- | :--- |
| `summary` | `string` | Synthèse forensique concise des indices visuels (ne reprend jamais les données personnelles sensibles de la carte) |
| `suspiciousRegions` | `Array<{ region, finding, severity }>` | Zones précises du document présentant des anomalies, chacune étiquetée `LOW`, `MEDIUM` ou `HIGH` |
| `visualIndicators` | `string[]` | Courte liste à puces des indices forensiques observés dans l'image |
| `recommendation` | `"APPROVE" \| "REVIEW" \| "REJECT"` | Recommandation destinée aux réviseurs, conforme au verdict des pipelines |

### Coût, confidentialité, latence et comportement en cas d'échec partiel

- **Coût** : aucuns frais distincts ; vous payez les pipelines que vous activez.
- **Confidentialité** : traitement sans aucune conservation côté serveur de l'image du document ni du prompt forensique.
- **Latence** : les contrôles standard se terminent en **~0.5–1.5 s** ; ajouter `includeForensicReport: true` lance une seconde étape d'inspection à la suite, ce qui porte la latence totale à **~5–6.5 s**.
  - Si votre interface mobile impose un délai de capture strict `< 3s`, utilisez `includeForensicReport: false` pendant la capture, ou un délai d'expiration client `>= 15s` lorsque vous demandez des rapports forensiques.
- **Échec partiel sans interruption** : si la décision de vivacité aboutit mais que l'étape forensique facultative rencontre une erreur temporaire (sans dépasser le délai global de 25 s), l'API **renvoie tout de même `200 OK`** avec tous les scores des pipelines intacts, définit `forensicAnalysis: null` et ajoute `"FORENSIC_REPORT_UNAVAILABLE"` à `aggregateWarnings`.

---

## Étapes suivantes

- Consultez [Consignes de capture, tarification, sandbox et fiabilité](/verifik-fr/resources/document-liveness/capture-pricing-and-reliability) avant la mise en production.
- Consultez la référence complète des champs dans [L'objet Document Liveness](/verifik-fr/resources/the-document-liveness-object).
- Envoyez une requête de test via [Créer une validation de Vivacité des documents](/verifik-fr/resources/create-a-document-liveness).
