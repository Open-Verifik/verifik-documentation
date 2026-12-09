# Verificación de identidad en Costa Rica

> Valida la identidad de personas en Costa Rica con la API KYC de Verifik. Conecta con fuentes oficiales y verifica datos personales en segundos.
> Canonical docs: https://docs.verifik.co/verifik-es/identity-validation/costa-rica/

### Endpoint

**GET** `https://api.verifik.co/v2/cr/cedula`

Valida la identidad de personas en Costa Rica con la API KYC de Verifik. Conecta con fuentes oficiales y verifica datos personales en segundos.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | Tipo de documento. Valor permitido: CCCR. |
| `documentNumber` | `string` | Yes | — | Número de cédula sin espacios. Example: `010000001`. |

### Example Query

```json
{
  "documentType": "CCCR",
  "documentNumber": "010000001"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "documentType": "CCCR",
    "documentNumber": "010000001",
    "firstName": "MARIA ELENA",
    "lastName": "LOPEZ GARCIA",
    "fullName": "MARIA ELENA LOPEZ GARCIA"
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "July 27, 2026 3:00 PM"
  }
}
```

#### 400

```json
{
  "message": "Invalid document number",
  "code": "INVALID_DOCUMENT"
}
```

La API de Verificación de Identidad de Verifik te ayuda a autenticar ciudadanos costarricenses usando datos oficiales del gobierno. Está diseñada para agilizar tus procesos de KYC (Conozca a su Cliente), prevenir fraudes y asegurar el cumplimiento normativo sin complicaciones.

Creamos esta integración para empresas que necesitan una forma rápida, segura y automatizada de confirmar la verdadera identidad de usuarios, empleados o clientes.

## ¿Qué valida esta API?

Nuestra API se conecta directamente con registros oficiales para validar:

-   **Nombre Completo y Número CCCR**: Soporta *Cédula de Identidad Costarricense* (CCCR).
-   **Coincidencia de Identidad**: Verifica que el nombre proporcionado coincida con el número CCCR.

Al verificar estos detalles, puedes tener la certeza de que la persona con la que tratas es real y posee un documento válido, reduciendo significativamente el riesgo de suplantación y fraude.

Referencia Markdown en texto plano

### Endpoint

```
GET https://api.verifik.co/v2/cr/cedula
```

- Query params: `documentType`, `documentNumber`
