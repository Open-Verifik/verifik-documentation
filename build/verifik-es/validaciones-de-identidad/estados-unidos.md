# Verificación de SSN en Estados Unidos

> Valida Números de Seguro Social en Estados Unidos con la API KYC de Verifik. Conecta con fuentes oficiales y verifica datos de SSN en segundos.
> Canonical docs: https://docs.verifik.co/verifik-es/validaciones-de-identidad/estados-unidos/

### Endpoint

**GET** `https://api.verifik.co/v2/usa/ssn`

Valida Números de Seguro Social en Estados Unidos con la API KYC de Verifik. Conecta con fuentes oficiales y verifica datos de SSN en segundos.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | `string` | Yes | — | SSN a consultar, debe escribirse exactamente como aparece en el documento. Example: `123-45-678`. |

### Example Query

```json
{
  "documentNumber": "123-45-678"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "firstYearIssued": "1936",
    "issuingState": "Oklahoma (OK)",
    "SSN": "123-45-678",
    "valid": true
  },
  "signature": {
    "dateTime": "April 11, 2023 3:42 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 401

```json
{
  "message": "Authentication required",
  "code": "UNAUTHORIZED"
}
```

#### 403

```json
{
  "message": "Access forbidden",
  "code": "FORBIDDEN"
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
  "message": "missing documentNumber\n"
}
```

La API de Verificación de SSN de Verifik te ayuda a autenticar Números de Seguro Social (SSN) emitidos en Estados Unidos usando datos oficiales del gobierno. Está diseñada para agilizar tus procesos de KYC (Conozca a su Cliente), prevenir fraudes y asegurar el cumplimiento normativo sin complicaciones.

Creamos esta integración para empresas que necesitan una forma rápida, segura y automatizada de confirmar la validez de Números de Seguro Social.

## ¿Qué valida esta API?

Nuestra API se conecta directamente con registros oficiales para validar:

-   **Número SSN**: Verifica la autenticidad de Números de Seguro Social.
-   **Estado Emisor**: Identifica qué estado emitió el SSN.
-   **Primer Año Emitido**: Retorna el año cuando el SSN fue emitido por primera vez.
-   **Estado de Validez**: Confirma si el SSN es válido y activo.

Al verificar estos detalles, puedes tener la certeza de que el Número de Seguro Social es auténtico y válido, reduciendo significativamente el riesgo de fraude.

El Servicio de Verificación de SSN es una herramienta robusta diseñada para verificar Números de Seguro Social (SSN) emitidos en Estados Unidos. Este servicio permite a los usuarios validar rápidamente un SSN proporcionando detalles como el estado emisor y el primer año de emisión. La respuesta incluye el SSN en sí, el año en que fue emitido por primera vez, el estado emisor y el estado de validez del SSN. Esta herramienta es esencial para asegurar la precisión y autenticidad de los Números de Seguro Social.

## Casos de Uso Comunes

-   **Fintech y Banca**: Verifica SSNs al instante durante la apertura de cuentas o solicitudes de crédito.
-   **Empleo y Verificaciones de Antecedentes**: Autentica SSNs como parte de tu proceso de contratación y verificación.
-   **Seguros y Salud**: Confirma la validez de SSNs antes de emitir pólizas o proporcionar beneficios médicos.
-   **Servicios Gubernamentales**: Valida SSNs para cumplimiento y requisitos regulatorios.

## Fuentes Oficiales y Confiabilidad

Nos conectamos directamente con fuentes oficiales de datos de la Administración del Seguro Social de Estados Unidos para asegurar que recibas información verificada y actualizada al minuto.
Cada consulta se maneja con estricto cumplimiento de estándares de seguridad y regulatorios.

## Beneficios Clave

-   **Cumplimiento Automatizado**: Agiliza tus verificaciones para prevenir fraudes sin agregar fricción a tus usuarios.
-   **Resultados Instantáneos**: Procesa verificaciones en segundos, perfecto para onboarding digital en tiempo real.
-   **Datos Confiables**: Confía en datos obtenidos directamente de registros oficiales de la Administración del Seguro Social.
-   **Integración Sencilla**: Conéctate fácilmente vía nuestra API REST o usa nuestros SDKs compatibles.

## Cumplimiento y Seguridad

Priorizamos la seguridad de tus datos. Verifik usa encriptación avanzada (HTTPS/TLS 1.3) y estándares estrictos de gestión de privacidad para garantizar la confidencialidad.
Nuestro servicio está monitoreado 24/7 para disponibilidad y ofrece controles de acceso basados en roles para mantener seguro el acceso de tu equipo.

## Sobre Verifik

Verifik es una plataforma líder en verificación de identidad, cumplimiento y prevención de fraude en América Latina y América del Norte.
Nuestras APIs automatizan procesos de KYC, KYB, AML y validación biométrica, conectando empresas con fuentes oficiales de datos en Colombia, México, Perú, Chile, Uruguay, Argentina, Brasil, Estados Unidos y más allá.

Referencia Markdown en texto plano

### Endpoint

```
GET https://api.verifik.co/v2/usa/ssn
```

- Query params: `documentNumber`
