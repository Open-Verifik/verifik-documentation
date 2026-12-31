# O objeto Person

> Canonical docs: https://docs.verifik.co/verifik-pt/resources/the-person-object/
### Visão geral

O objeto Person representa indivíduos no sistema de reconhecimento facial. Ele contém todas as informações necessárias para gerenciar e acompanhar pessoas nos seus projetos Verifik.

### Atributos

#### `name`

**Tipo:** String
**Obrigatório:** Obrigatório

Nome da pessoa que você vai adicionar ao banco de dados.

#### `gender`

**Tipo:** String
**Obrigatório:** Obrigatório

Gênero da pessoa que você vai adicionar ao banco de dados. Opções: `M` (masculino) ou `F` (feminino).

#### `date_of_birth`

**Tipo:** Object
**Obrigatório:** Obrigatório

Data de nascimento da pessoa que você vai adicionar ao banco de dados.

#### `nationality`

**Tipo:** String
**Obrigatório:** Obrigatório

Nacionalidade da pessoa que você vai adicionar ao banco de dados.

#### `images`

**Tipo:** Array de String
**Obrigatório:** Obrigatório

Imagens codificadas em Base64 para reconhecimento facial. Várias imagens podem ser enviadas para melhorar a precisão.

#### `collections`

**Tipo:** Array de string (id de referência)
**Obrigatório:** Opcional

Array de IDs de coleções relacionadas a esta pessoa. As coleções ajudam a organizar pessoas em grupos.

#### `notes`

**Tipo:** String
**Obrigatório:** Opcional

Observações adicionais sobre a pessoa.

#### `client`

**Tipo:** string (id de referência)
**Obrigatório:** Obrigatório

Referência ao cliente proprietário deste registro de pessoa.

#### `status`

**Tipo:** String
**Obrigatório:** Opcional

Status do registro da pessoa. Pode ser:

* `active` - A pessoa está ativa no sistema
* `inactive` - A pessoa está inativa
* `pending` - O registro da pessoa aguarda aprovação

#### `faceEncodings`

**Tipo:** Array
**Obrigatório:** Opcional

Codificações faciais calculadas para reconhecimento facial (geradas automaticamente).

#### `createdAt`

**Tipo:** Date
**Obrigatório:** Obrigatório

Data e hora de criação do registro da pessoa.

#### `updatedAt`

**Tipo:** Date
**Obrigatório:** Obrigatório

Data e hora da última atualização do registro da pessoa.

### Objeto de exemplo

```json
{
  "_id": "person_123456789",
  "name": "John Doe",
  "gender": "M",
  "date_of_birth": {
    "year": 1990,
    "month": 1,
    "day": 15
  },
  "nationality": "US",
  "images": [
    "base64_encoded_image_1",
    "base64_encoded_image_2"
  ],
  "collections": ["collection_123456789"],
  "notes": "VIP customer",
  "client": "client_123456789",
  "status": "active",
  "faceEncodings": [
    "face_encoding_1",
    "face_encoding_2"
  ],
  "createdAt": "2024-01-15T10:30:00Z",
  "updatedAt": "2024-01-15T10:30:00Z"
}
```

### Endpoints relacionados

- [Criar uma pessoa](/verifik-pt/resources/create-a-person)
- [Criar uma pessoa com prova de vida](/verifik-pt/resources/create-a-person-with-liveness)
- [Listar todas as pessoas](/verifik-pt/resources/list-all-persons)
- [Obter uma pessoa](/verifik-pt/resources/retrieve-a-person)
- [Atualizar uma pessoa](/verifik-pt/resources/persons/update-a-person)
- [Excluir uma pessoa](/verifik-pt/resources/persons/delete-a-person)
