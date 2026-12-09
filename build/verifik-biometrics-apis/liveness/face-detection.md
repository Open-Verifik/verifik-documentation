# Face Detection

> Detect and extract faces from images
> Canonical docs: https://docs.verifik.co/verifik-biometrics-apis/liveness/face-detection/

### Endpoint

**POST** `https://api.verifik.co/v2/face-recognition/detect`

Detect and extract faces from images

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `image` | `string` | Yes | — | Base64 image data (data URI or raw base64). If an https URL is provided, it will be downloaded and converted internally. Example: `<base64 or https url>`. |
| `returnlandmarks` | `boolean` | No | `false` | Whether to return facial landmarks. Default: false. |
| `returnattributes` | `boolean` | No | `false` | Whether to return face attributes (age, gender, etc.). Default: false. |

### Example Request Body

```json
{
  "image": "<base64 or https url>",
  "return_landmarks": true,
  "return_attributes": true
}
```

### Sample Responses

#### 200

```json
{
  "id": "DETECT123",
  "data": {
    "faces": [
      {
        "bounding_box": {
          "x": 100,
          "y": 150,
          "width": 200,
          "height": 250
        },
        "confidence": 0.99,
        "landmarks": {
          "left_eye": {
            "x": 150,
            "y": 200
          },
          "right_eye": {
            "x": 250,
            "y": 200
          },
          "nose": {
            "x": 200,
            "y": 250
          },
          "mouth": {
            "x": 200,
            "y": 300
          }
        },
        "attributes": {
          "age": 30,
          "gender": "male"
        }
      }
    ],
    "face_count": 1
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "January 16, 2024 3:44 PM"
  }
}
```

#### 401/403

```json
{
  "message": "Authentication required",
  "code": "UNAUTHORIZED"
}
```

#### 409

```json
{
  "message": "\"image\" is required",
  "code": "MissingParameter"
}
```

#### 500

```json
{
  "message": "internal_error",
  "code": "ERROR"
}
```

Detects and extracts faces from images. This endpoint can be used to identify and locate faces in images before performing liveness detection or face comparison.

### Notes

- `image` may be base64 or an `https` URL. If URL, the service fetches and converts it internally.
- `return_landmarks` and `return_attributes` are optional and default to `false` for faster processing.
- The response includes bounding boxes for all detected faces in the image.

Plaintext Markdown Reference

### Endpoint

```
POST https://api.verifik.co/v2/face-recognition/detect
```

- Body params: `image`, `returnlandmarks`, `returnattributes`
