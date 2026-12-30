# Excluir fluxo de projeto

> Remova um fluxo de projeto e sua configuração associada
> Canonical docs: https://docs.verifik.co/verifik-pt/resources/project-flows/project-flows-delete/

### Endpoint

**DELETE** `https://api.verifik.co/v3/project-flows/{id}`

Exclua permanentemente um fluxo de projeto e toda a sua configuração associada. Esta ação não pode ser desfeita.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | O identificador único do fluxo de projeto a ser excluído |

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
    "_id": "64a1b2c3d4e5f6789012346",
    "type": "onboarding",
    "target": "personal",
    "status": "deleted"
  }
}
```

#### 400

```json
{
  "message": "Invalid project flow ID format",
  "code": "BadRequest"
}
```

#### 401/403

```json
{
  "message": "Access forbidden",
  "code": "Forbidden"
}
```

#### 404

```json
{
  "message": "Project flow not found",
  "code": "NotFound"
}
```

#### 409

```json
{
  "message": "Cannot delete project flow with active users",
  "code": "Conflict"
}
```

### Notas

- **Ação irreversível**: a exclusão do fluxo de projeto é permanente e não pode ser desfeita. Todos os dados de configuração associados serão removidos permanentemente do sistema.
- **Exclusão lógica**: em ambientes de desenvolvimento, os fluxos de projeto passam por exclusão lógica (são marcados como excluídos, mas permanecem no banco de dados). Em produção, são removidos permanentemente.
- **Exclusão em cascata**: quando um fluxo de projeto é excluído, os seguintes recursos associados também são removidos: dados de configuração, referências de webhooks, configurações de integração e modelos de documentos.
- **Impacto no projeto pai**: excluir um fluxo de projeto o remove do array `projectFlows` do projeto pai e pode afetar o status geral de configuração do projeto.
- **Verificações antes da exclusão**: antes de excluir, confirme que nenhum usuário está passando pelo processo de verificação, verifique se o projeto pai depende deste fluxo, exporte os dados de configuração necessários e confirme que nenhum sistema externo depende dele.
- **Exclusão segura**: considere primeiro definir o status do fluxo de projeto como "paused" para impedir que novos usuários iniciem o processo enquanto você prepara a exclusão.
- **Retenção de dados**: exporte todos os dados de configuração necessários antes da exclusão, pois esta ação remove permanentemente todas as configurações específicas do fluxo.

Referência Markdown em texto simples

### Endpoint

```
DELETE https://api.verifik.co/v3/project-flows/{id}
```

- Parâmetros de caminho: `id`
