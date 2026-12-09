# Votação

> Recupere informações de votação de cidadãos colombianos na Registraduría Nacional del Estado Civil.
> Canonical docs: https://docs.verifik.co/verifik-pt/legal/voting/

## Informações de votação para cidadãos colombianos

### Endpoint

```
https://api.verifik.co/v2/co/registraduria/votacion
```

O serviço de Informações de Votação permite recuperar detalhes de votação da « Registraduría Nacional del Estado Civil » para cidadãos colombianos. Ao fornecer o número do documento do cidadão, você pode acessar informações como endereço, departamento, município, mesa de votação e local de votação.

Este serviço é útil para verificar o registro eleitoral e facilitar o processo de votação.

### Headers

| Nome          | Valor              |
| ------------- | ------------------ |
| Content-Type  | `application/json` |
| Authorization | `Bearer <token>`   |

### Parâmetros de query

| Nome           | Tipo   | Obrigatório? | Descrição                                                         | Exemplo      |
| -------------- | ------ | ------------ | ----------------------------------------------------------------- | ------------ |
| documentNumber | String | Sim          | Número do documento da pessoa, sem espaços nem pontos.          | `123456789`  |

### Request

```javascript
import axios from 'axios';

const options = {
  method: 'GET',
  url: 'https://api.verifik.co/v2/co/registraduria/votacion',
  params: {documentNumber: '123456789'},
  headers: {
    Accept: 'application/json',
    Authorization: 'Bearer <your_token>'
  }
};

try {
  const { data } = await axios.request(options);
  console.log(data);
} catch (error) {
  console.error(error);
}
```

### Response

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

### Respostas de erro

```json
{
  "success": false,
  "error": "Voter not found",
  "code": "VOTER_NOT_FOUND"
}
```

## Casos de uso

- **Verificação de registro eleitoral**: confirmar o status de registro
- **Suporte no dia da eleição**: ajudar eleitores a encontrar o local de votação
- **Análise demográfica**: analisar a distribuição dos eleitores
- **Monitoramento eleitoral**: acompanhar participação e registro
- **Engajamento cívico**: apoiar processos democráticos e educação eleitoral
