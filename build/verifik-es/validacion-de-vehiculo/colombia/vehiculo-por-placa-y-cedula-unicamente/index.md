# RUNT- Validación de vehículos por placa y cédula

> Realiza la validación de vehículos en Colombia mediante el número de placa con la API de Verifik. Conecta al RUNT y obtén datos oficiales en segundos.
> Canonical docs: https://docs.verifik.co/verifik-es/validacion-de-vehiculo/colombia/vehiculo-por-placa-y-cedula-unicamente/

### Endpoint

**GET** `https://api.verifik.co/v2/co/runt/vehicle-by-plate`

Obtén un historial e informe técnico ampliado del vehículo en el RUNT usando la placa y los datos del titular: documentType y documentNumber en la consulta (SOAT, pólizas RC, TecnoMécánica, solicitudes de trámite, etc., según disponibilidad).

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | Tipo de documento del titular. Valores permitidos: CC, CE, PA, NIT. Values: `CC`, `CE`, `PA`, `NIT`. |
| `documentNumber` | `string` | Yes | — | Número de documento del titular, sin espacios ni puntos. Example: `123456789`. |
| `plate` | `string` | Yes | — | Placa a consultar (normalmente 5–9 caracteres según validación de la API). Example: `ABC123`. |

### Example Query

```json
{
  "documentType": "CC",
  "documentNumber": "123456789",
  "plate": "ABC123"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "informacionGeneral": {
      "noLicenciaTransito": "10021312347",
      "estadoDelVehiculo": "ACTIVO",
      "tipoServicio": "Particular",
      "claseVehiculo": "CAMIONETA",
      "marca": "MAZDA",
      "linea": "CX-30",
      "modelo": "2021",
      "color": "MACHINE GRAY",
      "noMotor": "PY402912330",
      "noChasis": "3MVDM2WLAML234946",
      "noVin": "3MVDM2WLAML234946",
      "cilidraje": "2488",
      "tipoCarroceria": "WAGON",
      "fechaMatricula": "17/10/2020",
      "tieneGravamenes": "NO",
      "organismoTransito": "SECRETARIA DISTRITAL DE MOVILIDAD DE BOGOTA",
      "prendas": "NO",
      "clasificacion": "AUTOMOVIL",
      "tipoCombustible": "GASOLINA",
      "noPlaca": "ABC123",
      "puertas": "5"
    },
    "datosTecnicos": {
      "pesoBrutoVehicular": "1939",
      "noEjes": "2",
      "pasajerosSentados": "5"
    },
    "soat": [
      {
        "noPoliza": "355100023467200",
        "fechaExpedicion": "03/10/2023",
        "fechaVigencia": "17/10/2023",
        "fechaVencimiento": "16/10/2024",
        "entidadExpideSoat": "SEGUROS COMERCIALES BOLIVAR S.A",
        "estado": "VIGENTE",
        "tipoTarifa": "221"
      }
    ],
    "polizasResponsabilidadCivil": [],
    "tecnoMecanica": [
      {
        "vigente": "NO APLICA"
      }
    ],
    "solicitudes": [
      {
        "noSolicitud": "124539870",
        "fechaSolicitud": "17/10/2020",
        "estado": "AUTORIZADA",
        "tramitesRealizados": "Tramite matricula inicial",
        "entidad": "SECRETARIA DISTRITAL DE MOVILIDAD DE BOGOTA"
      }
    ]
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "March 14, 2024 2:23 PM"
  },
  "id": "DWTV2"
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
  "message": "missing documentType. missing documentNumber. missing plate"
}
```

La API de validación vehicular de Verifik permite consultar información oficial registrada en el Registro Único Nacional de Tránsito (RUNT) de Colombia, utilizando el número de placa del vehículo como identificador principal.

Esta integración es ideal para empresas del sector automotriz, financiero, asegurador y de movilidad, que necesitan confirmar la autenticidad de los datos vehiculares antes de aprobar operaciones, emitir pólizas o realizar procesos de control y cumplimiento normativo.

## ¿Qué información devuelve la API?

Al realizar una consulta por placa, la API retorna datos actualizados directamente del RUNT, incluyendo:

-   Número de placa del vehículo
-   Marca, línea y modelo
-   Clase y tipo de servicio
-   Estado actual (activo, cancelado, en trámite)
-   Fecha de matrícula
-   Entidad registral
-   Información de propiedad y registro
-   Aseguradora y tipo de Pólizas (Responsabilidad Civil Contractual o Extracontractual, no todo riesgo).

Estos datos permiten validar la existencia, legalidad y estado operativo del vehículo consultado.

## Referencia de API

### Notas

-   RUNT proporciona información completa del vehículo incluyendo especificaciones técnicas y estado legal.
-   SOAT (Seguro Obligatorio de Accidentes de Tránsito) es el seguro obligatorio de accidentes en Colombia.
-   El estado "VIGENTE" indica pólizas de seguros activas/actuales.
-   El estado del vehículo "ACTIVO" significa que el vehículo está actualmente registrado y operativo.

### Más información

Las secciones siguientes son documentación de producto general (no forman parte del contrato de la API).

---

## Casos de Uso Empresariales

La API de consulta de vehículos por placa en RUNT es utilizada por múltiples sectores:

-   **Aseguradoras y financieras**: verificación de activos vehiculares antes de otorgar créditos o pólizas.
-   **Empresas de movilidad y transporte**: validación del estado legal y técnico de los vehículos asociados.
-   **Plataformas de compraventa de autos usados**: confirmación de registros para prevenir fraudes.
-   **Entidades gubernamentales o de control**: cruces automáticos para auditorías o procesos de fiscalización.

## Cumplimiento y Calidad de Datos

### Cumplimiento, disponibilidad y precisión

La API se conecta directamente con fuentes oficiales como el RUNT, garantizando:

-   Información verificada y actualizada.
-   Alta disponibilidad y tiempos de respuesta óptimos.
-   Cumplimiento normativo bajo estándares KYC, KYB y AML.
-   Protección de datos conforme a la Ley 1581 de 2012 y regulaciones de la Superintendencia de Transporte.

Verifik monitorea continuamente la disponibilidad de la fuente y actualiza su servicio para asegurar la continuidad operativa y la confiabilidad de los resultados.

### Información técnica adicional

-   **Método**: GET
-   **Formato de respuesta**: JSON
-   **Frecuencia de actualización**: Tiempo real según fuente RUNT
-   **Fuente oficial**: Registro Único Nacional de Tránsito (RUNT), Colombia
-   **Cobertura**: Nacional

## Sobre Verifik

Verifik es una plataforma de verificación de identidad y cumplimiento que conecta empresas con fuentes oficiales en toda América Latina.
Sus soluciones API automatizan procesos de KYC, KYB, AML y validación de vehículos, reduciendo el riesgo de fraude y fortaleciendo la confianza digital.

Referencia Markdown en texto plano

### Endpoint

```
GET https://api.verifik.co/v2/co/runt/vehicle-by-plate
```

- Query params: `documentType`, `documentNumber`, `plate`
