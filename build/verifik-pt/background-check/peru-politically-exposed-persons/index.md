# Peru — Pessoas politicamente expostas (PEP / SBS PLAFT)

> Consulte números de DNI ou CE peruanos e nomes completos nos diretórios oficiais de PEP do Peru conforme a Resolução SBS 2660-2015, a Resolução SBS 4349-2016 (modificada pelas Res. SBS 00199-2025 e 02868-2025) e as normas PLAFT.
> Canonical docs: https://docs.verifik.co/verifik-pt/background-check/peru-politically-exposed-persons/

### Endpoint

**GET** `https://api.verifik.co/v2/pe/politically-exposed-persons`

Consulte números de DNI ou CE peruanos e nomes completos nos diretórios oficiais de PEP do Peru conforme a Resolução SBS 2660-2015, a Resolução SBS 4349-2016 (modificada pelas Res. SBS 00199-2025 e 02868-2025) e as normas PLAFT.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | `string` | Conditional | — | DNI peruano (8 dígitos) ou CE (9 a 12 caracteres alfanuméricos). Obrigatório se fullName for omitido. Example: `06256217`. |
| `documentType` | `string` | No | — | DNI (padrão) ou CE. |
| `fullName` | `string` | Conditional | — | Nome completo da pessoa a ser consultada (ex.: DINA ERCILIA BOLUARTE ZEGARRA). Obrigatório se documentNumber for omitido. |
| `includeFormer` | `boolean` | No | `s` | Inclui ex-PEPs (*ex-PEP*) dentro da janela retrospectiva de 2 anos após o término da função, estabelecida pela Res. SBS 4349-2016 / 02868-2025. O padrão é true. Defina como false para retornar apenas cargos atualmente ativos. |

### Example Query

```json
{
  "documentType": "DNI",
  "documentNumber": "06256217",
  "includeFormer": true
}
```

### Sample Responses

#### 200 (PEP Match Found)

