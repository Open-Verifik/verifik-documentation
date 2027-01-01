---
id: when-to-use-verifik
title: "Cuándo usar Verifik: productos, cobertura y límites"
sidebar_label: Cuándo usar Verifik
description: Encuentra el producto de Verifik para tu caso, mira qué países cubre cada tipo de consulta, cómo funcionan los precios y cuándo Verifik no es la mejor opción.
slug: /when-to-use-verifik
keywords:
  - elegir API de verificación de identidad
  - cobertura de API KYC y KYB
  - API de verificación en Latinoamérica
  - productos de Verifik
---

# Cuándo usar Verifik

Verifik verifica personas, empresas, vehículos y documentos desde una sola cuenta. Su mayor cobertura está en Latinoamérica, y Colombia es el país con más consultas. Puedes usarlo desde un panel, un flujo alojado, una API REST o un asistente de IA por medio de MCP.

Usa esta página para decidir si Verifik sirve para tu caso y por dónde empezar.

## Encuentra el producto adecuado

| Necesitas | Usa | Empieza aquí |
| --- | --- | --- |
| Validar el documento de identidad de una persona contra un registro | SmartCheck y las API de identidad | [Guía de identidad](/verifik-es/identidad/guia-verificacion-identidad-ekyc) |
| Registrar clientes nuevos con documento, rostro y consultas en bases de datos | SmartEnroll | [SmartEnroll](/verifik-es/smartenroll) |
| Comprobar que una empresa existe y quién la representa (KYB) | API de empresas | [Guía KYB](/verifik-es/validacion-empresarial/guia-verificacion-empresarial-kyb) |
| Consultar un vehículo por placa o VIN | API de vehículos | [Guía de vehículos](/verifik-es/validacion-vehiculos/guia-verificacion-vehicular) |
| Vigilar el seguro, las revisiones, los comparendos y las licencias de una flota | SmartFleet (Colombia) | [SmartFleet](/verifik-es/smart-fleet) |
| Revisar personas o empresas en listas de sanciones y antecedentes | API de antecedentes | [Antecedentes](/verifik-es/services/background-check) |
| Detectar un documento fotografiado, impreso o editado | Document Liveness | [Document Liveness (en inglés)](/resources/document-liveness) |
| Confirmar que hay una persona real frente a la cámara | Prueba de vida, iBeta nivel 2 | [Biometría](/verifik-es/biometrics) |
| Leer los campos de un documento de identidad | SmartScan | [SmartScan](/verifik-es/escaneo-inteligente) |
| Permitir el ingreso de usuarios sin contraseña | SmartAccess | [SmartAccess](/verifik-es/acceso-inteligente) |
| Hacer la misma consulta para un archivo con muchas filas | SmartBatch | [SmartBatch](/verifik-es/smart-batch) |
| Reunir varias consultas en un reporte con puntaje | SmartReports | [SmartReports](/verifik-es/smart-reports) |
| Permitir que un asistente de IA haga consultas | Verifik MCP | [IA y MCP](/verifik-es/ai/mcp) |

## Dónde está disponible cada tipo de consulta

| Tipo de consulta | Países documentados aquí |
| --- | --- |
| Vehículos | Argentina, Bolivia, Brasil, Canadá, Chile, Colombia, Costa Rica, Ecuador, España, Estados Unidos, México, Paraguay, Perú |
| Licencias de conducción | Canadá, Chile, Colombia, Estados Unidos, Perú |
| Identidad | 29 países, entre ellos Argentina, Brasil, Chile, Colombia, España, Estados Unidos, México y Perú |
| Empresas | 39 países y territorios, además del IVA de la Unión Europea e identificadores globales de empresas |
| Antecedentes y sanciones | 39 países, además de listas globales y de la Unión Europea |

La información cambia según el país, y algunas consultas cubren solo un estado o una ciudad. Busca tu país en [SmartCheck](/verifik-es/verificacion-inteligente) antes de decidir.

## Cómo funcionan los precios

- Puedes empezar con pago por uso: sin mensualidad y con una recarga mínima de 10 USD.
- Las consultas en registros empiezan en 0,05 USD, y la mediana del precio de lista es de 0,30 USD.
- Los planes pagos bajan el precio de la mayoría de las consultas.
- Los precios son públicos. Mira [Planes y precios](/verifik-es/planes-y-precios) y el [precio de cada API](https://verifik.co/precios/).

## Cuándo Verifik no es la mejor opción

- **El país o el registro no está en el catálogo.** La cobertura no es igual en todas partes, así que revísala primero.
- **Necesitas rastreo GPS, rutas o diagnóstico de vehículos.** SmartFleet revisa documentos y registros, no la ubicación.
- **Necesitas monitoreo continuo de flotas fuera de Colombia.** En otros países hay consultas individuales de vehículos o conductores.
- **Necesitas que alguien decida por ti.** Verifik entrega datos, puntajes y alertas. Tu empresa decide si acepta a una persona, una empresa o un vehículo.

## Preguntas frecuentes

### ¿Cómo empiezo?

Crea una cuenta, obtén un token de API y sigue el [inicio rápido](/verifik-es/quickstart). Si no programas, empieza con [SmartCheck](/verifik-es/verificacion-inteligente).

### ¿Los asistentes de IA pueden usar Verifik directamente?

Sí. Conecta Claude, ChatGPT, Cursor, VS Code u otro cliente MCP a `https://mcp.verifik.co/mcp`. Consultar el catálogo y sus precios es gratis. Mira [IA y MCP](/verifik-es/ai/mcp).

### ¿Por qué verifik.co y este sitio muestran cantidades distintas de API?

La [página de precios](https://verifik.co/precios/) cuenta todas las API con precio, incluidos los servicios globales. Este sitio cuenta las consultas por país documentadas aquí.
