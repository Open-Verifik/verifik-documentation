# Colômbia — Juzgados de Ejecución de Penas y Medidas de Seguridad (JEPMS)

> Consulte processos de execução penal, cumprimento de penas, situação de custódia (PPL) e decisões de liberdade condicional em 25 distritos judiciais JEPMS da Colômbia.
> Canonical docs: https://docs.verifik.co/verifik-pt/background-check/colombia-rama-jepms/

### Endpoint

**GET** `https://api.verifik.co/v2/co/rama/jepms`

*Rota alternativa:* GET https://api.verifik.co/v2/co/rama/juzgado/expedientes

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | `string` | Conditional | — | Número do documento nacional colombiano ou da identidade de estrangeiro. Obrigatório se lastName não for informado. Example: `75086330`. |
| `documentType` | `string` | No | — | Tipo de documento: CC (padrão), CE, PAS, TI. |
| `lastName` | `string` | Conditional | — | Sobrenome do réu. Obrigatório se documentNumber não for informado. |
| `city` | `string` | No | `s` | Slug da cidade do distrito judicial (ex.: bogota, medellin, cali). O padrão é bogota. Use all para pesquisar todos os principais circuitos judiciais ao mesmo tempo. |

### Example Query

```json
{
  "documentType": "CC",
  "documentNumber": "75086330",
  "city": "bogota"
}
```

### Sample Responses

#### 200 (Sentence Docket Found)

```json
{
  "data": {
    "documentType": "CC",
    "documentNumber": "75086330",
    "city": "BOGOTA",
    "hasRecords": true,
    "totalRecords": 1,
    "records": [
      {
        "radicado": "11001600000020180123400",
        "juzgado": "JUZGADO 15 DE EJECUCION DE PENAS Y MEDIDAS DE SEGURIDAD DE BOGOTA",
        "delito": "HOMICIDIO CULPOSO / HURTO CALIFICADO",
        "condena": "48 MESES",
        "estado": "ACTIVO",
        "pplStatus": "EN_LIBERTAD_CONDICIONAL",
        "fechaReparto": "2018-05-14",
        "ultimaActuacion": "AUTO - LIQUIDACION DEFINITIVA DE PENA",
        "fechaActuacion": "2024-02-10"
      }
    ]
  },
  "signature": {
    "dateTime": "2026-10-30 20:25:00",
    "message": "Certified by Verifik.co"
  }
}
```

#### 200 (Clean Record / No Dockets)

```json
{
  "data": {
    "documentType": "CC",
    "documentNumber": "12345678",
    "city": "BOGOTA",
    "hasRecords": false,
    "totalRecords": 0,
    "records": []
  },
  "signature": {
    "dateTime": "2026-10-30 20:25:00",
    "message": "Certified by Verifik.co"
  }
}
```

#### 409 (Missing Parameters)

```json
{
  "code": "MissingParameter",
  "message": "Either documentNumber or lastName must be provided"
}
```

Os **Juzgados de Ejecución de Penas y Medidas de Seguridad (JEPMS)** são tribunais especializados do Judiciário colombiano (**Rama Judicial**), encarregados de supervisionar a execução, a aplicação e o cumprimento de sentenças penais e medidas de segurança segundo o Código Penal colombiano (*Ley 599 de 2000*) e o Código de Processo Penal (*Ley 906 de 2004*).

Ao contrário dos processos de tribunais comuns, os registros do JEPMS acompanham especificamente pessoas com condenação penal formal. O sistema oferece visibilidade em tempo real da execução da pena em prisão (*PPL - Persona Privada de la Libertad*), prisão domiciliar (*prisión domiciliaria*), liberdade condicional (*libertad condicional*), benefícios de trabalho externo e ordens de extinção da pena.

---

## Distritos judiciais disponíveis

A API se conecta diretamente ao sistema oficial de informações judiciais em **25 distritos judiciais**:

| Região | Slugs de cidade aceitos |
| :--- | :--- |
| **Capital e centro** | `bogota`, `tunja`, `ibague`, `neiva`, `villavicencio`, `acacias` |
| **Antioquia e Eixo Cafeeiro** | `medellin`, `pereira`, `manizales`, `armenia` |
| **Sudoeste** | `cali`, `palmira`, `buga`, `popayan`, `pasto`, `florencia` |
| **Caribe e norte** | `barranquilla`, `cartagena`, `santamarta`, `valledupar`, `monteria`, `bucaramanga` |
| **Fronteira e Amazônia** | `arauca`, `quibdo`, `leticia` |

---

## Referência da API

### Casos de uso

- **Verificação reforçada de antecedentes criminais:** vai além das certidões policiais ao identificar execuções penais em andamento, condições de liberdade vigiada e mandados de prisão pendentes.
- **Contratações de alta confiança e credenciais de segurança:** essencial para vigilantes, transporte de valores, logística blindada, profissionais da educação e cargos executivos.
- **Conformidade legal:** verifique se uma pessoa está sujeita à perda de direitos civis (*inhabilidad para el ejercicio de funciones públicas*) decorrente de uma pena criminal em curso.

---

## Testes no sandbox

Teste cenários determinísticos de execução em ambientes sandbox:

| Identificador | Tipo | Cidade | Comportamento esperado |
| :--- | :--- | :--- | :--- |
| `75086330` | `CC` | `bogota` | Processo de execução penal ativo (`hasRecords: true`, `pplStatus: "EN_LIBERTAD_CONDICIONAL"`). |
| `10254228` | `CC` | `medellin` | Processo histórico com pena cumprida/extinta (`pplStatus: "EXTINGUIDA"`). |
| `12345678` | `CC` | `bogota` | Registro limpo (`hasRecords: false`, `totalRecords: 0`). |

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/co/rama/jepms
```

- Parâmetros de consulta: `documentNumber`, `documentType`, `lastName`, `city`
