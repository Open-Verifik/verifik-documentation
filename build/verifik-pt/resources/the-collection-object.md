# O objeto Collection

> Canonical docs: https://docs.verifik.co/verifik-pt/resources/the-collection-object/
### Visão geral

Uma coleção é o lugar onde ficam armazenados todos os rostos gerados com os serviços de prova de vida da Verifik. A maioria dos serviços precisa de uma coleção para funcionar, por isso é fundamental entender como criar uma coleção e manipulá-la pela API.

### Atributos

#### `name`
**Tipo:** String
**Obrigatório:** Sim

Nome que você deseja dar à coleção.

#### `description`
**Tipo:** String
**Obrigatório:** Não

Breve descrição da finalidade da coleção ou qualquer observação que você queira guardar.

#### `_id`
**Tipo:** string (id do recurso)
**Obrigatório:** Sim

Identificador único da coleção.

#### `deleted`
**Tipo:** Boolean
**Obrigatório:** Sim

Indica se a coleção foi marcada como excluída (sinalizador de exclusão lógica, quando aplicável).

#### `project`
**Tipo:** string (id de referência)
**Obrigatório:** Não

Referência ao modelo Project quando a coleção está vinculada a um projeto específico.

#### `client`
**Tipo:** string (id de referência)
**Obrigatório:** Sim

Referência ao modelo Client, que vincula a coleção a uma conta de cliente específica.

#### `code`
**Tipo:** String
**Obrigatório:** Sim

Código único (UUID) da coleção usado nas operações de API com o motor facial (às vezes chamado de id da coleção em outros serviços).

#### `createdAt`
**Tipo:** Date
**Obrigatório:** Sim

Data e hora de criação da coleção.

#### `updatedAt`
**Tipo:** Date
**Obrigatório:** Sim

Data e hora da última atualização da coleção.

#### `__v`
**Tipo:** Number
**Obrigatório:** Sim

Chave de versão do documento da coleção.

### Objeto de exemplo

```json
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
}
```
