---
id: smart-fleet
title: "SmartFleet: monitoreo de vehículos y conductores para flotas"
sidebar_label: SmartFleet
description: SmartFleet revisa periódicamente los vehículos y conductores de una flota en Colombia y te avisa sobre SOAT, tecnomecánica, comparendos y licencias.
slug: /smart-fleet
keywords:
  - monitoreo de flotas
  - alertas de vencimiento del SOAT
  - validar licencia de conducción
  - alertas de comparendos
  - verificación de flotas en Colombia
---

# SmartFleet

**SmartFleet es el producto de Verifik para monitorear vehículos y conductores.** Registras la flota una vez, eliges qué vigilar, y SmartFleet repite las consultas según la frecuencia que definas. Te avisa cuando algo necesita atención: un SOAT o una revisión tecnomecánica por vencer, un comparendo nuevo, un cambio de propietario, un siniestro nuevo o un problema con la licencia de un conductor.

Está pensado para empresas que dependen de muchos vehículos y conductores: plataformas de transporte y taxis, logística y entregas, alquiler de vehículos y cualquier negocio con flota propia.

**País disponible:** Colombia. En otros países, usa las API de [vehículos](/verifik-es/validacion-vehiculos/guia-verificacion-vehicular) y [conductores](/verifik-es/driver-validation) para consultas individuales.

## Qué revisa SmartFleet

| Consulta | Aplica a | Datos necesarios | Recibes una alerta cuando |
| --- | --- | --- | --- |
| Seguro obligatorio (SOAT) | Vehículo | Placa y documento del propietario, o VIN | Está por vencer o ya venció |
| Revisión tecnomecánica (RTM) | Vehículo | Placa y documento del propietario, o VIN | Está por vencer o ya venció |
| Comparendos y multas | Vehículo | Placa | Aparece uno nuevo o cambia un valor |
| Siniestros | Vehículo | Placa | Aparece un siniestro nuevo |
| Propietario | Vehículo | Placa | Cambia el propietario |
| Licencia de conducción | Conductor | Documento del conductor | Está por vencer o ya venció |
| Comparendos y multas | Conductor | Documento del conductor | Aparece uno nuevo o cambia un valor |

El SOAT y la RTM salen de la misma consulta, así que vigilar ambos no cuesta el doble. La consulta de propietario requiere un plan pago y la aprobación de Verifik.

## Cómo funciona

1. **Agrega tu flota.** Registra vehículos y conductores en el panel o por API, y organízalos en grupos si lo necesitas.
2. **Crea reglas de monitoreo.** Una regla cubre un vehículo o conductor, un grupo o toda la flota. Elige frecuencia diaria, semanal, quincenal, mensual o un intervalo propio de 1 a 90 días.
3. **Recibe alertas.** Elige para cada regla avisos en la aplicación, por correo, webhook, SMS o WhatsApp.

La primera consulta registra el punto de partida. Los comparendos, siniestros y propietarios que ya existían no generan alertas, pero un seguro, una revisión o una licencia vencidos o por vencer sí.

## Cuánto cuesta

SmartFleet no tiene una suscripción aparte ni un cargo por monitoreo. Cada consulta usa tus créditos de Verifik al precio de tu plan. Puedes ver una estimación antes de guardar una regla.

| Plan | Vehículos y conductores que puedes monitorear |
| --- | ---: |
| Pago por uso | 50 |
| SmartBasic | 100 |
| SmartPlus | 500 |
| SmartBusiness | 2.500 |
| SmartEnterprise | 10.000 |

Consulta [Planes y precios](/verifik-es/planes-y-precios) y la [Política de facturación](/verifik-es/politica-de-facturacion) para saber cuándo se cobra una consulta.

## Conecta SmartFleet con tus sistemas

- **Webhooks:** cada alerta puede llegar a tu servidor como un evento `fleet_alert_*`. Mira [Webhooks de SmartFleet](/verifik-es/resources/smart-fleet-webhooks).
- **Asistentes de IA:** el [servidor MCP de Verifik](/verifik-es/ai/mcp) puede listar tus vehículos y conductores, reglas y alertas.
- **API REST:** las flotas, reglas y alertas están disponibles en `https://api.verifik.co/v2` con tu token de API.

## Preguntas frecuentes

### ¿SmartFleet muestra dónde están los vehículos?

No. SmartFleet revisa documentos, comparendos, siniestros y propietarios. No ofrece ubicación GPS, rutas, combustible ni datos del motor, así que complementa un sistema de rastreo y no lo reemplaza.

### ¿Necesito SmartFleet para una sola consulta?

No. Para consultar una vez un vehículo o conductor, usa directamente las [API de vehículos de Colombia](/verifik-es/validacion-vehiculos/colombia). Para revisar una sola vez un archivo con muchos vehículos, usa [SmartBatch](/verifik-es/smart-batch). SmartFleet es para consultas que deben repetirse.

### ¿Puedo probarlo sin gastar créditos?

Sí. Con tu cuenta en modo Sandbox, SmartFleet usa datos de ejemplo y no cobra créditos.

## Páginas relacionadas

- [API de vehículos de Colombia](/verifik-es/validacion-vehiculos/colombia)
- [Cuándo usar Verifik](/verifik-es/when-to-use-verifik)
