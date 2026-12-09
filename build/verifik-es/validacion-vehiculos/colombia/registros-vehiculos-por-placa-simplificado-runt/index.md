# Validación Simplificada de Vehículos por Placa en RUNT

> Consulta detalles esenciales del vehículo en el RUNT Colombia usando la placa. API rápida y eficiente para verificación básica.
> Canonical docs: https://docs.verifik.co/verifik-es/validacion-vehiculos/colombia/registros-vehiculos-por-placa-simplificado-runt/

### Endpoint

**GET** `https://api.verifik.co/v2/co/runt/vehicle-by-plate-simplified`

Versión simplificada de la consulta vehicular en RUNT (Registro Único Nacional de Tránsito), con los indicadores legales y físicos esenciales. Envía documentType, documentNumber y plate como parámetros de consulta.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | Tipo de documento del propietario. Valores permitidos: CC, CE, PA, NIT. Values: `CC`, `CE`, `PA`, `NIT`. |
| `documentNumber` | `string` | Yes | — | Número de documento del propietario, sin espacios ni puntos. Example: `123456789`. |
| `plate` | `string` | Yes | — | Placa a consultar (normalmente 5–9 caracteres según reglas de validación de la API). Example: `ABC123`. |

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
    "documentNumber": "31527228",
    "documentType": "CC",
    "plate": "WHH662",
    "vehicle": {
      "capacidadCarga": "0 KILO",
      "cilindraje": "4500",
      "clasificacion": "AUTOMOVIL",
      "color": "BLANCO VERDE",
      "diasMatriculado": "6686",
      "esRegrabadoChasis": "NO",
      "esRegrabadoMotor": "NO",
      "esRegrabadoSerie": "SI",
      "esRegrabadoVin": "NO",
      "homologaciones": [],
      "idTipoServicio": "2",
      "linea": "T 45",
      "marca": "MAZDA",
      "modelo": "1999",
      "mostrarSolicitudes": "SI",
      "noChasis": "T45LB00445",
      "noPlaca": "WHH662",
      "numRegraSerie": "T45LB9900385RG",
      "organismoTransito": "STRIA DE TTOyTTE MEDELLIN",
      "pasajerosSentados": "30",
      "pesoBruto": null,
      "prendas": "NO",
      "puertas": "2",
      "repotenciado": "NO",
      "seguridadEstado": "NO",
      "tarjetaServicio": "SI",
      "tieneLTImportacion": true,
      "tipoCarroceria": "CERRADA",
      "tipoCombustible": "DIESEL",
      "tipoServicio": "Público",
      "toneladas": "0.00",
      "validacionDIAN": "Exitoso",
      "vehiculoEnsenanza": "NO",
      "verValidaDIAN": false
    }
  },
  "signature": {
    "dateTime": "October 10, 2025 8:10 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "GVMFW"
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

#### 409 (2)

```json
{
  "code": "MissingParameter",
  "message": "documentType must be one of: [CC, CE, PA, NIT]"
}
```

#### 409 (3)

```json
{
  "code": "MissingParameter",
  "message": "missing documentNumber\n"
}
```

La API de Validación Vehicular Simplificada de Verifik permite consultar información esencial del vehículo en el Registro Único Nacional de Tránsito (RUNT) utilizando la placa y el número de documento del propietario.

Esta versión ligera de la consulta vehicular está diseñada para aplicaciones que requieren una verificación rápida de la identidad del vehículo y sus características básicas, sin la carga de datos extensos como el historial de seguros y revisiones técnico-mecánicas.

## ¿Qué información devuelve la API?

Al realizar una consulta, la API retorna detalles clave del vehículo, incluyendo:

-   Número de placa del vehículo
-   Marca, modelo y línea
-   Color y tipo de servicio (ej. Público, Particular)
-   Clase (ej. Automóvil, Camión)
-   Números de motor, chasis y VIN
-   Estado del registro (Activo)

Estos datos son suficientes para la verificación básica de identidad y gestión de inventarios.

## Referencia de API

### Notas

-   Esta versión simplificada proporciona información esencial del vehículo sin datos detallados de seguros e inspección técnica.
-   El estado del vehículo "ACTIVO" significa que el vehículo está actualmente registrado y operativo.
-   Se proporcionan números VIN (Número de Identificación del Vehículo) y chasis para identificación del vehículo.
-   Este servicio es ideal para necesidades básicas de verificación de vehículos.

### Más información

Las secciones siguientes son documentación de producto general (no forman parte del contrato de la API).

---

## Casos de Uso Empresariales

La API de consulta simplificada RUNT es ideal para:

-   **Gestión de Parqueaderos**: Para verificar detalles del vehículo en puntos de entrada/salida.
-   **Logística y Gestión de Flotas**: Registro rápido de vehículos en sistemas internos.
-   **Tiendas de Repuestos**: Para confirmar especificaciones del vehículo para compatibilidad de partes.
-   **Peajes y Control de Acceso**: Validación rápida de la categoría del vehículo.

## Cumplimiento y Calidad de Datos

### Cumplimiento, disponibilidad y precisión

La API se conecta directamente con fuentes oficiales como el RUNT, garantizando:

-   Información verificada y actualizada.
-   Alta disponibilidad y tiempos de respuesta óptimos.
-   Cumplimiento normativo con leyes de protección de datos.

### Información técnica adicional

-   **Método**: GET
-   **Formato de respuesta**: JSON
-   **Frecuencia de actualización**: Tiempo real
-   **Fuente oficial**: RUNT Colombia
-   **Cobertura**: Nacional

## Sobre Verifik

Verifik es una plataforma de verificación de identidad y cumplimiento que conecta empresas con fuentes oficiales en toda América Latina.

Referencia Markdown en texto plano

### Endpoint

```
GET https://api.verifik.co/v2/co/runt/vehicle-by-plate-simplified
```

- Query params: `documentType`, `documentNumber`, `plate`
