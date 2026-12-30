# 🇨🇱 Chile — Carteira de motorista

> Consulte uma carteira de motorista chilena pelo número da licença — classe, restrições, datas de controle, RUT e endereço a partir de registros oficiais de veículos para conformidade de frota e força de trabalho.
> Canonical docs: https://docs.verifik.co/verifik-pt/driver-validation/chile-driver-license/

### Endpoint

**GET** `https://api.verifik.co/v2/cl/driver-license`

Consulte uma carteira de motorista chilena pelo seu número da licença (parâmetro documentNumber): os campos retornados normalmente incluem RUT, classe da licença, restrições, datas de controle, município e endereço, sujeitos à disponibilidade no registro — útil para verificações de frota, força de trabalho e KYC quando credenciais de c…

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | `string` | Yes | — | Licença a ser consultada, sem espaços ou pontos. Example: `12345678`. |

### Example Query

```json
{
  "documentNumber": "12345678"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "RUT": "12.345.678-9",
    "address": "PEDRO LEON UGALDE 1825",
    "class": "B",
    "controlDate": "23/08/2009",
    "documentNumber": "012345678",
    "lastControlDate": "15/07/2003",
    "lastName": "VERIFIK",
    "license": "CA-12345678",
    "municipality": "SANTIAGO",
    "names": "MATEO",
    "procedure": "DUPLICADO",
    "restrictions": ".USAR LENTES O DE CONTACTO. "
  },
  "signature": {
    "dateTime": "November 2, 2023 3:12 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "1tm6q"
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

Este serviço permite obter informações detalhadas sobre uma carteira de motorista chilena utilizando o número da licença como parâmetro de consulta. É possível obter informações como o RUT (número único de identificação tributária), endereço, classe da licença, datas de controle e mais. Fornece dados essenciais relacionados à carteira de motorista em formato estruturado.

## Recursos

- **Validação de RUT**: verifica o número de identificação tributária chileno.
- **Informações de classe da licença**: obtém detalhes da classe da licença (A, B, C etc.).
- **Datas de controle**: acessa as datas de controle e o último controle da licença.
- **Informações do motorista**: recupera nomes, endereços e município do motorista.
- **Restrições da licença**: obtém informações sobre restrições de condução.
- **Informações do procedimento**: acessa detalhes do procedimento da licença (duplicata, renovação etc.).
- **Múltiplas linguagens de programação**: suporte para JavaScript, Python, PHP e Swift.
- **Dados em tempo real**: acesso a informações atualizadas da carteira de motorista.
- **Tratamento de erros abrangente**: respostas de erro detalhadas para diversos cenários.
- **Respostas estruturadas**: respostas JSON bem formatadas com verificação de assinatura.
- **Integração com o registro chileno**: acesso direto ao banco oficial de carteiras de motorista do Chile.

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/cl/driver-license
```

- Parâmetros de consulta: `documentNumber`
