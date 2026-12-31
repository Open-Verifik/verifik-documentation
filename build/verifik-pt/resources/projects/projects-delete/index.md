# Excluir projeto

> Remova um projeto e seus fluxos de projeto associados
> Canonical docs: https://docs.verifik.co/verifik-pt/resources/projects/projects-delete/

### Endpoint

**DELETE** `https://api.verifik.co/v3/projects/{id}`

Exclua permanentemente um projeto e todos os seus fluxos de projeto associados. Esta ação não pode ser desfeita.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | O identificador único do projeto a ser excluído |

### Example Path Parameters

```json
{
  "id": "id_123456"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "_id": "64a1b2c3d4e5f6789012345",
    "name": "Deleted Project",
    "status": "deleted"
  }
}
```

#### 400

```json
{
  "message": "Invalid project ID format",
  "code": "BadRequest",
  "status": 400,
  "timestamp": "2023-07-01T10:00:00.000Z"
}
```

#### 401/403

```json
{
  "message": "Access forbidden",
  "code": "Forbidden",
  "status": 401,
  "timestamp": "2023-07-01T10:00:00.000Z"
}
```

#### 401/403 (2)

```json
{
  "message": "Access forbidden",
  "code": "Forbidden"
}
```

#### 404

```json
{
  "message": "Project not found",
  "code": "NotFound"
}
```

### Notas

- **Ação irreversível**: a exclusão do projeto é permanente e não pode ser desfeita. Todos os dados associados serão removidos permanentemente do sistema.
- **Exclusão em cascata**: quando um projeto é excluído, os seguintes recursos associados também são removidos: fluxos de projeto, webhooks, membros do projeto e dados de configuração.
- **Verificações antes da exclusão**: antes de excluir, confirme que nenhum usuário está passando pelo processo de KYC, exporte os dados necessários, verifique dependências de sistemas externos e garanta que a exclusão cumpra os requisitos de retenção de dados.
- **Status do projeto**: somente projetos com status `draft` ou `paused` podem ser excluídos. Projetos ativos precisam ser pausados primeiro.
- **Exclusão segura**: considere primeiro definir o status do projeto como "paused" para impedir que novos usuários iniciem o processo enquanto você prepara a exclusão.
- **Retenção de dados**: exporte todos os dados necessários antes da exclusão, pois esta ação remove permanentemente todos os dados do projeto.

Referência Markdown em texto simples

### Endpoint

```
DELETE https://api.verifik.co/v3/projects/{id}
```

- Parâmetros de caminho: `id`
