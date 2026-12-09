# Verificación de Siniestros - Fasecolda

> Servicio de verificación de historial de reclamos de seguros Fasecolda. Consulta el historial de siniestros de vehículos en Colombia con la API de Verifik.
> Canonical docs: https://docs.verifik.co/verifik-es/validacion-vehiculos/colombia/verificacion-siniestros-fasecolda/

La API de Verificación de Siniestros Fasecolda de Verifik te ayuda a verificar el historial de reclamos de seguros de vehículos en Colombia usando datos oficiales de Fasecolda. Está diseñada para agilizar tus procesos de verificación de vehículos, evaluar riesgos y asegurar que tengas información completa sobre el historial de seguros de un vehículo.

Creamos esta integración para empresas que necesitan una forma rápida, segura y automatizada de verificar reclamos de seguros e historial de accidentes de vehículos.

## ¿Qué valida esta API?

Nuestra API se conecta directamente con registros oficiales de Fasecolda para validar:

-   **Placa de Matrícula del Vehículo**: Soporta placas de vehículos colombianos.
-   **Historial de Reclamos de Seguros**: Retorna información completa sobre reclamos de seguros registrados asociados con el vehículo.
-   **Detalles de Reclamos**: Proporciona ID de reclamo, fecha de accidente y tipo de protección para cada reclamo.

Al verificar estos detalles, puedes evaluar el historial de seguros de un vehículo y riesgos potenciales, ayudando significativamente con la valoración de vehículos y evaluación de riesgos.

## Referencia de API

### Endpoint

```
GET https://api.verifik.co/v2/co/fasecolda/sinister
```

Consulta el historial de accidentes y **reclamos** (seguros) en Fasecolda usando la **placa** del vehículo como **parámetro de consulta** (`?plate=`).

### Encabezados

| Name | Value |
| --- | --- |
| Accept | `application/json` |
| Authorization | `Bearer <token>` |

### Parámetros

| Name | Type | Required | Description |
| --- | --- | --- | --- |
| `plate` | string | Yes | Placa del vehículo a consultar, sin espacios ni puntos. |

### Solicitud

#### Node.js

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v2/co/fasecolda/sinister", {
  params: { plate: "ABC123" },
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

url = "https://api.verifik.co/v2/co/fasecolda/sinister"
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
params = {"plate": "ABC123"}
r = requests.get(url, headers=headers, params=params)
print(r.json())
```

### Respuesta

#### 200

```json
{
  "data": {
    "plate": "KDK605",
    "sinister": [
      {
        "id": "1",
        "accidentDate": "20/01/2015",
        "protection": "Pérdida Menor Cuantía"
      },
      {
        "id": "2",
        "accidentDate": "17/08/2012",
        "protection": "Pérdida Menor Cuantía"
      },
      {
        "id": "3",
        "accidentDate": "16/01/2017",
        "protection": "Pérdida Menor Cuantía"
      }
    ]
  },
  "signature": {"message": "Certified by Verifik.co", "dateTime": "February 9, 2024 7:43 PM"},
  "id": "PFDB2"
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
  "message": "missing plate"
}
```

### Notas

- "Siniestro" se refiere a reclamos de seguros o accidentes en la terminología de seguros colombiana.
- "Pérdida Menor Cuantía" indica reclamos de pérdida menor.
- Este servicio es esencial para evaluar el historial de seguros de un vehículo y riesgos potenciales.
- Cada registro de reclamo incluye un ID único, fecha de accidente y tipo de protección.

### Más información

Las secciones siguientes son documentación general del producto (no forman parte del contrato de la API).

---

## Casos de Uso Comunes

-   **Compra de Vehículos**: Verifica el historial de reclamos de seguros antes de comprar un vehículo usado.
-   **Suscripción de Seguros**: Evalúa el riesgo del vehículo y el historial de seguros para la suscripción de pólizas.
-   **Gestión de Flotas**: Verifica reclamos de seguros para vehículos en tu flota.
-   **Valoración de Vehículos**: Usa el historial de reclamos para evaluar la condición y el valor del vehículo.

## Fuentes Oficiales y Confiabilidad

Nos conectamos directamente con fuentes oficiales de Fasecolda para asegurar que recibas información verificada y actualizada al minuto.
Cada consulta se maneja con estricto cumplimiento de estándares de seguridad y regulatorios.

## Beneficios Clave

-   **Evaluación de Riesgos**: Accede al historial completo de reclamos de seguros para evaluar el riesgo del vehículo.
-   **Resultados Instantáneos**: Procesa verificaciones en segundos, perfecto para verificaciones de vehículos en tiempo real.
-   **Datos Confiables**: Confía en datos obtenidos directamente de registros oficiales de Fasecolda.
-   **Integración Sencilla**: Conéctate fácilmente vía nuestra API REST o usa nuestros SDKs compatibles.

## Cumplimiento y Seguridad

Priorizamos la seguridad de tus datos. Verifik usa encriptación avanzada (HTTPS/TLS 1.3) y estándares estrictos de gestión de privacidad para garantizar la confidencialidad.
Nuestro servicio está monitoreado 24/7 para disponibilidad y ofrece controles de acceso basados en roles para mantener seguro el acceso de tu equipo.

## Sobre Verifik

Verifik es una plataforma líder en verificación de identidad, cumplimiento y prevención de fraude en América Latina.
Nuestras APIs automatizan procesos de KYC, KYB, AML, validación de vehículos y validación biométrica, conectando empresas con fuentes oficiales de datos en Colombia, México, Perú, Chile, Uruguay, Argentina, Brasil y más allá.
