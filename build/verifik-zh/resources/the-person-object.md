# Person 对象

> Canonical docs: https://docs.verifik.co/verifik-zh/resources/the-person-object/
### 概述

Person 对象表示人脸识别系统中的个人。该对象包含在您的 Verifik 项目中管理和跟踪人员所需的全部信息。

### 属性

#### `name`

**类型：** String
**必填：** 必填

要添加到数据库的人员姓名。

#### `gender`

**类型：** String
**必填：** 必填

要添加到数据库的人员性别。选项：`M`（男）或 `F`（女）。

#### `date_of_birth`

**类型：** Object
**必填：** 必填

要添加到数据库的人员出生日期。

#### `nationality`

**类型：** String
**必填：** 必填

要添加到数据库的人员国籍。

#### `images`

**类型：** String 数组
**必填：** 必填

用于人脸识别的 Base64 编码图像。可提供多张图像以提高识别准确率。

#### `collections`

**类型：** string 数组（引用 ID）
**必填：** 可选

与此人员相关的集合 ID 数组。集合有助于将人员分组管理。

#### `notes`

**类型：** String
**必填：** 可选

关于该人员的附加备注。

#### `client`

**类型：** string（引用 ID）
**必填：** 必填

对拥有此人员记录的客户端的引用。

#### `status`

**类型：** String
**必填：** 可选

人员记录的状态。可以是：

* `active` - 人员在系统中处于活动状态
* `inactive` - 人员处于非活动状态
* `pending` - 人员记录等待批准

#### `faceEncodings`

**类型：** Array
**必填：** 可选

为人脸识别计算的人脸编码（自动生成）。

#### `createdAt`

**类型：** Date
**必填：** 必填

人员记录的创建时间。

#### `updatedAt`

**类型：** Date
**必填：** 必填

人员记录的最后更新时间。

### 对象示例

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

### 相关接口

- [创建人员](/verifik-zh/resources/create-a-person)
- [通过活体检测创建人员](/verifik-zh/resources/create-a-person-with-liveness)
- [列出所有人员](/verifik-zh/resources/list-all-persons)
- [获取人员](/verifik-zh/resources/retrieve-a-person)
- [更新人员](/verifik-zh/resources/persons/update-a-person)
- [删除人员](/verifik-zh/resources/persons/delete-a-person)
