# 이름으로 사람 조회

> 이름과 선택적 생년월일로 사람 레코드를 찾습니다 (Mongo 메타데이터, 1:N 얼굴 검색 아님)

> Canonical docs: https://docs.verifik.co/verifik-ko/resources/lookup-a-person/
### Endpoint

```
GET https://api.verifik.co/v2/face-recognition/persons/lookup
```

이미 저장된 사람을 **이름**(필수)과 선택적 **생년월일**로 찾습니다. 생성 API가 `412 person_already_set`을 반환했거나 등록 전에 **사람 `_id`**와 컬렉션 **`code`**를 1:N 얼굴 검색 없이 가져와야 할 때 사용하세요.

이것은 **Mongo 메타데이터** 조회이며 얼굴 매칭이 아닙니다. `name`의 숫자는 생성과 동일하게 제거됩니다 (`"Maria 123"` → `"Maria"`). 이름 매칭은 대소문자를 구분하지 않는 **포함(contains)**입니다 (`Maria`는 `Maria Perez Gonzalez`를 찾습니다). 최소 3자를 사용하세요.

얼굴 검색의 `collection_id`로는 `collections[].code`(36자 UUID)를 사용하세요. Mongo 컬렉션 `_id`를 보내지 마세요.

### Headers

| Name | Value |
| --- | --- |
| Content-Type | `application/json` |
| Authorization | `Bearer <token>` |

### Params

| Name | Type | Required | Description |
| --- | --- | --- | --- |
| `name` | string | Yes | 부분 또는 전체 이름 (숫자 제거 후 최소 3자). 대소문자 구분 없는 contains. |
| `date_of_birth` | string | No | `YYYY-MM-DD`. 지정하면 해당 날짜로 좁힙니다. |
| `page` | number | No | 페이지 번호 (기본값: `1`). |
| `limit` | number | No | 페이지 크기 (기본값: `20`, 최대: `100`). |

### Request

#### Node.js

```javascript
const fetch = require("node-fetch");

async function run() {
  const params = new URLSearchParams({
    name: "Maria Perez",
    date_of_birth: "1994-02-07",
    page: "1",
    limit: "20",
  });

  const res = await fetch(`https://api.verifik.co/v2/face-recognition/persons/lookup?${params}`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${process.env.VERIFIK_TOKEN}`,
    },
  });
  console.log(await res.json());
}

run();
```

#### PHP

```php
<?php
$query = http_build_query([
    "name" => "Maria Perez",
    "date_of_birth" => "1994-02-07",
    "page" => 1,
    "limit" => 20,
]);
$ch = curl_init("https://api.verifik.co/v2/face-recognition/persons/lookup?" . $query);
curl_setopt($ch, CURLOPT_HTTPGET, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, [
    "Content-Type: application/json",
    "Authorization: Bearer " . getenv("VERIFIK_TOKEN"),
]);
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

#### Python

```python
import os, requests

url = "https://api.verifik.co/v2/face-recognition/persons/lookup"
headers = {
    "Content-Type": "application/json",
    "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}",
}
params = {"name": "Maria Perez", "date_of_birth": "1994-02-07", "page": 1, "limit": 20}
r = requests.get(url, headers=headers, params=params)
print(r.json())
```

#### Go

```go
package main

import (
    "fmt"
    "io"
    "net/http"
    "os"
)

func main() {
    url := "https://api.verifik.co/v2/face-recognition/persons/lookup?name=Maria%20Perez&date_of_birth=1994-02-07&page=1&limit=20"
    req, _ := http.NewRequest("GET", url, nil)
    req.Header.Set("Content-Type", "application/json")
    req.Header.Set("Authorization", "Bearer "+os.Getenv("VERIFIK_TOKEN"))
    res, err := http.DefaultClient.Do(req)
    if err != nil {
        panic(err)
    }
    defer res.Body.Close()
    body, _ := io.ReadAll(res.Body)
    fmt.Println(string(body))
}
```

### Response

#### 200

```json
{
  "data": [
    {
      "_id": "693c646dfd68b59e4e8d1d58",
      "name": "Maria Perez",
      "date_of_birth": "1994-02-07",
      "gender": "F",
      "thumbnails": [
        {
          "id": "thumb-1",
          "thumbnail": "<base64>"
        }
      ],
      "collections": [
        {
          "_id": "6612a020a55c329bfb3f62e6",
          "code": "ed27d231-b437-42c5-94c5-a2130c447d1e",
          "name": "CholloApp"
        }
      ]
    }
  ],
  "total": 1
}
```

알 수 없는 이름은 `200`과 `"data": []`, `"total": 0`을 반환합니다. 404가 아닙니다.

#### 409

```json
{
  "message": "name is required",
  "code": "MissingParameter"
}
```

또는 숫자를 제거한 뒤 이름이 3자 미만이면 `"message": "name_too_short"`.

#### 401/403

```json
{
  "message": "Authentication required",
  "code": "UNAUTHORIZED"
}
```

### Notes

- 이름 일부와 선택적 생년월일을 알고 있을 때는 1:N 검색보다 이 헬퍼(또는 `412 person_already_set`의 `data`)를 사용하세요. 둘 다 `thumbnails`를 포함하므로 새로 찍은 사진 옆에 등록된 얼굴을 보여줄 수 있습니다.
- 이름만으로도 충분합니다 (`name=Maria`). 같은 이름을 가진 사람이 많으면 `date_of_birth`를 추가하세요.
- `POST /v2/face-recognition/persons`의 유일성도 얼굴 유사도가 아니라 컬렉션 내 **이름 + 생년월일**입니다.
- `collections[].code`가 얼굴 검색의 `collection_id`입니다.
