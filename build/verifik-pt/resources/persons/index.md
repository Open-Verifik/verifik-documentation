# Pessoas

> Gerencie registros de pessoas e dados biométricos no seu sistema de verificação

> Canonical docs: https://docs.verifik.co/verifik-pt/resources/persons/
### Visão geral

A API Persons de **reconhecimento facial** permite criar, listar, obter, atualizar e excluir registros de pessoas usados em cadastro, busca e verificação. Cada registro normalmente inclui **name**, **images** (base64), dados demográficos opcionais, **collections** e campos do servidor, como **`faceEncodings`**.

Para a referência completa dos campos, consulte [O objeto Person](/verifik-pt/resources/the-person-object).

### Endpoints da API

Caminho base: `https://api.verifik.co/v2/face-recognition/persons`

| Ação | Método e caminho | Documentação |
| --- | --- | --- |
| Criar | `POST /v2/face-recognition/persons` | [Criar uma pessoa](/verifik-pt/resources/create-a-person) |
| Criar com prova de vida | `POST /v2/face-recognition/persons/search-live-face` | [Criar uma pessoa com prova de vida](/verifik-pt/resources/create-a-person-with-liveness) |
| Buscar pelo nome | `GET /v2/face-recognition/persons/lookup` | [Consultar uma pessoa pelo nome](/verifik-pt/resources/lookup-a-person) |
| Listar | `GET /v2/face-recognition/persons` | [Listar todas as pessoas](/verifik-pt/resources/list-all-persons) |
| Obter | `GET /v2/face-recognition/persons/{id}` | [Obter uma pessoa](/verifik-pt/resources/retrieve-a-person) |
| Atualizar | `PUT /v2/face-recognition/persons/{id}` | [Atualizar uma pessoa](/verifik-pt/resources/persons/update-a-person) |
| Excluir | `DELETE /v2/face-recognition/persons/{id}` | [Excluir uma pessoa](/verifik-pt/resources/persons/delete-a-person) |

### Status da pessoa (campo `status`)

Valores comuns em listagens/filtros:

- **`active`** — cadastrada e utilizável em fluxos de correspondência
- **`inactive`** — não usada em novas operações
- **`pending`** — registro não totalmente processado ou aprovado

### Casos de uso

- **Onboarding** — cadastre usuários a partir da captura do documento ou de fluxos de captura ao vivo
- **Deduplicação** — fluxos de prova de vida + busca antes de criar uma duplicata
- **Acesso e fraude** — mantenha uma galeria por coleção ou projeto
