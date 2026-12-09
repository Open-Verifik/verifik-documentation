# 모든 전화번호 검증 목록

> Canonical docs: https://docs.verifik.co/verifik-ko/resources/list-all-phone-validations/
### Endpoint

```
GET https://api.verifik.co/v2/phone-validations
```

이 서비스는 선택적 필터링 및 페이지네이션으로 모든 전화번호 검증 목록을 조회합니다. 프로젝트, 상태, 유형 및 기타 매개변수로 필터링하여 특정 전화 검증을 찾을 수 있습니다.

#### Headers

#### `Content-Type`

**Type:** String
**Required:** Required
**Value:** `application/json`

#### `Authorization`

**Type:** String
**Required:** Required
**Value:** `Bearer {YOUR_ACCESS_TOKEN}`

#### Query Parameters

#### `page`

**Type:** Number
**Required:** No

페이지네이션용 페이지 번호입니다(기본값: 1).

#### `limit`

**Type:** Number
**Required:** No

페이지당 레코드 수입니다(기본값: 10, 최대: 100).

#### `project`

**Type:** String
**Required:** No

프로젝트 ID로 필터링합니다.

#### `status`

**Type:** String
**Required:** No

상태로 필터링합니다: `new`, `sent`, `validated`, `failed`.

#### `type`

**Type:** String
**Required:** No

유형으로 필터링합니다: `validation`, `login`, `onboarding`.

#### `countryCode`

**Type:** String
**Required:** No

국가 코드로 필터링합니다.

#### `phone`

**Type:** String
**Required:** No

전화번호로 필터링합니다.

#### `populates[]`

**Type:** String
**Required:** No

포함할 관련 데이터의 선택적 배열입니다. 사용 가능한 옵션: `client`, `project`, `projectFlow`.

### Request

#### Node.js

```javascript
import axios from 'axios';

const options = {
  method: 'GET',
  url: 'https://api.verifik.co/v2/phone-validations',
  params: {
    page: 1,
    limit: 10,
    status: 'validated',
    type: 'validation',
    countryCode: '+1',
    'populates[]': ['client', 'project']
  },
  headers: {
    'Content-Type': 'application/json',
    'Authorization': 'Bearer <your_token>'
  }
};

try {
  const { data } = await axios.request(options);
  console.log(data);
} catch (error) {
  console.error(error);
}
```

#### Python

```python
import http.client

conn = http.client.HTTPSConnection("api.verifik.co")

headers = {
    'Content-Type': 'application/json',
    'Authorization': 'Bearer <your_token>'
}

conn.request("GET", "/v2/phone-validations?page=1&limit=10&status=validated&type=validation&countryCode=%2B1&populates[]=client&populates[]=project", headers=headers)

res = conn.getresponse()
data = res.read()

print(data.decode("utf-8"))
```

#### PHP

```php
<?php

$client = new \GuzzleHttp\Client();

$response = $client->request('GET', 'https://api.verifik.co/v2/phone-validations', [
  'headers' => [
    'Content-Type' => 'application/json',
    'Authorization' => 'Bearer <your_token>',
  ],
  'query' => [
    'page' => 1,
    'limit' => 10,
    'status' => 'validated',
    'type' => 'validation',
    'countryCode' => '+1',
    'populates[]' => ['client', 'project']
  ]
]);

echo $response->getBody();
```

#### Go

```go
package main

import (
	"fmt"
	"io"
	"net/http"
)

func main() {
	url := "https://api.verifik.co/v2/phone-validations?page=1&limit=10&status=validated&type=validation&countryCode=%2B1&populates[]=client&populates[]=project"

	req, _ := http.NewRequest("GET", url, nil)
	req.Header.Add("Content-Type", "application/json")
	req.Header.Add("Authorization", "Bearer <your_token>")

	client := &http.Client{}
	res, _ := client.Do(req)
	defer res.Body.Close()

	body, _ := io.ReadAll(res.Body)
	fmt.Println(string(body))
}
```

### Response

#### 200

```json
{
  "success": true,
  "data": [
    {
      "_id": "phone_validation_123456789",
      "client": {
        "_id": "client_123456789",
        "name": "Example Client",
        "email": "client@example.com"
      },
      "project": {
        "_id": "project_123456789",
        "name": "Example Project",
        "description": "Example project description"
      },
      "status": "validated",
      "countryCode": "+1",
      "phone": "1234567890",
      "type": "validation",
      "validationMethod": "verificationCode",
      "expiresAt": "2024-01-15T11:30:00Z",
      "attempts": 1,
      "maxAttempts": 3,
      "createdAt": "2024-01-15T10:30:00Z",
      "updatedAt": "2024-01-15T10:32:00Z",
      "validatedAt": "2024-01-15T10:32:00Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 1,
    "pages": 1
  },
  "signature": {
    "dateTime": "April 11, 2023 12:25 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 400

```json
{
  "success": false,
  "error": "Invalid query parameters",
  "code": "INVALID_PARAMETERS"
}
```

## Features

- **전체 목록**: 계정의 모든 전화 검증을 조회합니다
- **페이지네이션**: page 및 limit 제어를 통한 페이지네이션 지원
- **고급 필터링**: 프로젝트, 상태, 유형, 국가 코드 및 전화번호로 필터링
- **데이터 채우기**: 클라이언트 및 프로젝트 데이터와 같은 관련 정보 포함
- **다중 상태**: 상태별 필터링(new, sent, validated, failed)
- **국가 코드**: 국제 국가 코드별 특정 필터링
- **다중 언어**: JavaScript, Python, PHP 및 Swift 지원
- **상세 정보**: 시도 횟수, 한도 및 검증 타임스탬프 포함
