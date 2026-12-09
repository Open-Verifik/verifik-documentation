# Verificación de identidad en Chile

> Verifica identidad en Chile con RUN/RUT: datos nominales frente a fuentes del registro civil oficial para KYC, onboarding y prevención de fraude.
> Canonical docs: https://docs.verifik.co/verifik-es/identidad/chile/

### Endpoint

**GET** `https://api.verifik.co/v2/cl/cedula`

Verifica identidad en Chile con RUN/RUT: datos nominales frente a fuentes del registro civil oficial para KYC, onboarding y prevención de fraude.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | Valores permitidos: RUN o RUT. Ambos se refieren al mismo número de identificación. Values: `RUN`, `RUT`. |
| `documentNumber` | `string` | Yes | — | Valor RUN/RUT sin espacios ni separadores. Example: `212957739`. |

### Example Query

```json
{
  "documentType": "RUN",
  "documentNumber": "212957739"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "documentType": "RUN",
    "documentNumber": "212957739",
    "firstName": "Carlos",
    "lastName": "Rodríguez",
    "fullName": "Carlos Rodríguez"
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "January 16, 2024 3:44 PM"
  },
  "id": "CL001"
}
```

#### 400

```json
{
  "message": "Invalid RUN number",
  "code": "INVALID_RUN"
}
```

La API de Verificación de Identidad de Verifik te ayuda a autenticar ciudadanos chilenos usando el Rol Único Nacional (RUN). Está diseñada para agilizar tus procesos de KYC (Conozca a su Cliente), prevenir fraudes y asegurar el cumplimiento normativo sin complicaciones.

Creamos esta integración para empresas que necesitan una forma rápida, segura y automatizada de confirmar la verdadera identidad de usuarios, empleados o clientes.

## ¿Qué valida esta API?

Nuestra API se conecta directamente con registros oficiales para validar:

-   **Nombre Completo y RUN/RUT**: Soporta *Rol Único Nacional* (RUN) o *Rol Único Tributario* (RUT). Estos son dos términos para el mismo número de identificación utilizado en Chile.
-   **Coincidencia de Identidad**: Verifica que el nombre proporcionado coincida con el número RUN/RUT.

Al verificar estos detalles, puedes tener la certeza de que la persona con la que tratas es real y posee un documento válido, reduciendo significativamente el riesgo de suplantación y fraude.

## Referencia de API

### Notas

-   Proporciona el RUN/RUT sin espacios o separadores.
-   **RUN vs RUT**: En Chile, RUN (Rol Único Nacional) y RUT (Rol Único Tributario) son dos términos que se refieren al mismo número de identificación. El gobierno chileno usa ambos términos de manera intercambiable:
  - **RUN** es el término usado por el Registro Civil para identificación personal
  - **RUT** es el término usado por el Servicio de Impuestos Internos (SII) para fines tributarios
  - Ambos términos identifican el mismo número único asignado a ciudadanos y residentes chilenos. Puedes usar `RUN` o `RUT` como parámetro `documentType` - ambos funcionarán de manera idéntica.

---

## Casos de Uso Comunes

-   **Fintech y Banca**: Verifica identidades al instante durante la apertura de cuentas o solicitudes de crédito.
-   **E-commerce y Delivery**: Autentica usuarios y repartidores antes de que se activen en tu plataforma.
-   **Recursos Humanos y Reclutamiento**: Valida documentos de candidatos como parte de tu proceso de contratación.
-   **Seguros y Salud**: Confirma identidades antes de emitir pólizas o proporcionar beneficios médicos.

## Fuentes Oficiales y Confiabilidad

Nos conectamos directamente con fuentes oficiales del gobierno chileno (Registro Civil) para asegurar que recibas información verificada y actualizada al minuto.
Cada consulta se maneja con estricto cumplimiento de estándares de seguridad y regulatorios.

## Beneficios Clave

-   **Cumplimiento Automatizado**: Agiliza tus verificaciones KYC para prevenir fraudes sin agregar fricción a tus usuarios.
-   **Resultados Instantáneos**: Procesa verificaciones en segundos, perfecto para onboarding digital en tiempo real.
-   **Datos Confiables**: Confía en datos obtenidos directamente de registros oficiales.
-   **Integración Sencilla**: Conéctate fácilmente vía nuestra API REST o usa nuestros SDKs compatibles.

## Cumplimiento y Seguridad

Priorizamos la seguridad de tus datos. Verifik usa encriptación avanzada (HTTPS/TLS 1.3) y estándares estrictos de gestión de privacidad para garantizar la confidencialidad.
Nuestro servicio está monitoreado 24/7 para disponibilidad y ofrece controles de acceso basados en roles para mantener seguro el acceso de tu equipo.

## Sobre Verifik

Verifik es una plataforma líder en verificación de identidad, cumplimiento y prevención de fraude en América Latina.
Nuestras APIs automatizan procesos de KYC, KYB, AML y validación biométrica, conectando empresas con fuentes oficiales de datos en Colombia, México, Perú, Chile, Uruguay, Argentina y más allá.

Referencia Markdown en texto plano

### Endpoint

```
GET https://api.verifik.co/v2/cl/cedula
```

- Query params: `documentType`, `documentNumber`
