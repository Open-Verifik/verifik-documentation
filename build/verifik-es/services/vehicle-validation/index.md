# Validación de Vehículos

> Servicios integrales de validación de vehículos automotores y flotas en registros oficiales de tránsito y transporte.
> Canonical docs: https://docs.verifik.co/verifik-es/services/vehicle-validation/

> **INFO: Integración con SmartCheck**
Valida vehículos, inspecciona el estado de flotas y audita licencias de conducción de forma inmediata mediante **SmartCheck** en [ai.verifik.co/postman](https://ai.verifik.co/postman) o procesa lotes masivos con [SmartBatch](/verifik-es/smart-batch).

Las APIs de **Validación de Vehículos** de Verifik ofrecen acceso en tiempo real a registros oficiales de tránsito, historial legal y especificaciones técnicas automotrices en América Latina, Norteamérica y Europa.

Nuestras soluciones permiten a empresas de transporte, aseguradoras (insurtech), entidades de crédito vehicular y plataformas de compraventa verificar automotores en segundos mediante conexiones oficiales y tecnologías antifraude.

---

## Alcance de la Validación

El servicio de verificación vehicular abarca cinco categorías principales:

### 1. Ficha Técnica y Especificaciones del Fabricante
Obtén la información técnica oficial del vehículo registrada ante las autoridades:
- **Identificación del Vehículo**: Marca, línea o modelo, año modelo, tipo de servicio, clase de vehículo, tipo de carrocería y color.
- **Identificadores Seriales**: Número de Identificación Vehicular (VIN), número de motor y número de chasis.
- **Tren Motriz**: Cilindrada (cc), tipo de combustible (gasolina, diésel, híbrido, eléctrico) y transmisión.
- **Capacidad**: Número de pasajeros, capacidad de carga y peso bruto vehicular (PBV).

### 2. Estado Jurídico, Gravámenes y Medidas Cautelares
Comprueba la titularidad legal y confirma que el automotor se encuentre libre de limitaciones a la propiedad:
- Estado del registro (activo, cancelado, suspendido o desintegrado).
- Reportes por hurto, alertas de recuperación y solicitudes de inmovilización policial.
- Gravámenes a la propiedad, prendas financieras y embargos judiciales.
- Limitaciones para traspaso o medidas administrativas vigentes.

### 3. Seguros Obligatorios y Revisión Técnico-Mecánica
Valida la vigencia de las certificaciones de seguridad vial exigidas por ley:
- **Seguro Obligatorio de Accidentes de Tránsito (SOAT / Seguro Obligatorio)**: Número de póliza, aseguradora emisora, fecha de inicio y vencimiento.
- **Revisión Técnico-Mecánica y de Emisiones Contaminantes**: Centro de diagnóstico automotor emisor, estado de aprobación y fecha de vigencia.

### 4. Infracciones y Comparendos de Tránsito
Consulta el historial de multas del vehículo y del conductor:
- Infracciones de tránsito pendientes de pago, valor acumulado y códigos de comparendo.
- Notificaciones de fotodetección y órdenes de comparendo municipal o departamental.
- Acuerdos de pago suscritos y constancias de paz y salvo.
- Estado de la licencia de conducción, categorías habilitadas y puntos de penalización.

### 5. Avalúo Comercial e Historial Asegurador
Accede a valores de referencia y antecedentes ante aseguradoras:
- Tablas oficiales de avalúo y depreciación vehicular.
- Historial de siniestros, pérdidas parciales y declaraciones de pérdida total.
- Historial de traspasos y registros de propietarios anteriores.

---

## Cobertura Geográfica

| País | Parámetro Principal | Validaciones Disponibles |
|---|---|---|
| **Colombia** | Placa, VIN, Cédula | Ficha técnica, SOAT, Técnico-Mecánica, Embargos, Comparendos |
| **México** | Placa, VIN, NIV | Consulta en Repuve, estatus de robo, tenencias estatales |
| **Chile** | Placa Patente | Registro civil de vehículos, revisión técnica, multas TAG |
| **Perú** | Placa | Registro vehicular SUNARP, SOAT, multas e infracciones SAT |
| **Argentina** | Dominio (Patente) | Registro automotor DNRPA, infracciones, verificación VTV |
| **Brasil** | Placa, Renavam | Registro Renavam, impuesto IPVA, multas e infracciones |
| **Estados Unidos** | VIN, Placa + Estado | Especificaciones NHTSA, historial de título, gravámenes |
| **España** | Matrícula | Informe DGT, vigencia ITV, distintivo ambiental |

---

## Integración de la API

Consulta la información de cualquier automotor utilizando la placa (`plate`) y el código de país:

### Autenticación
Envía tu token Bearer en el encabezado `Authorization`:

```http
Authorization: Bearer <tu_token_jwt>
```

### Ejemplo de Solicitud

#### cURL

```bash
curl -X POST https://api.verifik.co/v2/vehicle \
  -H "Authorization: Bearer <tu_token_jwt>" \
  -H "Content-Type: application/json" \
  -d '{
    "plate": "ABC123",
    "country": "CO"
  }'
```

#### Node.js

```javascript
const axios = require('axios');

async function consultarVehiculo() {
  try {
    const respuesta = await axios.post(
      'https://api.verifik.co/v2/vehicle',
      {
        plate: 'ABC123',
        country: 'CO'
      },
      {
        headers: {
          'Authorization': `Bearer ${process.env.VERIFIK_API_KEY}`,
          'Content-Type': 'application/json'
        }
      }
    );

    console.log('Detalle del Vehículo:', respuesta.data);
  } catch (error) {
    console.error('Error al validar vehículo:', error.response?.data || error.message);
  }
}

consultarVehiculo();
```

#### Python

```python
import os
import requests

url = "https://api.verifik.co/v2/vehicle"
headers = {
    "Authorization": f"Bearer {os.environ.get('VERIFIK_API_KEY')}",
    "Content-Type": "application/json"
}
payload = {
    "plate": "ABC123",
    "country": "CO"
}

response = requests.post(url, json=payload, headers=headers)
data = response.json()
print("Datos del Vehículo:", data)
```

### Estructura de Respuesta

```json
{
  "status": "success",
  "data": {
    "plate": "ABC123",
    "country": "CO",
    "status": "ACTIVE",
    "vehicle": {
      "make": "TOYOTA",
      "model": "COROLLA",
      "year": 2022,
      "color": "PLATA METALICO",
      "vin": "9BRBD48E3N0123456",
      "engineNumber": "2ZR1234567",
      "cylinderCapacity": 1800,
      "fuelType": "GASOLINA",
      "serviceType": "PARTICULAR"
    },
    "insurance": {
      "soatValid": true,
      "soatExpiration": "2027-04-15",
      "underwriter": "Seguros del Estado"
    },
    "technicalInspection": {
      "valid": true,
      "expirationDate": "2027-02-28"
    },
    "legal": {
      "stolen": false,
      "hasLiens": false,
      "hasEmbargoes": false
    },
    "infractions": {
      "hasFines": false,
      "totalFinesCount": 0,
      "outstandingAmount": 0
    },
    "verifiedAt": "2026-10-30T22:25:00.000Z",
    "source": "official_transit_registry"
  },
  "signature": {
    "dateTime": "2026-10-30T22:25:00.000Z",
    "message": "Certified response"
  }
}
```

---

## Códigos de Estado HTTP

| Código HTTP | Descripción | Acción Requerida |
|---|---|---|
| `200 OK` | Registro vehicular obtenido correctamente | Procesar la ficha técnica y jurídica |
| `400 Bad Request` | Formato de placa o parámetros inválidos | Corregir la sintaxis de la placa |
| `401 Unauthorized` | Token de autorización expirado | Renovar credenciales de API |
| `404 Not Found` | Placa no encontrada en el registro oficial | Verificar caracteres de la placa |
| `500 Server Error` | Servicio oficial de tránsito no disponible | Reintentar la solicitud con espera exponencial |

---

## Casos de Uso en la Industria

- **Gestión de Flotas y Movilidad**: Supervisión automática de vencimientos de seguros e inspecciones para miles de vehículos activos.
- **Cotización Inmediata de Seguros**: Acceso a avalúos y perfiles de riesgo vehicular en segundos a partir de la placa.
- **Crédito Automotriz**: Validación de garantías, prendas y limitaciones al dominio antes del desembolso de préstamos.
