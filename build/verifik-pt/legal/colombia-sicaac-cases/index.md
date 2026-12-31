# Colômbia — Conciliação pré-judicial e insolvência pessoal

> Consulte registros de conciliação pré-judicial e pedidos de insolvência pessoal na Colômbia pelo número do documento.
> Canonical docs: https://docs.verifik.co/verifik-pt/legal/colombia-sicaac-cases/

A Verifik oferece acesso direto ao registro oficial colombiano de resolução de disputas e insolvência pessoal. Segundo a lei colombiana (Ley 640 e Ley 2220), a conciliação extrajudicial é um pré-requisito legal obrigatório (*requisito de procedibilidad*) antes de ajuizar ações cíveis, comerciais ou trabalhistas.

Esta API fornece **sinais antecipados de prevenção a fraudes**, detectando disputas comerciais e pedidos de insolvência **60 a 120 dias antes** de aparecerem nos registros judiciais (Rama Judicial) ou nos birôs de crédito.

---

## 1. Casos de conciliação pré-judicial

### Endpoint

```http
GET https://api.verifik.co/v2/co/sicaac/cases
```

*Rota alternativa:* `GET https://api.verifik.co/v2/co/legal/prelitigation`

### Cabeçalhos

| Nome          | Valor              |
| ------------- | ------------------ |
| Accept        | `application/json` |
| Autorização | `Bearer <token>`   |

### Parâmetros de consulta

| Parâmetro | Tipo | Obrigatório | Descrição |
| :--- | :--- | :--- | :--- |
| `documentType` | string | No | Tipo de documento: `CC` (padrão), `CE`, `TI`, `RC`, `PAS`, `NIT`, `NIE`, `PPT`. |
| `documentNumber` | string | **Sim** | Número do documento (por exemplo, `75086330` ou `900123456`). |

### Exemplo de resposta

```json
{
  "data": {
    "documentType": "CC",
    "documentNumber": "75086330",
    "mechanism": "CONCILIACION",
    "hasRecords": true,
    "totalCases": 1,
    "summary": {
      "asConvocado": 1,
      "asConvocante": 0,
      "riskLevel": "HIGH"
    },
    "cases": [
      {
        "caseType": "CONCILIACION",
        "entityName": "CENTRO DE ARBITRAJE Y CONCILIACION DE LA CÁMARA DE COMERCIO DE MANIZALES POR CALDAS",
        "role": "CONVOCADO",
        "filingDate": "2016-06-17",
        "isInsolvencyCenter": true
      }
    ]
  },
  "signature": {
    "dateTime": "2026-10-30 18:25:00",
    "message": "Official consultation completed successfully"
  }
}
```

---

## 2. Registro de insolvência pessoal (*Persona Natural No Comerciante*)

Verifique se uma pessoa solicitou reestruturação ou liquidação por insolvência nos termos do Título IV do Código Geral do Processo da Colômbia (Ley 1564 / Ley 2220).

### Endpoint

```http
GET https://api.verifik.co/v2/co/sicaac/insolvency
```

*Rota alternativa:* `GET https://api.verifik.co/v2/co/legal/insolvency`

### Exemplo de resposta

```json
{
  "data": {
    "documentType": "CC",
    "documentNumber": "75086330",
    "mechanism": "INSOLVENCIA",
    "hasRecords": true,
    "totalCases": 1,
    "summary": {
      "insolvencyStatus": "EN_TRAMITE",
      "riskLevel": "CRITICAL"
    },
    "cases": [
      {
        "caseType": "INSOLVENCIA_PERSONA_NATURAL",
        "entityName": "CENTRO DE ARBITRAJE Y CONCILIACION DE LA CÁMARA DE COMERCIO DE MANIZALES POR CALDAS",
        "role": "DEUDOR",
        "filingDate": "2016-06-17",
        "status": "EN_TRAMITE"
      }
    ]
  },
  "signature": {
    "dateTime": "2026-10-30 18:25:00",
    "message": "Official consultation completed successfully"
  }
}
```

---

## Testes no sandbox

Teste no modo sandbox usando estes perfis fictícios determinísticos:

| Número do documento | Tipo | Comportamento esperado |
| :--- | :--- | :--- |
| `75086330` | `CC` | Registro de disputa ativa como `CONVOCADO` (alto risco) / insolvência ativa (crítico). |
| `10254228` | `CC` | Registro de conciliação como `CONVOCANTE` (baixo risco). |
| `900123456` | `NIT` | Casos de conciliação comercial de empresas (risco médio). |
| `12345678` | `CC` | Registro limpo (`hasRecords: false`, `totalCases: 0`). |
