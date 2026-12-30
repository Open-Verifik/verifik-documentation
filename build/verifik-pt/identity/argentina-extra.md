# Verificação de identidade na Argentina (ampliada)

> Valide titulares de DNI argentino com campos adicionais como data de nascimento, gênero e status vital.
> Canonical docs: https://docs.verifik.co/verifik-pt/identity/argentina-extra/

### Endpoint

**GET** `https://api.verifik.co/v2/ar/cedula/extra`

Valide titulares de DNI argentino com campos adicionais como data de nascimento, gênero e status vital.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | Tipo de documento. Valor permitido: DNIAR. |
| `documentNumber` | `string` | Yes | — | Número DNI a consultar, sem espaços. Example: `44768756`. |

### Example Query

```json
{
  "documentType": "DNIAR",
  "documentNumber": "44768756"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "documentType": "DNIAR",
    "documentNumber": "44768756",
    "firstName": "MARIA LOURDES",
    "lastName": "ARCE",
    "fullName": "MARIA LOURDES ARCE",
    "arrayName": [
      "MARIA",
      "LOURDES",
      "ARCE"
    ],
    "gender": "F",
    "dateOfBirth": "2003-03-25",
    "isAlive": true
  },
  "signature": {
    "dateTime": "April 15, 2026 5:43 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "B7T6Y"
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
  "message": "missing documentType\n. missing documentNumber\n"
}
```

#### 409 (Invalid Type)

```json
{
  "code": "MissingParameter",
  "message": "documentType must be one of: [DNIAR]"
}
```

#### 401

```json
{
  "message": "Authentication required",
  "code": "UNAUTHORIZED"
}
```

A API Verifik autentica cidadãos argentinos com dados governamentais oficiais. Este endpoint retorna campos estendidos além da cédula padrão: **data de nascimento**, **gênero**, tokens de nome estruturados e **status vital** (`isAlive`).

## O que esta API valida?

Nossa API conecta-se diretamente aos registros oficiais para validar:

-   **Nome completo e número DNI**: suporta *Documento Nacional de Identidad* (DNI), tipo `DNIAR`.
-   **Correspondência de identidade**: confirma que o número corresponde a uma pessoa registrada.
-   **Dados extras**: retorna **dateOfBirth**, **gender**, **firstName**, **lastName**, **fullName**, **arrayName** e **isAlive**.

Ao validar esses elementos, você reduz significativamente riscos de personificação e fraude.

## Referência da API

### Notas

- `documentType` deve ser `DNIAR`.
- `gender` é retornado como código de uma letra (ex.: `F` ou `M`) quando disponível.
- `isAlive` indica se o registro reporta a pessoa como viva no momento da consulta.

---

## Casos de uso comuns

-   **Fintech e bancos**: enriqueça onboarding com data de nascimento e status vital.
-   **E-commerce e entregas**: valide entregadores ou contas de alto valor com sinais mais fortes.
-   **RH e recrutamento**: confirme detalhes de candidatos contra registros oficiais.
-   **Seguros e saúde**: suporte regras de elegibilidade e idade com datas verificadas.

## Fontes oficiais e confiabilidade

Conexão direta com fontes governamentais argentinas para informações verificadas e atualizadas.
Cada consulta segue padrões rigorosos de segurança e conformidade.

## Principais benefícios

-   **Sinal de identidade mais rico**: data de nascimento, gênero e status vital além de nome e documento.
-   **Conformidade automatizada**: simplifique KYC sem atrito para usuários.
-   **Resultados instantâneos**: processamento em segundos para onboarding digital.
-   **Dados confiáveis**: diretamente de registros oficiais.
-   **Integração fácil**: via API REST ou SDKs compatíveis.

## Conformidade e segurança

A Verifik usa HTTPS/TLS 1.3 e padrões rigorosos de privacidade.
Monitoramento 24/7 e controles de acesso baseados em funções.

## Sobre a Verifik

A Verifik é plataforma líder em verificação de identidade e conformidade na América Latina.
Nossas APIs automatizam KYC, KYB, AML e biometria, conectando empresas a fontes oficiais.

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/ar/cedula/extra
```

- Parâmetros de consulta: `documentType`, `documentNumber`
