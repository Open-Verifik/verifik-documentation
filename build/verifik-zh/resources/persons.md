# 人员

> 在您的验证系统中管理人员记录和生物识别数据

> Canonical docs: https://docs.verifik.co/verifik-zh/resources/persons/
### 概述

**人脸识别** Persons API 可让您创建、列出、获取、更新和删除用于注册、搜索和验证的人员记录。每条记录通常包括 **name**、**images**（base64）、可选的人口统计信息、**collections**，以及 **`faceEncodings`** 等服务器端字段。

完整的字段参考请参阅 [Person 对象](/verifik-zh/resources/the-person-object)。

### API 接口

基础路径：`https://api.verifik.co/v2/face-recognition/persons`

| 操作 | 方法与路径 | 文档 |
| --- | --- | --- |
| 创建 | `POST /v2/face-recognition/persons` | [创建人员](/verifik-zh/resources/create-a-person) |
| 通过活体检测创建 | `POST /v2/face-recognition/persons/search-live-face` | [通过活体检测创建人员](/verifik-zh/resources/create-a-person-with-liveness) |
| 按姓名查找 | `GET /v2/face-recognition/persons/lookup` | [按姓名查询个人](/verifik-zh/resources/lookup-a-person) |
| 列出 | `GET /v2/face-recognition/persons` | [列出所有人员](/verifik-zh/resources/list-all-persons) |
| 获取 | `GET /v2/face-recognition/persons/{id}` | [获取人员](/verifik-zh/resources/retrieve-a-person) |
| 更新 | `PUT /v2/face-recognition/persons/{id}` | [更新人员](/verifik-zh/resources/persons/update-a-person) |
| 删除 | `DELETE /v2/face-recognition/persons/{id}` | [删除人员](/verifik-zh/resources/persons/delete-a-person) |

### 人员状态（`status` 字段）

列表/筛选中的常用值：

- **`active`** — 已注册，可用于匹配流程
- **`inactive`** — 不用于新操作
- **`pending`** — 记录尚未完全处理或批准

### 使用场景

- **Onboarding** — 通过证件拍摄或实时拍摄流程注册用户
- **去重** — 在创建重复记录之前，先执行活体检测 + 搜索流程
- **访问与防欺诈** — 按集合或项目维护图库
