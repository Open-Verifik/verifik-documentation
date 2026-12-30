# Brésil — Personnes politiquement exposées (PEP / COAF Resolução 40/2021)

> Recherchez des numéros CPF brésiliens et des noms complets dans le registre PEP officiel au titre de la résolution COAF 40/2021 et du Decreto 10.889/2021, avec la période rétroactive obligatoire de 5 ans.
> Canonical docs: https://docs.verifik.co/verifik-fr/background-check/brazil-politically-exposed-persons/

### Endpoint

**GET** `https://api.verifik.co/v2/br/politically-exposed-persons`

Recherchez des numéros CPF brésiliens et des noms complets dans le registre PEP officiel au titre de la résolution COAF 40/2021 et du Decreto 10.889/2021, avec la période rétroactive obligatoire de 5 ans.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `cpf` | `string` | Conditional | — | Numéro CPF brésilien (11 chiffres, au format 000.000.000-00 ou chiffres seuls). Requis si fullName est omis. Example: `00068093800`. |
| `documentNumber` | `string` | Conditional | — | Alias de cpf. Paramètre de document standard péruvien/international. |
| `documentType` | `string` | No | — | Type de document : CPF (par défaut). |
| `fullName` | `string` | Conditional | — | Nom légal complet de la personne à contrôler (par ex. LUIZ INACIO LULA DA SILVA). Requis si cpf / documentNumber est omis. |
| `includeFormer` | `boolean` | No | `s` | Inclure les anciennes PEP (*ex-PEP*) dans la période rétroactive de 5 ans après la cessation des fonctions, établie par l'art. 3° de la COAF Resolução 40/2021. Valeur par défaut : true. Indiquez false pour ne renvoyer que les fonctions actuellement exercées. |

### Example Query

```json
{
  "cpf": "00068093800",
  "includeFormer": true
}
```

### Sample Responses

#### 200 (PEP Match Found)

