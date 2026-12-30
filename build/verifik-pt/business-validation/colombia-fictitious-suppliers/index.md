# Colômbia — Fornecedores fictícios ou insolventes (DIAN)

> Filtre um NIT ou um nome na lista DIAN de fornecedores fictícios ou insolventes do artigo 671 do Estatuto Tributário.
> Canonical docs: https://docs.verifik.co/verifik-pt/business-validation/colombia-fictitious-suppliers/

### Endpoint

**GET** `https://api.verifik.co/v2/co/dian/proveedores-ficticios`

Num acerto, isFictitiousSupplier é true e matches traz o número da resolução, as datas e a direção seccional. Numa ausência limpa, isFictitiousSupplier é false. Os dois resultados são HTTP 200.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <seutoken>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | `string` | Conditional | — | NIT ou número da pessoa, de 4 a 25 caracteres. Alias: nit. Obrigatório se nenhum nome for enviado. Example: `900123456`. |
| `businessName` | `string` | Conditional | — | Razão ou nome comercial, de 2 a 200 caracteres. Alias: companyName e fullName. Obrigatório se nenhum número for enviado. Example: `INDUSTRIAS EJEMPLO SAS`. |
| `documentType` | `string` | No | — | Opcional. Valores: NIT, CC, CE, PAS, TI. |

### Example Query

```json
{
  "documentNumber": "900123456",
  "businessName": "INDUSTRIAS EJEMPLO SAS",
  "documentType": "NIT"
}
```

### Sample Responses

#### 200 (Registro encontrado)

```json
{
  "data": {
    "documentType": "NIT",
    "documentNumber": "900123456",
    "businessName": "PROVEEDORA EJEMPLO SAS",
    "isFictitiousSupplier": true,
    "status": "PROVEEDOR FICTICIO",
    "resolutionNumber": "RES-001",
    "article": "Art. 671 Estatuto Tributario"
  },
  "signature": {
    "dateTime": "November 27, 2026 12:00 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 409 (Parâmetro ausente)

```json
{
  "code": "MissingParameter",
  "message": "At least one search parameter must be provided."
}
```

#### 200 (Sem correspondência)

```json
{
  "data": {
    "documentType": "NIT",
    "documentNumber": "800000111",
    "isFictitiousSupplier": false,
    "status": "SIN REGISTRO EN LISTA DE PROVEEDORES FICTICIOS O INSOLVENTES",
    "matches": []
  },
  "signature": {
    "dateTime": "November 27, 2026 12:00 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 401 (Não autorizado)

```json
{
  "code": "UNAUTHORIZED",
  "message": "Authentication required"
}
```

#### 500 (Fonte indisponível)

```json
{
  "code": "InternalServerError",
  "message": "The official source is temporarily unavailable. Please retry shortly."
}
```

A consulta de **fornecedores fictícios ou insolventes** filtra o artigo 671 da DIAN. Envie `documentNumber` (ou o alias `nit`) ou `businessName` (alias `companyName` e `fullName`). Um fornecedor listado põe `isFictitiousSupplier` em true e inclui a resolução. Uma ausência limpa continua HTTP 200 com `isFictitiousSupplier` false. Esta rota não responde 404 numa ausência limpa.

## O que a chamada devolve

- `isFictitiousSupplier` — true só se a DIAN listar o sujeito
- `resolutionNumber`, `resolutionDate` e `publicationDate` num acerto
- `matches` — vazio se nada estiver listado
- `status` — rótulo da lista ou frase de não listado

## Casos de uso

- Bloqueie um fornecedor que a DIAN marcou como fictício ou insolvente.
- Registre uma ausência limpa como 200 com a bandeira false.
- Busque por NIT ou por razão social.

---

## Referência da API

### Notas

- Envie um número ou um nome. Pelo menos um é obrigatório.
- Quem não está na lista é HTTP 200 com `isFictitiousSupplier` false.
- Não trate esse 200 como 404.
- Envie um JWT Bearer no cabeçalho `Authorization`.
- O JSON de exemplo ilustra os campos. Uma chamada real devolve o registro dos valores enviados.
- Não envie um indicador de bypass de cache. Esta página documenta apenas os parâmetros de cliente.

---

## Sandbox

| Cenário | Parâmetros | Resultado |
| :--- | :--- | :--- |
| Registro na fonte | `documentNumber: "900123456"` | 200 com isFictitiousSupplier true quando a fonte lista o sujeito. |
| Valor obrigatório ausente | Omita todos os valores de busca | 409 MissingParameter se nenhum valor de busca for enviado. |
| Valor desconhecido | `documentNumber: "00000000"` | 200 com isFictitiousSupplier false. Uma ausência limpa continua HTTP 200 e não é 404. |

401 quando o token Bearer está ausente ou é rejeitado.

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/co/dian/proveedores-ficticios
```

- Parâmetros de consulta: `documentNumber`, `businessName`, `documentType`
