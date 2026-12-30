# API para validar cédula en Colombia (Registraduría)

> API para validar una cédula de ciudadanía en Colombia contra la Registraduría Nacional del Estado Civil.
> Canonical docs: https://docs.verifik.co/verifik-es/identidad/colombia/

### Endpoint

**GET** `https://api.verifik.co/v2/co/cedula`

API para validar una cédula de ciudadanía en Colombia contra la Registraduría Nacional del Estado Civil.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | Uno de CC, PPT. |
| `documentNumber` | `string` | Yes | — | Número de documento (sin espacios o puntos). Example: `123456789`. |

### Example Query

```json
{
  "documentType": "CC",
  "documentNumber": "123456789"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "arrayName": [
      "MARIA",
      "ELENA",
      "LOPEZ",
      "GARCIA"
    ],
    "documentNumber": "123456789",
    "documentType": "CC",
    "firstName": "MARIA ELENA",
    "fullName": "MARIA ELENA LOPEZ GARCIA",
    "lastName": "LOPEZ GARCIA"
  },
  "signature": {
    "dateTime": "October 8, 2025 8:21 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "I70IL"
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
  "message": "missing documentType\n"
}
```

#### 409 - Tipo de documento inválido

```json
{
  "code": "MissingParameter",
  "message": "documentType must be one of: [CC,PPT]"
}
```

#### 409 - Falta número de documento

```json
{
  "code": "MissingParameter",
  "message": "missing documentNumber\n"
}
```

Consulta el producto en [API KYC Colombia](https://verifik.co/api-kyc-colombia/).

La API de Verificación de Identidad de Verifik te ayuda a autenticar ciudadanos colombianos usando datos oficiales del gobierno. Está diseñada para agilizar tus procesos de KYC (Conozca a su Cliente), prevenir fraudes y asegurar el cumplimiento normativo sin complicaciones.

Creamos esta integración para empresas que necesitan una forma rápida, segura y automatizada de confirmar la verdadera identidad de usuarios, empleados o clientes.

## ¿Qué valida esta API?

Nuestra API se conecta directamente con registros oficiales para validar:

-   **Nombre Completo y Número de ID**: Soporta **CC**, **CE**, **PPT**, **NIT** y **PEP**. Devuelve `documentType`, `documentNumber`, `firstName`, `lastName`, `fullName` y `arrayName`.
-   **Verificación en Registro Oficial**: Confirma la identidad frente a las fuentes oficiales.
-   **¿Necesitas fecha de expedición o datos extendidos?**: Este endpoint no devuelve `expeditionDate`. Para fecha de expedición o datos adicionales de CC usa `/v2/co/cedula/extra` o `/v2/co/cedula/premium`; para vigencia migratoria usa `/v2/co/foreigner-id/ce` o `/v2/co/foreigner-id/ppt`.
-   **Coincidencia de Identidad**: Verifica que el nombre proporcionado coincida con el número de identificación.

Al verificar estos detalles, puedes tener la certeza de que la persona con la que tratas es real y posee un documento válido, reduciendo significativamente el riesgo de suplantación y fraude.

## Referencia de API

### Notas

- Usa `documentType=CC` para cédula; `PPT` para Permiso por Protección Temporal.

---

## Casos de Uso Comunes

-   **Fintech y Banca**: Verifica identidades al instante durante la apertura de cuentas o solicitudes de crédito.
-   **E-commerce y Delivery**: Autentica usuarios y repartidores antes de que se activen en tu plataforma.
-   **Recursos Humanos y Reclutamiento**: Valida documentos de candidatos como parte de tu proceso de contratación.
-   **Seguros y Salud**: Confirma identidades antes de emitir pólizas o proporcionar beneficios médicos.

## Fuentes Oficiales y Confiabilidad

Nos conectamos directamente con la *Registraduría Nacional del Estado Civil* de Colombia para asegurar que recibas información verificada y actualizada al minuto.
Cada consulta se maneja con estricto cumplimiento de estándares de seguridad y regulatorios, incluyendo:

-   **Ley 1581 de 2012** (Protección de Datos Personales)
-   **Circulares KYC/AML** de la UIAF y Superintendencia Financiera de Colombia

## Beneficios Clave

-   **Cumplimiento Automatizado**: Agiliza tus verificaciones KYC para prevenir fraudes sin agregar fricción a tus usuarios.
-   **Resultados Instantáneos**: Procesa verificaciones en segundos, perfecto para onboarding digital en tiempo real.
-   **Datos Confiables**: Confía en datos obtenidos directamente del gobierno colombiano.
-   **Integración Sencilla**: Conéctate fácilmente vía nuestra API REST o usa nuestros SDKs compatibles.

## Cumplimiento y Seguridad

Priorizamos la seguridad de tus datos. Verifik usa encriptación avanzada (HTTPS/TLS 1.3) y estándares estrictos de gestión de privacidad para garantizar la confidencialidad.
Nuestro servicio está monitoreado 24/7 para disponibilidad y ofrece controles de acceso basados en roles para mantener seguro el acceso de tu equipo.

## Sobre Verifik

Verifik es una plataforma líder en verificación de identidad, cumplimiento y prevención de fraude en América Latina.
Nuestras APIs automatizan procesos de KYC, KYB, AML y validación biométrica, conectando empresas con fuentes oficiales de datos en Colombia, México, Perú, Chile, Uruguay y más allá.

## APIs Relacionadas

Explora otros servicios de verificación en el ecosistema colombiano:

-   [**Validación Vehicular RUNT**](/verifik-es/validacion-de-vehiculo/colombia/vehiculo-por-placa-y-cedula-unicamente): Consulta historial y propiedad de vehículos.

## Preguntas Frecuentes (FAQ)

  ¿Esta API cumple con las leyes colombianas de protección de datos?

    Sí, Verifik cumple con la **Ley 1581 de 2012 (Habeas Data)** y se adhiere a las regulaciones KYC/AML establecidas por la UIAF y la Superintendencia Financiera. Aseguramos que todos los datos se procesen de forma segura y con la debida autorización.

  ¿Qué tipos de documentos se pueden verificar?

    La API soporta **Cédula de Ciudadanía (CC)** para ciudadanos colombianos y **Permiso por Protección Temporal (PPT)** para migrantes venezolanos.

  ¿Los datos se obtienen en tiempo real?

    Sí, nuestra API se conecta directamente con fuentes oficiales del gobierno para proporcionar información **en tiempo real** y actualizada, asegurando que siempre tengas el estado más reciente de una identidad.

Referencia Markdown en texto plano

### Endpoint

```
GET https://api.verifik.co/v2/co/cedula
```

- Query params: `documentType`, `documentNumber`
