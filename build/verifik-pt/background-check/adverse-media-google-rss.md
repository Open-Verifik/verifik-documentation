# Triagem de mídia adversa e notícias negativas

> Triagem em tempo real de mídia adversa e notícias negativas para conformidade AML/CFT, cruzando pessoas e entidades com feeds de notícias sobre crimes financeiros e corrupção.
> Canonical docs: https://docs.verifik.co/verifik-pt/background-check/adverse-media-google-rss/

### Endpoint

**GET** `https://api.verifik.co/v2/co/media/adverse`

*Rota global de busca de notícias em várias regiões:* GET https://api.verifik.co/v2/media/google-rss

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `fullName` | `string` | Conditional | — | Nome completo da pessoa ou razão social registrada. Obrigatório se documentNumber for omitido. Example: `PEDRO PABLO RAMIREZ GOMEZ`. |
| `documentNumber` | `string` | Conditional | — | Documento nacional (CC, NIT, CE). Quando informado, a API obtém automaticamente o nome oficial nos registros nacionais antes da consulta. |
| `documentType` | `string` | No | — | Tipo de documento: CC (padrão), NIT, CE, PAS. |
| `country` | `string` | No | — | Filtro de jurisdição regional: co (Colômbia, padrão), mx (México), us (Estados Unidos) ou global. |
| `lang` | `string` | No | — | Idioma da busca na mídia: es (espanhol, padrão) ou en (inglês). |
| `limit` | `number` | No | `20` | Número máximo de artigos retornados (padrão: 20, máximo: 50). |

### Example Query

```json
{
  "fullName": "PEDRO PABLO RAMIREZ GOMEZ",
  "country": "co",
  "lang": "es"
}
```

### Sample Responses

#### 200 (Adverse Media Detected - High Risk)

```json
{
  "data": {
    "fullName": "PEDRO PABLO RAMIREZ GOMEZ",
    "hasAdverseMedia": true,
    "riskScore": 85,
    "riskLevel": "HIGH",
    "totalArticles": 2,
    "matchedKeywords": [
      "captura",
      "fiscalia",
      "lavado de activos",
      "extincion de dominio"
    ],
    "articles": [
      {
        "title": "Fiscalía ocupó bienes por presunto lavado de activos en Bogotá",
        "url": "https://www.eltiempo.com/justicia/investigacion-lavado-activos-bogota-2025",
        "sourceName": "El Tiempo",
        "publishedAt": "2025-08-14T14:32:00.000Z",
        "snippet": "En operativo conjunto con la Policía Judicial, fue ordenada la captura de presuntos implicados vinculados a operaciones comerciales irregulares...",
        "matchedKeywords": [
          "fiscalia",
          "captura",
          "lavado de activos"
        ],
        "severity": "HIGH"
      },
      {
        "title": "Medida cautelar sobre activos societarios en investigación financiera",
        "url": "https://www.elespectador.com/judicial/medida-cautelar-sociedades-2025",
        "sourceName": "El Espectador",
        "publishedAt": "2025-06-20T09:15:00.000Z",
        "snippet": "Sociedades vinculadas entraron a proceso de extinción de dominio por solicitud de autoridades judiciales...",
        "matchedKeywords": [
          "extincion de dominio"
        ],
        "severity": "MEDIUM"
      }
    ]
  },
  "signature": {
    "dateTime": "2026-10-30 20:30:00",
    "message": "Certified by Verifik.co"
  }
}
```

#### 200 (Clean / No Adverse Media)

```json
{
  "data": {
    "fullName": "MARIA FERNANDA ROJAS",
    "hasAdverseMedia": false,
    "riskScore": 0,
    "riskLevel": "LOW",
    "totalArticles": 0,
    "matchedKeywords": [],
    "articles": []
  },
  "signature": {
    "dateTime": "2026-10-30 20:30:00",
    "message": "Certified by Verifik.co"
  }
}
```

#### 409 (Missing Query Parameters)

```json
{
  "code": "MissingParameter",
  "message": "Either fullName or documentNumber must be provided"
}
```

De acordo com as recomendações do **Grupo de Ação Financeira Internacional (FATF / GAFI)** e com as normas legais de prevenção à lavagem de dinheiro e ao financiamento do terrorismo (AML/CFT), a triagem de mídia adversa é essencial para detectar atividades ilícitas antes que condenações formais ou denúncias judiciais apareçam nos registros públicos.

A API de Mídia Adversa da Verifik faz buscas em tempo real em notícias indexadas, comunicados de órgãos reguladores e reportagens investigativas por meio de feeds RSS do Google News, combinando os nomes pesquisados com tipologias jurídicas e criminais específicas. A API extrai o sentimento, filtra falsos positivos, elimina manchetes duplicadas e calcula uma **pontuação de risco AML (0–100)** padronizada.

---

## Tipologias de crimes pesquisadas

O mecanismo expande automaticamente as consultas com palavras-chave localizadas de taxonomia criminal em vários idiomas:

- **Crimes financeiros e corporativos:** fraude (*estafa*), peculato (*peculado*), suborno (*soborno*), evasão fiscal (*evasión fiscal*), esquemas Ponzi (*captación ilegal*).
- **AML / CFT:** lavagem de dinheiro (*lavado de activos*), financiamento do terrorismo (*financiación del terrorismo*), empresas de fachada (*empresas de fachada*).
- **Corrupção pública:** fraude em licitações (*cartelización*), tráfico de influência (*tráfico de influencias*), enriquecimento ilícito (*enriquecimiento ilícito*).
- **Crime organizado e esfera penal:** tráfico de drogas (*narcotráfico*), extorsão (*extorsión*), perda de bens (*extinción de dominio*), mandados de prisão (*orden de captura*).

---

## Referência da API

### Casos de uso

- **Due diligence reforçada (EDD):** complemente as verificações padrão em listas de monitoramento para clientes de alto risco, PEPs e contrapartes corporativas.
- **Onboarding de lojistas e executivos:** proteja a reputação da marca identificando controvérsias antes de parcerias ou contratações formais.
- **Monitoramento AML contínuo:** analise periodicamente a base de fornecedores em busca de sinais antecipados de apurações regulatórias ou investigações criminais.

---

## Testes no sandbox

Teste perfis de risco determinísticos no modo sandbox:

| Consulta de entrada | País | Resultado esperado |
| :--- | :--- | :--- |
| `PEDRO PABLO RAMIREZ GOMEZ` / `75086330` | `co` | Perfil de alto risco AML (`hasAdverseMedia: true`, `riskScore: 85`, `riskLevel: "HIGH"`). |
| `MARIA FERNANDA ROJAS` / `12345678` | `co` | Registro limpo (`hasAdverseMedia: false`, `riskScore: 0`, `riskLevel: "LOW"`). |

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/co/media/adverse
```

- Parâmetros de consulta: `fullName`, `documentNumber`, `documentType`, `country`, `lang`, `limit`