```json
{
  "data": {
    "documentType": "DNI",
    "documentNumber": "06256217",
    "fullName": "DINA ERCILIA BOLUARTE ZEGARRA",
    "isPep": true,
    "isActivePep": true,
    "isFormerPep": true,
    "totalMatches": 2,
    "categories": [
      "a",
      "b"
    ],
    "includeFormer": true,
    "matches": [
      {
        "fullName": "DINA ERCILIA BOLUARTE ZEGARRA",
        "documentType": "DNI",
        "documentNumber": "06256217",
        "position": "PRESIDENTA DE LA REPÚBLICA DEL PERÚ",
        "entity": "DESPACHO PRESIDENCIAL",
        "category": "a",
        "categoryLabel": "President of the Republic, Vice Presidents, Members of Congress, and Parliamentarians",
        "categoryLabelEs": "Presidente de la República, Vicepresidentes, Congresistas y Parlamentarios",
        "department": "LIMA",
        "startDate": "2022-12-07",
        "endDate": null,
        "status": "ACTIVE",
        "isPep": true,
        "isActivePep": true,
        "isFormerPep": false,
        "withinLookbackWindow": false,
        "source": "PORTAL DEL ESTADO PERUANO / CONTRALORÍA GENERAL DE LA REPÚBLICA",
        "sourceUrl": "https://www.gob.pe/presidencia",
        "fiscalYear": "2025",
        "declarationOpportunity": "AL INICIO"
      }
    ],
    "regulation": {
      "framework": "Resolución SBS N° 2660-2015 / Resolución SBS N° 4349-2016 (modificada por Res. SBS N° 00199-2025 y N° 02868-2025)",
      "lookbackYears": 2,
      "authority": "Superintendencia de Banca, Seguros y AFP (SBS) - UIF-Perú"
    },
    "valid": true
  },
  "signature": {
    "dateTime": "November 4, 2026 7:15 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 200 (Clean Record / Non-PEP)

```json
{
  "data": {
    "documentType": "DNI",
    "documentNumber": "10000009",
    "fullName": "JUAN CARLOS QUISPE MAMANI",
    "isPep": false,
    "isActivePep": false,
    "isFormerPep": false,
    "totalMatches": 0,
    "categories": [],
    "includeFormer": true,
    "matches": [],
    "regulation": {
      "framework": "Resolución SBS N° 2660-2015 / Resolución SBS N° 4349-2016 (modificada por Res. SBS N° 00199-2025 y N° 02868-2025)",
      "lookbackYears": 2,
      "authority": "Superintendencia de Banca, Seguros y AFP (SBS) - UIF-Perú"
    },
    "valid": true
  },
  "signature": {
    "dateTime": "November 4, 2026 7:15 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 409 (Validation Error)

```json
{
  "code": "MissingParameter",
  "message": "missing documentNumber or fullName\n.At least one of documentNumber or fullName is required"
}
```

Consulte **DNI** (*Documento Nacional de Identidad*), **CE** (*Carné de Extranjería*) ou **nomes completos** no diretório peruano consolidado de pessoas politicamente expostas (PEP), para conformidade com **PLAFT** (*Prevención del Lavado de Activos y del Financiamiento del Terrorismo*), conforme:

- **Resolución SBS N° 2660-2015** (*Reglamento de Gestión de Riesgos de Lavado de Activos y del Financiamiento del Terrorismo*)
- **Resolución SBS N° 4349-2016** (modificada pela **Resolución SBS N° 00199-2025** e pela **Resolución SBS N° 02868-2025**), incluindo as categorias de classificação do **Anexo Numeral 2** (`a` a `m`) e a **janela retrospectiva obrigatória de 2 anos após o término da função** (*ex-PEP*).

---

## Categorias do SBS Anexo Numeral 2 (`a` – `m`)

Cada registro encontrado é classificado automaticamente na categoria correspondente do **Anexo Numeral 2 da Resolução SBS 4349-2016 / 02868-2025**:

| Categoria | Descrição (SBS Anexo Numeral 2) |
| :--- | :--- |
| `a` | Presidente da República, vice-presidentes, membros do Congresso (*Congresistas*) e parlamentares andinos |
| `b` | Ministros, vice-ministros, secretários-gerais e dirigentes de entidades públicas nacionais |
| `c` | Governadores regionais, vice-governadores, conselheiros regionais, prefeitos (*Alcaldes*) e vereadores (*Regidores*) |
| `d` | Juízes da Suprema Corte e das cortes superiores, magistrados do Tribunal Constitucional, JNJ e procuradores supremos/superiores |
| `e` | Dirigentes e membros do conselho de órgãos constitucionais autônomos (BCRP, SBS, JNE, ONPE, RENIEC, Contraloría, Defensoría) |
| `f` | Oficiais-generais das Forças Armadas (*Fuerzas Armadas*) e da Polícia Nacional do Peru (*PNP*) |
| `g` | Embaixadores, cônsules e altos representantes diplomáticos |
| `h` | Membros do conselho, gerentes-gerais e altos executivos de empresas estatais (FONAFE, Petroperú, Banco de la Nación) |
| `i` | Fundadores, membros do Comitê Executivo Nacional (CEN) e representantes legais de partidos políticos |
| `j` | Altos funcionários de organizações internacionais que atuam no Peru |
| `k` | Agentes públicos responsáveis por administração pública, orçamento, finanças, logística, tesouraria e compras do Estado |
| `l` | Pessoas de relacionamento próximo, colaboradores e parentes até o segundo grau de consanguinidade / afinidade |
| `m` | Outros altos funcionários públicos e diretores obrigados a apresentar declarações juramentadas (*DDJJ / DJI*) |

---

## Testes no sandbox

Use estes identificadores de teste determinísticos em ambientes sandbox (`isSandbox` ativado):

| Número do documento | Tipo | Nome completo | Resultado esperado |
| :--- | :--- | :--- | :--- |
| `06256217` | `DNI` | `DINA ERCILIA BOLUARTE ZEGARRA` | PEP ativa (`isPep: true`, categorias `a`, `b`) |
| `10000001` | `DNI` | `GUSTAVO LINO ADRIANZEN OLAYA` | PEP ativo — Presidente do Conselho de Ministros (`isPep: true`, categoria `b`) |
| `10000002` | `DNI` | `EDUARDO SALHUANA CAVIDES` | PEP ativo — Membro do Congresso (`isPep: true`, categoria `a`) |
| `10000003` | `DNI` | `RAFAEL BERNARDO LOPEZ ALIAGA CAZORLA` | PEP ativo — Prefeito de Lima (`isPep: true`, categoria `c`) |
| `10000004` | `DNI` | `JAVIER AREVALO VELA` | PEP ativa — magistrado da Suprema Corte (`isPep: true`, categoria `d`) |
| `10000005` | `DNI` | `JULIO EMILIO VELARDE FLORES` | PEP ativo — Presidente do Banco Central de Reserva BCRP (`isPep: true`, categoria `e`) |
| `10000006` | `DNI` | `VICTOR JOSE ZANABRIA ANGULO` | PEP ativo — Comandante-geral da PNP (`isPep: true`, categoria `f`) |
| `10000007` | `DNI` | `ALBERTO OTAROLA PENARANDA` | Ex-PEP (*ex-PEP* dentro da janela de 2 anos da SBS: `isPep: true`, `isFormerPep: true` quando `includeFormer=true`; `isPep: false` quando `includeFormer=false`) |
| `10000009` | `DNI` | `JUAN CARLOS QUISPE MAMANI` | Registro limpo, sem PEP (`isPep: false`, `totalMatches: 0`) |
| `001234567` | `CE` | `MARIA FERNANDA GOMEZ PEREZ` | Residente estrangeiro limpo, sem PEP (`isPep: false`, `totalMatches: 0`) |
| `90040401` | `DNI` | — | Retorna `404 NotFound` |

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/pe/politically-exposed-persons
```

- Parâmetros de consulta: `documentNumber`, `documentType`, `fullName`, `includeFormer`
