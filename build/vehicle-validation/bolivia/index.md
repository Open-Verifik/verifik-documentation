# 🇧🇴 Bolivia - Vehicle Information

> Bolivian vehicle validation service for retrieving vehicle information by license plate
> Canonical docs: https://docs.verifik.co/vehicle-validation/bolivia/

### Endpoint

**GET** `https://api.verifik.co/v2/bo/vehicle`

Look up a vehicle by license plate (plate). Returns registration and vehicle details for verification and compliance.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `plate` | `string` | Yes | — | Vehicle license plate to be consulted. Example: `ABC1234`. |

### Example Query

```json
{
  "plate": "ABC1234"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "Policy": "180680443",
    "brand": "BAJAJ",
    "clase": "MOTOCICLETA - TRABAJO",
    "declaratory": "GRAL. SAAVEDRA",
    "plate": "1234ZYL",
    "service": "PARTICULAR",
    "type": "BOXER 150"
  },
  "signature": {
    "dateTime": "July 26, 2024 4:55 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "ZX35K"
}
```

#### 404

```json
{
  "code": "NotFound",
  "message": "Record not found."
}
```

#### 409

```json
{
  "code": "MissingParameter",
  "message": "missing plate\n"
}
```

#### 500

```json
{
  "code": "InternalServerError",
  "message": "Server error."
}
```

The Vehicle Information Service in Bolivia allows you to retrieve precise details about a vehicle registered in the country. By providing the license plate number, the service returns information such as the vehicle's policy number, brand, class (e.g., work motorcycle), registration location, service type (e.g., private), and model.

## Features

- **Vehicle Information Retrieval**: Get comprehensive vehicle details from Bolivian vehicle registry
- **License Plate Validation**: Verify vehicle license plates registered in Bolivia
- **Policy Information**: Retrieve vehicle insurance policy numbers
- **Vehicle Classification**: Get detailed vehicle class information (e.g., work motorcycle)
- **Registration Location**: Access vehicle registration location details
- **Service Type**: Determine if vehicle is private, commercial, or other service type
- **Brand and Model**: Get vehicle manufacturer and model information
- **Multiple Programming Languages**: Support for JavaScript, Python, PHP, and Swift
- **Real-time Data**: Access current and up-to-date vehicle information
- **Comprehensive Error Handling**: Detailed error responses for various scenarios

Plaintext Markdown Reference

### Endpoint

```
GET https://api.verifik.co/v2/bo/vehicle
```

- Query params: `plate`