```json
{
  "data": {
    "documentType": "CPF",
    "documentNumber": "00068093800",
    "fullName": "LUIZ INACIO LULA DA SILVA",
    "isPep": true,
    "isActivePep": true,
    "isFormerPep": false,
    "totalMatches": 1,
    "categories": [
      "I"
    ],
    "includeFormer": true,
    "matches": [
      {
        "fullName": "LUIZ INACIO LULA DA SILVA",
        "cpfMasked": "***.680.938-**",
        "cpfMiddle": "680938",
        "position": "PRESIDENTE DA REPUBLICA",
        "entity": "PRESIDENCIA DA REPUBLICA",
        "category": "I",
        "categoryLabel": "President and Vice-President of the Republic, Ministers of State, and equivalent Executive Branch leadership",
        "categoryLabelEs": "Presidente y Vicepresidente de la República, Ministros de Estado y cargos equivalentes del Poder Ejecutivo Federal",
        "categoryLabelPt": "Presidente e Vice-Presidente da República, Ministros de Estado e cargos equivalentes do Poder Executivo Federal",
        "roleLevel": "MINISTRO/PRESIDENTE",
        "startDate": "2023-01-01",
        "endDate": null,
        "gracePeriodEnd": null,
        "status": "ACTIVE",
        "isPep": true,
        "isActivePep": true,
        "isFormerPep": false,
        "withinLookbackWindow": false,
        "source": "PORTAL DA TRANSPARÊNCIA / CONTROLADORIA-GERAL DA UNIÃO (CGU)",
        "sourceUrl": "https://portaldatransparencia.gov.br/download-de-dados/pep"
      }
    ],
    "regulation": {
      "framework": "COAF Resolução N° 40/2021 / Decreto N° 10.889/2021",
      "lookbackYears": 5,
      "authority": "Conselho de Controle de Atividades Financeiras (COAF) / CGU"
    },
    "valid": true
  },
  "signature": {
    "dateTime": "November 4, 2026 7:30 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 200 (Clean Record / Non-PEP)

```json
{
  "data": {
    "documentType": "CPF",
    "documentNumber": "10000000009",
    "fullName": "JOAO SILVA OLIVEIRA",
    "isPep": false,
    "isActivePep": false,
    "isFormerPep": false,
    "totalMatches": 0,
    "categories": [],
    "includeFormer": true,
    "matches": [],
    "regulation": {
      "framework": "COAF Resolução N° 40/2021 / Decreto N° 10.889/2021",
      "lookbackYears": 5,
      "authority": "Conselho de Controle de Atividades Financeiras (COAF) / CGU"
    },
    "valid": true
  },
  "signature": {
    "dateTime": "November 4, 2026 7:30 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 409 (Validation Error)

```json
{
  "code": "MissingParameter",
  "message": "missing cpf or fullName\n.At least one of cpf (or documentNumber) or fullName is required"
}
```

Recherchez des numéros **CPF** (*Cadastro de Pessoas Físicas*) ou des **noms légaux complets** brésiliens dans le registre brésilien consolidé des personnes politiquement exposées (PEP), pour la conformité **PLD/FT** (*Prevenção à Lavagem de Dinheiro e ao Financiamento do Terrorismo*), au titre des textes suivants :

- **COAF Resolução N° 40/2021** (*Conselho de Controle de Atividades Financeiras*)
- **Decreto N° 10.889/2021** (Sistema Eletrônico de Informações sobre PEP e Agentes Públicos)
- **Période de grâce / période rétroactive obligatoire de 5 ans** (*período de carência* selon l'Art. 3° da Resolução COAF N° 40/2021) après la cessation des fonctions publiques.

---

## Catégories de la COAF Resolução N° 40/2021 (I – IX)

Chaque résultat correspondant est classé dans la catégorie applicable de la **COAF Resolução N° 40/2021** :

| Catégorie | Description (COAF Resolução N° 40/2021) |
| :--- | :--- |
| `I` | Président et vice-président de la République, ministres d'État et dirigeants équivalents du pouvoir exécutif |
| `II` | Sénateurs, députés fédéraux et hauts fonctionnaires du Congrès national |
| `III` | Ministres et hauts magistrats des tribunaux supérieurs (STF, STJ, TST, TSE, STM) |
| `IV` | Procureur général de la République (PGR) et hauts responsables des ministères publics fédéral et des États |
| `V` | Président et directeurs de la Banque centrale du Brésil (BACEN) et des agences fédérales de régulation (CVM, SUSEP, PREVIC, ANATEL, ANVISA, etc.) |
| `VI` | Gouverneurs et vice-gouverneurs des États et du District fédéral, secrétaires d'État et députés des États (Assembleias Legislativas) |
| `VII` | Maires (*Prefeitos*), maires adjoints, secrétaires municipaux et conseillers municipaux (*Vereadores*) |
| `VIII` | Présidents, directeurs généraux et directeurs exécutifs des entreprises publiques et d'économie mixte (Petrobras, Banco do Brasil, Caixa Econômica Federal, BNDES) |
| `IX` | Présidents nationaux, trésoriers et représentants légaux des partis politiques enregistrés |

---

## Tests en sandbox

Utilisez ces identifiants de test déterministes dans les environnements sandbox (`isSandbox` activé) :

| CPF / Numéro du document | Type | Nom complet | Résultat attendu |
| :--- | :--- | :--- | :--- |
| `00068093800` | `CPF` | `LUIZ INACIO LULA DA SILVA` | PEP active — Président de la République fédérative du Brésil (`isPep: true`, catégorie `I`) |
| `00033117800` | `CPF` | `FERNANDO HADDAD` | PEP active — Ministre des Finances / *Ministro da Fazenda* (`isPep: true`, catégorie `I`) |
| `00076850800` | `CPF` | `MIGUEL MOUBADDA HADDAD` | Ancienne PEP (*ex-PEP* dans la période de grâce COAF de 5 ans : `isPep: true`, `isFormerPep: true` lorsque `includeFormer=true` ; `isPep: false` lorsque `includeFormer=false`) |
| `10000000009` | `CPF` | `JOAO SILVA OLIVEIRA` | Dossier sans PEP (`isPep: false`, `totalMatches: 0`) |
| `90040401` | `CPF` | — | Renvoie une simulation de `404 NotFound` |

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/br/politically-exposed-persons
```

- Paramètres de requête : `cpf`, `documentNumber`, `documentType`, `fullName`, `includeFormer`
