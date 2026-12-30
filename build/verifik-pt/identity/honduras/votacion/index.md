# Honduras - Local de votação

> Consulte o registro eleitoral hondurenho (Donde Me Toca Votar) por DNIHN. Retorna local de votação, JRV, elegibilidade e dados de residência.
> Canonical docs: https://docs.verifik.co/verifik-pt/identity/honduras/votacion/

### Endpoint

**GET** `https://api.verifik.co/v2/hn/votacion`

Consulte o registro nacional com documentType DNIHN e um documentNumber de 13 dígitos. Respostas bem-sucedidas incluem local de votação, JRV (mesa), departamento, município e elegibilidade para fluxos de KYC, verificação eleitoral e conformidade.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer \<token\>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `String` | Yes | — | Tipo de documento. Valor permitido: DNIHN. |
| `documentNumber` | `String` | Yes | — | Número de identidade hondurenho (13 dígitos). Example: `0501199705651`. |

### Example Query

```json
{
  "documentType": "DNIHN",
  "documentNumber": "0501199705651"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "documentType": "DNIHN",
    "documentNumber": "0501199705651",
    "fullName": "CHRISTOPHER ALEXANDER RUBIO ROMERO",
    "gender": "MASCULINO",
    "department": "ESPAÑA",
    "municipality": "MADRID",
    "electoralSector": "MADRID",
    "pollingPlace": "CONSULADO DE MADRID EN ESPAÑA",
    "pollingTable": "12",
    "lineNumber": "42",
    "enabled": true,
    "fullAddress": "CONSULADO DE MADRID EN ESPAÑA, MADRID, ESPAÑA, Honduras"
  },
  "signature": {
    "dateTime": "July 9, 2026 5:00 PM",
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
  "message": "missing documentNumber\n"
}
```

A Verifik consulta o registro nacional de consulta eleitoral **Donde Me Toca Votar** usando **DNIHN** (número de identidade com **13 dígitos**). Use este endpoint para **verificação eleitoral**, **integração de eleitores** e **conformidade** quando os dados eleitorais hondurenhos forem permitidos.

Retorna detalhes do local de votação quando a fonte os fornece:

- **`documentType`** — valor permitido: **DNIHN**
- **`documentNumber`** — número de identidade hondurenho (**13** dígitos)
- **`fullName`** — nome completo do cidadão no registro eleitoral
- **`gender`** — sexo quando fornecido pela fonte
- **`department`**, **`municipality`**, **`electoralSector`** — residência e setor eleitoral
- **`pollingPlace`**, **`pollingTable`** (JRV), **`lineNumber`** — detalhes do local de votação
- **`enabled`** — se o cidadão está habilitado a votar
- **`fullAddress`** — endereço formatado do local de votação
- **Campos opcionais** — `latitude`, `longitude` quando incluídos pela fonte
- Resposta **assinada** pela Verifik

### Notas

- **`documentType`** deve ser **`DNIHN`**; **`documentNumber`** deve ter exatamente **13** dígitos numéricos.
- **IDs de exemplo em produção:** `0501199705651`, `0828200300064`, `0801198000420`, `0801198000427`, `0801198000428`, `0801197302222`, `0801198000421`.
- **Modo sandbox:** use IDs de teste **`0000010000001`** a **`0000010000010`** para perfis estáveis; **`0000090040401`** retorna **404**.
- **Limites da fonte:** se o registro eleitoral limitar solicitações, a Verifik pode retornar **409** com `Endpoint_out_of_service` (temporário; tente novamente mais tarde).
- Trate as respostas como **dados pessoais sensíveis**; cumpra as leis de privacidade aplicáveis.
- Veja também: [Cidadão hondurenho](/identity/honduras).

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/hn/votacion
```

- Parâmetros de consulta: `documentType`, `documentNumber`
