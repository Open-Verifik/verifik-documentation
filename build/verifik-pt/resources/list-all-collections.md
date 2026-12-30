# Listar todas as coleções

> Obtenha todas as coleções geradas por um cliente específico. O único parâmetro obrigatório é o token de acesso.
> Canonical docs: https://docs.verifik.co/verifik-pt/resources/list-all-collections/

### Endpoint

**GET** `https://api.verifik.co/v2/face-recognition/collections`

Obtenha todas as coleções de reconhecimento facial do cliente autenticado. Nenhum parâmetro de consulta ou de caminho é necessário: o escopo é definido pelo seu token Bearer.

- Consulta gratuita (0 créditos)
- Lista restrita ao token

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Sample Responses

#### 200 OK

Array de coleções visíveis para o seu cliente.

```json
{
  "data": [
    {
      "_id": "65b9592267cc4f096dbe743d",
      "deleted": false,
      "name": "Ejemplo Ene 30",
      "project": "65b955fe0577440932c77481",
      "description": "default collection for project 65b955fe0577440932c77481",
      "client": "6158e492dd0767a2b8b3f829",
      "code": "d96db430-27d2-4f43-bcff-c4b239ac6d2e",
      "updatedAt": "2024-01-30T20:16:34.841Z",
      "createdAt": "2024-01-30T20:16:34.841Z",
      "__v": 0
    },
    {
      "_id": "65c2a9364d8e8d3917eaf383",
      "deleted": false,
      "name": "Ejemplo Feb 6",
      "project": "65c2a9271ff6bd3955eececd",
      "description": "default collection for project 65c2a9271ff6bd3955eececd",
      "client": "6158e492dd0767a2b8b3f829",
      "code": "548574d7-748c-4a75-8838-aa9aa59b00d5",
      "updatedAt": "2024-02-06T21:48:39.240Z",
      "createdAt": "2024-02-06T21:48:39.240Z",
      "__v": 0
    }
  ]
}
```

#### 401 / 403

```json
{
  "message": "Access forbidden",
  "code": "Forbidden"
}
```

## Notas

- **Autenticação**: o token Bearer determina de qual cliente são as coleções retornadas.
- **Estrutura**: as respostas bem-sucedidas trazem o array dentro de `data`.
- **Filtragem**: este endpoint retorna todas as coleções visíveis para o cliente autenticado.

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/face-recognition/collections
```

- Cabeçalhos: `Content-Type: application/json`, `Authorization: Bearer <token>`
