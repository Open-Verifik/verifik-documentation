# 🇵🇪 Peru — Cédula de estrangeiro (CE)

> Serviço de validação de cédula de identidade de residentes estrangeiros no Peru para verificar documentos de identidade de estrangeiros.
> Canonical docs: https://docs.verifik.co/verifik-pt/identity/peru-foreigner-id/

### Endpoint

**GET** `https://api.verifik.co/v2/pe/foreigner-id/ce`

Serviço de validação de cédula de identidade de residentes estrangeiros no Peru para verificar documentos de identidade de estrangeiros.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | `string` | Yes | — | Número do documento da pessoa a ser consultada. Example: `005015372`. |
| `dateOfBirth` | `string` | Yes | — | Data de nascimento do titular do documento. Example: `16/08/1993`. |

### Example Query

```json
{
  "documentNumber": "005015372",
  "dateOfBirth": "16/08/1993"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "arrayName": [
      "CORDERO",
      "SANCHEZ",
      "ANA",
      "RENE"
    ],
    "dateOfBirth": "16/08/1993",
    "documentNumber": "005015372",
    "firstName": "ANA RENE",
    "foreignerIdExpiration": "12/08/2025",
    "foreignerIdLastIssuance": "12/08/2021",
    "fullName": "ANA RENE CORDERO SANCHEZ",
    "immigrationStatus": "HUMANITARIA",
    "lastName": "CORDERO CAMPERO",
    "nationality": "VENEZOLANA",
    "residenceExpiration": "26/02/2025"
  },
  "signature": {
    "dateTime": "November 6, 2024 3:22 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "K0MMA"
}
```

#### 404

```json
{
  "code": "NotFound",
  "message": "Record not found."
}
```

#### 409 - documentNumber ausente

```json
{
  "code": "MissingParameter",
  "message": "missing documentNumber\n"
}
```

#### 409 - Formato de dateOfBirth inválido

```json
{
  "code": "MissingParameter",
  "message": "dateOfBirth format required: DD/MM/YYYY\n"
}
```

O serviço de verificação de identidade peruano para estrangeiros permite verificar a identidade de uma pessoa no Peru pelo número da cédula de estrangeiro. O serviço retorna o nome completo e outras informações relacionadas, incluindo status migratório, nacionalidade, expiração da residência e detalhes da cédula de estrangeiro, junto com uma assinatura para certificar a autenticidade da resposta.

Este serviço é útil para verificar residentes estrangeiros no Peru e acessar seu status migratório e a validade dos documentos.

## Recursos

- **Verificação de cédula de estrangeiro**: verifica documentos de identidade de estrangeiros no Peru.
- **Verificação de status migratório**: acessa o status migratório atual (ex.: HUMANITARIA).
- **Informações de nacionalidade**: obtém detalhes de nacionalidade do residente estrangeiro.
- **Validade do documento**: verifica datas de expiração e última emissão da cédula de estrangeiro.
- **Status de residência**: verifica datas de expiração da residência.
- **Informações pessoais**: acessa nome completo, primeiro nome, sobrenome e data de nascimento.
- **Validação do número do documento**: verifica números de documentos de estrangeiros.
- **Validação de formato de data**: garante o formato correto de data de nascimento (DD/MM/AAAA).
- **Múltiplas linguagens de programação**: suporte para JavaScript, Python, PHP e Swift.
- **Dados em tempo real**: acesso a informações atualizadas de estrangeiros.
- **Tratamento de erros abrangente**: respostas de erro detalhadas para diversos cenários.
- **Integração com a imigração peruana**: acesso direto ao banco oficial de imigração do Peru.
- **Gestão de documento de estrangeiro**: rastreamento completo do ciclo de vida da cédula de estrangeiro.
- **Conformidade de residência**: monitora status e datas de expiração da residência.

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/pe/foreigner-id/ce
```

- Parâmetros de consulta: `documentNumber`, `dateOfBirth`
