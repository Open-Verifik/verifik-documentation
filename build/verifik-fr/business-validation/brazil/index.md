# Vérification d'entreprise au Brésil

> Vérifiez les entreprises brésiliennes au moyen du CNPJ avec l'API KYB Verifik et des données officielles.
> Canonical docs: https://docs.verifik.co/verifik-fr/business-validation/brazil/

### Endpoint

**GET** `https://api.verifik.co/v2/br/company`

Vérifie une personne morale brésilienne en la comparant aux registres officiels CNPJ. Envoyez documentType=CNPJ et un documentNumber de 14 chiffres sans séparateurs. Les champs typiques incluent le statut d'immatriculation, l'adresse, la nature juridique et les activités économiques principales et secondaires. Pour KYB, due diligence f…

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | Type de document. Valeur autorisée : CNPJ. |
| `documentNumber` | `string` | Yes | — | CNPJ sur 14 chiffres sans séparateurs. Example: `09159197000180`. |

### Example Query

```json
{
  "documentType": "CNPJ",
  "documentNumber": "09159197000180"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "address": {
      "city": "CAMPINAS",
      "complement": "KM 98",
      "district": "JARDIM EULINA",
      "state": "SP",
      "street": "ROD ANHANGUERA KM 98",
      "zipCode": "SN"
    },
    "businessName": "ROBERT BOSCH LIMITADA",
    "documentNumber": "45990181000189",
    "documentType": "CNPJ",
    "legalNature": "206-2 - Sociedade Empresária Limitada",
    "mainActivity": [
      {
        "code": "29.41-7-00",
        "description": "Fabricação de peças e acessórios para o sistema motor de veículos automotores"
      }
    ],
    "openingDate": "21/07/1966",
    "secondaryActivities": [
      {
        "code": "18.30-0-03",
        "description": "Reprodução de software em qualquer suporte"
      },
      {
        "code": "23.99-1-02",
        "description": "Fabricação de abrasivos"
      },
      {
        "code": "25.39-0-02",
        "description": "Serviços de tratamento e revestimento em metais"
      },
      {
        "code": "26.10-8-00",
        "description": "Fabricação de componentes eletrônicos"
      },
      {
        "code": "26.40-0-00",
        "description": "Fabricação de aparelhos de recepção, reprodução, gravação e amplificação de áudio e vídeo"
      },
      {
        "code": "82.99-7-99",
        "description": "Outras atividades de serviços prestados principalmente às empresas não especificadas anteriormente"
      },
      {
        "code": "85.99-6-04",
        "description": "Treinamento em desenvolvimento profissional e gerencial"
      }
    ],
    "status": "ATIVA",
    "taxId": "45.990.181/0001-89",
    "tradeName": "",
    "type": "MATRIZ"
  },
  "signature": {
    "dateTime": "October 10, 2025 11:02 AM",
    "message": "Certified by Verifik.co"
  },
  "id": "2EM87"
}
```

#### 404

```json
{
  "code": "NotFound",
  "message": "Record not found."
}
```

#### 401

```json
{
  "message": "Authentication required",
  "code": "UNAUTHORIZED"
}
```

#### 500

```json
{
  "code": "InternalServerError",
  "message": "Server error."
}
```

L'API de vérification d'entreprise Verifik authentifie les sociétés brésiliennes à partir de données gouvernementales officielles. Elle est conçue pour fluidifier le KYB, lutter contre la fraude et faciliter la conformité réglementaire.

## Que valide cette API ?

Elle interroge les registres officiels pour valider :

- **Raison sociale et numéro CNPJ** : prise en charge du *Cadastro Nacional da Pessoa Jurídica* (CNPJ).
- **Informations entreprise** : raison sociale, nature juridique, date d'ouverture, statut et adresse.
- **Activités économiques** : codes et descriptions des activités principales et secondaires.
- **Correspondance** : les informations correspondent-elles au numéro CNPJ ?

## Référence API

### Remarques

- `documentNumber` doit comporter 14 chiffres sans séparateurs.

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/br/company
```

- Paramètres de requête : `documentType`, `documentNumber`
