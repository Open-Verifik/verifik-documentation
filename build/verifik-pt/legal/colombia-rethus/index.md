# Colômbia — RETHUS (registro de profissionais de saúde)

> Consulte o registro colombiano RETHUS de profissionais do setor de saúde via GET /v2/co/cedula/rethus.
> Canonical docs: https://docs.verifik.co/verifik-pt/legal/colombia-rethus/

### Endpoint

**GET** `https://api.verifik.co/v2/co/cedula/rethus`

Os mesmos campos podem ser enviados em um corpo JSON via POST. GET usa os parâmetros de consulta abaixo.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | Um dos valores CC, CE, PPT. |
| `documentNumber` | `string` | Yes | — | Número do documento sem espaços nem pontuação (comprimento de 5 a 15). Example: `123456789`. |

### Example Query

```json
{
  "documentType": "CC",
  "documentNumber": "123456789"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "documentType": "CC",
    "documentNumber": "123456789",
    "firstName": "MARIA",
    "lastName": "GOMEZ LOPEZ",
    "fullName": "MARIA GOMEZ LOPEZ",
    "rethus": {
      "status": "ACTIVO EN RETHUS",
      "academic": [
        {
          "type": "Pregrado",
          "originDegree": "Nacional",
          "profession": "MÉDICO GENERAL",
          "startDate": "01/01/2010",
          "administrativeAct": "…",
          "entity": "…"
        }
      ],
      "dataSSO": [
        {
          "typeBenefit": "…",
          "typePlaceBenefit": "…",
          "placeBenefit": "…",
          "startDate": "…",
          "endDate": "…",
          "modalityBenefit": "…",
          "programBenefit": "…",
          "entity": "…"
        }
      ]
    }
  },
  "signature": {
    "dateTime": "January 16, 2024 3:44 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 404

```json
{
  "code": "NotFound",
  "message": "Record not found."
}
```

#### 409

```json
{
  "code": "MissingParameter",
  "message": "documentType must be one of [CC, CE, PPT]"
}
```

A Verifik confirma a identidade no **RETHUS** (*Registro Único Nacional de Talento Humano en Salud*) usando **`documentType`** e **`documentNumber`**. O fluxo primeiro identifica a pessoa pela consulta de cidadãos colombianos e depois consulta o RETHUS para obter a **situação do registro**, as qualificações **acadêmicas** e as linhas de **seguridade social / benefícios (SSO)** quando a fonte as retorna.

Use este endpoint para verificações de **credenciais**, **conformidade** e **força de trabalho** quando o uso de dados do RETHUS for permitido.

## O que esta API retorna

- Campos de **identidade** obtidos da correspondência com o cidadão (partes do nome, tipo e número do documento)
- **`rethus.status`** — texto da situação do registro na tabela de resultados do RETHUS
- **`rethus.academic`** — array de linhas acadêmicas/profissionais (tipo, origem do diploma, profissão, datas, entidade etc.), quando presente
- **`rethus.dataSSO`** — linhas de benefício / modalidade / entidade, quando presentes
- Uma resposta **assinada** da Verifik

## Recursos

- **Tipos de documento** aceitos pela validação: **CC**, **CE**, **PPT**
- **Não exige data de emissão** (ao contrário de alguns outros endpoints da Colômbia)
- **GET** e **POST** usam o mesmo handler

## Casos de uso

- Verificação de credenciais em **hospitais** e **clínicas**
- Verificações **regulatórias** e de **seguros** sobre profissionais de saúde

### Notas

- O RETHUS é consultado **depois** de uma correspondência bem-sucedida do cidadão; se a pessoa não puder ser identificada na etapa anterior, você poderá receber **404** ou outros erros.
- **`rethus.academic`** e **`rethus.dataSSO`** podem ser **arrays vazios** quando o portal não retorna linhas.
- Captchas ou indisponibilidade da fonte podem aparecer como erros **5xx** ou do tipo **`Endpoint_out_of_service`**, dependendo do tratamento.
- Trate as respostas como **dados pessoais sensíveis**; cumpra as normas colombianas de privacidade em saúde.

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/co/cedula/rethus
```

- Parâmetros de consulta: `documentType`, `documentNumber`
