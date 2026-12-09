# Valores de Vehículos por Código - Fasecolda

> Obtén valores e información de vehículos Fasecolda por código con la API de Verifik. Accede a datos completos de vehículos para Colombia.
> Canonical docs: https://docs.verifik.co/verifik-es/validacion-vehiculos/colombia/vehiculo-por-codigo-fasecolda/

La API de Valores de Vehículos por Código Fasecolda de Verifik te ayuda a obtener información completa de vehículos usando códigos Fasecolda. Está diseñada para agilizar tus procesos de verificación de vehículos, proporcionar valoraciones precisas y asegurar que tengas datos completos del vehículo.

Creamos esta integración para empresas que necesitan una forma rápida, segura y automatizada de acceder a información y valores de vehículos usando códigos Fasecolda.

## ¿Qué valida esta API?

Nuestra API se conecta directamente con registros oficiales de Fasecolda para validar:

-   **Información de Vehículo por Código**: Soporta códigos Fasecolda para identificar vehículos y sus características.
-   **Datos Completos del Vehículo**: Retorna clase de vehículo, marca, modelo, año, valor estimado, capacidad de carga, tipo de combustible y otros atributos clave.
-   **Valores de Vehículos**: Proporciona valores históricos para diferentes años de modelo y condiciones.

Al verificar estos detalles, puedes acceder a información completa del vehículo y valoraciones precisas, ayudando significativamente con transacciones y evaluaciones de vehículos.

## Referencia de API

### Endpoint

```
GET https://api.verifik.co/v2/co/fasecolda/values-by-code
```

Obtén **valores comerciales y atributos técnicos** del vehículo en Fasecolda usando el parámetro de consulta **`codeFasecolda`** (código de catálogo).

### Encabezados

| Name | Value |
| --- | --- |
| Accept | `application/json` |
| Authorization | `Bearer <token>` |

### Parámetros

| Name | Type | Required | Description |
| --- | --- | --- | --- |
| `codeFasecolda` | string | Yes | Código Fasecolda que identifica la configuración del vehículo. |

### Solicitud

#### Node.js

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v2/co/fasecolda/values-by-code", {
  params: { codeFasecolda: "08032036" },
  headers: {
    Accept: "application/json",
    Authorization: `Bearer ${process.env.VERIFIK_TOKEN}`
  },
});
console.log(data);
```

#### Python

```python
import os, requests

url = "https://api.verifik.co/v2/co/fasecolda/values-by-code"
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
params = {"codeFasecolda": "08032036"}
r = requests.get(url, headers=headers, params=params)
print(r.json())
```

### Respuesta

#### 200

```json
{
  "data": {
    "absShow": "NO",
    "airbags": "0",
    "airconditioningShow": "SI",
    "axles": "2",
    "bcpp": "64200",
    "brakes": "DISCO/TAMBOR",
    "capacityLoad": "0",
    "capacityPassengers": "5",
    "category": "LIVIANO PASAJEROS",
    "class": "AUTOMOVIL",
    "country": "COL",
    "cylinderCapacity": "1598",
    "doors": "5",
    "electricChairs": "0",
    "electricGlasses": "0",
    "electricMirrors": "0",
    "explorersShow": "NO",
    "foodSystem": "NO APLICA",
    "fuel": "GASOLINA",
    "groupUpdate": "1",
    "homoloCode": "08001151",
    "importedShow": "NO",
    "line1": "SANDERO [FL]",
    "line2": "AUTHENTIQUE",
    "line3": "MT 1600CC 8V AA",
    "long": "4057",
    "marke": "RENAULT",
    "novelty": "A",
    "observation": "",
    "plate": "ABC123",
    "power": "90",
    "rearSuspension": "NO APLICA",
    "reverseCameraShow": "NO",
    "segmentCylinder": "L",
    "segmentSize": "B",
    "sensorsShow": "NO",
    "service": "PARTICULAR",
    "sunroofShow": "NO",
    "tachometer": "NO APLICA",
    "traction": "DELANTERA",
    "transmission": "4X2",
    "typeAddress": "HIDRÁULICA",
    "typeAirConditioning": "MANUAL",
    "typeBox": "MECANICA",
    "typeHeadlights": "HALOGENO",
    "typology": "HATCHBACK",
    "upholsteryLeatherShow": "NO",
    "valueModel": [
      {
        "modelo": "2016",
        "valor": 34500,
        "estado": "USADO",
        "modeloId": 47,
        "idEstado": 1
      },
      {
        "modelo": "2015",
        "valor": 32800,
        "estado": "USADO",
        "modeloId": 46,
        "idEstado": 1
      }
    ],
    "weight": "1108"
  },
  "signature": {"message": "Certified by Verifik.co", "dateTime": "October 12, 2023 7:38 PM"},
  "id": "mhlt7"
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
  "message": "missing codeFasecolda"
}
```

### Notas

- Los códigos Fasecolda son identificadores únicos para modelos de vehículos y configuraciones.
- Este servicio proporciona la misma información detallada que el servicio basado en placa.
- Los valores se proporcionan en Pesos Colombianos (COP).
- El campo `bcpp` contiene el precio comercial base del vehículo.
- `estado: "USADO"` indica valores de vehículos usados.

### Más información

Las secciones siguientes son documentación general del producto (no forman parte del contrato de la API).

---

## Casos de Uso Comunes

-   **Valoración de Vehículos**: Obtén valores precisos de vehículos para seguros, ventas o tasaciones.
-   **Consulta de Información de Vehículos**: Accede a especificaciones y detalles completos del vehículo.
-   **Gestión de Flotas**: Verifica información de vehículos para operaciones de flota.
-   **Suscripción de Seguros**: Usa datos de vehículos para evaluación de pólizas de seguros.

## Fuentes Oficiales y Confiabilidad

Nos conectamos directamente con fuentes oficiales de Fasecolda para asegurar que recibas información verificada y actualizada al minuto.
Cada consulta se maneja con estricto cumplimiento de estándares de seguridad y regulatorios.

## Beneficios Clave

-   **Valoraciones Precisas**: Accede a valores y especificaciones oficiales de vehículos Fasecolda.
-   **Resultados Instantáneos**: Procesa verificaciones en segundos, perfecto para verificaciones de vehículos en tiempo real.
-   **Datos Confiables**: Confía en datos obtenidos directamente de registros oficiales de Fasecolda.
-   **Integración Sencilla**: Conéctate fácilmente vía nuestra API REST o usa nuestros SDKs compatibles.

## Cumplimiento y Seguridad

Priorizamos la seguridad de tus datos. Verifik usa encriptación avanzada (HTTPS/TLS 1.3) y estándares estrictos de gestión de privacidad para garantizar la confidencialidad.
Nuestro servicio está monitoreado 24/7 para disponibilidad y ofrece controles de acceso basados en roles para mantener seguro el acceso de tu equipo.

## Sobre Verifik

Verifik es una plataforma líder en verificación de identidad, cumplimiento y prevención de fraude en América Latina.
Nuestras APIs automatizan procesos de KYC, KYB, AML, validación de vehículos y validación biométrica, conectando empresas con fuentes oficiales de datos en Colombia, México, Perú, Chile, Uruguay, Argentina, Brasil y más allá.
