# Eliminar una Validación Biométrica

> Elimina permanentemente un registro de Validación Biométrica y desvincula su Registro de Aplicación y Persona asociados mediante DELETE /v2/biometric-validations/{id}.
> Canonical docs: https://docs.verifik.co/verifik-es/resources/eliminar-una-validacion-biometrica/

### Endpoint

**DELETE** `https://api.verifik.co/v2/biometric-validations/{id}`

Elimina permanentemente la Validación Biométrica asociada a un Registro de Aplicación y desvincula limpiamente las referencias biometricValidation y person para permitir un nuevo enrolamiento o purga de datos.

- Eliminación irreversible
- Desvincula AppRegistration y Person

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | ObjectId hexadecimal de 24 caracteres del Registro de Aplicación / Validación Biométrica a eliminar. Example: `674de8df21c72be3cc42b8a7`. |

### Example Path Parameters

```json
{
  "id": "674de8df21c72be3cc42b8a7"
}
```

### Sample Responses

#### 200 OK

Validación Biométrica eliminada y desvinculada del Registro de Aplicación.

```json
{
  "data": {
    "deleted": true,
    "_id": "674de8df21c72be3cc42b8a7"
  }
}
```

#### 403 Forbidden

El token carece del claim `appRegistrationId` o del permiso de eliminación.

```json
{
  "code": "Forbidden",
  "message": "access_denied"
}
```

#### 404 Not Found

Registro de Aplicación o Validación Biométrica no encontrados.

```json
{
  "code": "NotFound",
  "message": "appRegistration_not_found"
}
```

> **WARNING: Acción permanente**
Eliminar una Validación Biométrica borra de forma irreversible el registro biométrico y limpia el enlace `biometricValidation` en el `AppRegistration` asociado.

Referencia rápida del endpoint

### Endpoint

```
DELETE https://api.verifik.co/v2/biometric-validations/{id}
```

- Encabezados: `Accept: application/json`, `Authorization: Bearer <token>`
- Parámetros de ruta: `id` (requerido).
