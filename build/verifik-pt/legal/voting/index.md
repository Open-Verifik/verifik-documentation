# Votação

> Recupere informações de votação de cidadãos colombianos na Registraduría Nacional del Estado Civil.
> Canonical docs: https://docs.verifik.co/verifik-pt/legal/voting/

### Endpoint

**GET** `https://api.verifik.co/v2/co/registraduria/votacion`

O serviço de Informações de Votação permite recuperar detalhes de votação da « Registraduría Nacional del Estado Civil » para cidadãos colombianos. Ao fornecer o número do documento do cidadão, você pode acessar informações como endereço, departamento, município, mesa de votação e local de votação.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Example Query

```json
{
  "documentNumber": "123456789"
}
```

### Sample Responses

#### 200

```json
{
  "success": true,
  "data": {
    "documentNumber": "123456789",
    "firstName": "María",
    "lastName": "González",
    "fullName": "María González",
    "address": "Calle 123 #45-67",
    "department": "Cundinamarca",
    "municipality": "Bogotá D.C.",
    "pollingTable": "123",
    "votingStation": "Colegio San José",
    "votingStationAddress": "Carrera 7 #32-16",
    "status": "active"
  }
}
```

#### 400

```json
{
  "success": false,
  "error": "Voter not found",
  "code": "VOTER_NOT_FOUND"
}
```

## Informações de votação para cidadãos colombianos

### Parâmetros de query

| Nome           | Tipo   | Obrigatório? | Descrição                                                         | Exemplo      |
| -------------- | ------ | ------------ | ----------------------------------------------------------------- | ------------ |
| documentNumber | String | Sim          | Número do documento da pessoa, sem espaços nem pontos.          | `123456789`  |

## Casos de uso

- **Verificação de registro eleitoral**: confirmar o status de registro
- **Suporte no dia da eleição**: ajudar eleitores a encontrar o local de votação
- **Análise demográfica**: analisar a distribuição dos eleitores
- **Monitoramento eleitoral**: acompanhar participação e registro
- **Engajamento cívico**: apoiar processos democráticos e educação eleitoral

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/co/registraduria/votacion
```
