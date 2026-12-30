# Collection 对象

> Canonical docs: https://docs.verifik.co/verifik-zh/resources/the-collection-object/
### 概述

集合是存储通过 Verifik 活体检测服务生成的所有人脸的地方。大多数服务的运行都需要集合，因此了解如何在 API 层面创建和操作集合至关重要。

### 属性

#### `name`
**类型：** String
**必填：** 是

您要为集合指定的名称。

#### `description`
**类型：** String
**必填：** 否

对集合用途的简要说明，或您想保存的任何备注。

#### `_id`
**类型：** string（资源 ID）
**必填：** 是

集合的唯一标识符。

#### `deleted`
**类型：** Boolean
**必填：** 是

集合是否已标记为删除（适用时为软删除标志）。

#### `project`
**类型：** string（引用 ID）
**必填：** 否

当集合关联到特定项目时，对 Project 模型的引用。

#### `client`
**类型：** string（引用 ID）
**必填：** 是

对 Client 模型的引用，将集合关联到特定的客户端账户。

#### `code`
**类型：** String
**必填：** 是

集合的唯一代码（UUID），用于与人脸引擎相关的 API 操作（在其他服务中有时称为集合 ID）。

#### `createdAt`
**类型：** Date
**必填：** 是

集合的创建时间。

#### `updatedAt`
**类型：** Date
**必填：** 是

集合的最后更新时间。

#### `__v`
**类型：** Number
**必填：** 是

集合文档的版本键。

### 对象示例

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
