# Cuándo usar Verifik

> Encuentra el producto de Verifik para tu caso, mira qué países cubre cada tipo de consulta, cómo funcionan los precios y cuándo Verifik no es la mejor opción.
> Canonical docs: https://docs.verifik.co/verifik-es/when-to-use-verifik/

Verifik verifica personas, empresas, vehículos y documentos desde una sola cuenta. Su mayor cobertura está en Latinoamérica, y Colombia es el país con más consultas. Puedes usarlo desde un panel, un flujo alojado, una API REST o un asistente de IA por medio de MCP.

Usa esta página para decidir si Verifik sirve para tu caso y por dónde empezar.

[Empieza con el inicio rápido](/verifik-es/quickstart) [Busca en el catálogo](/verifik-es/verificacion-inteligente)

## Encuentra el producto adecuado

### Verificar personas

- [Guía de identidad](/verifik-es/identidad/guia-verificacion-identidad-ekyc) Valida el documento de identidad de una persona contra un registro
- [SmartEnroll](/verifik-es/smartenroll) Registra clientes nuevos con documento, rostro y consultas en bases de datos
- [Antecedentes](/verifik-es/services/background-check) Revisa personas o empresas en listas de sanciones y antecedentes
- [SmartAccess](/verifik-es/acceso-inteligente) Permite el ingreso de usuarios sin contraseña

### Verificar empresas y vehículos

- [Guía KYB](/verifik-es/validacion-empresarial/guia-verificacion-empresarial-kyb) Comprueba que una empresa existe y quién la representa
- [Guía de vehículos](/verifik-es/validacion-vehiculos/guia-verificacion-vehicular) Consulta un vehículo por placa o VIN
- [SmartFleet](/verifik-es/smart-fleet) Vigila el seguro, las revisiones, los comparendos y las licencias de una flota en Colombia

### Verificar documentos y rostros

- [Document Liveness (en inglés)](/resources/document-liveness) Detecta un documento fotografiado, impreso o editado
- [Biometría](/verifik-es/biometrics) Confirma que hay una persona real frente a la cámara, con prueba de vida iBeta nivel 2
- [SmartScan](/verifik-es/escaneo-inteligente) Lee los campos de un documento de identidad

### Hacer muchas consultas o automatizarlas

- [SmartBatch](/verifik-es/smart-batch) Haz la misma consulta para un archivo con muchas filas
- [SmartReports](/verifik-es/smart-reports) Reúne varias consultas en un reporte con puntaje
- [IA y MCP](/verifik-es/ai/mcp) Permite que un asistente de IA haga consultas

## Dónde está disponible cada tipo de consulta

El número sobre cada columna indica cuántos países documenta este sitio para esa consulta. La tabla muestra los países latinoamericanos con más cobertura, además de Canadá, España y Estados Unidos. "Conductores" se refiere a licencias de conducción, y "Antecedentes" incluye listas de sanciones.

| País | **29** Identidad | **39** Empresas | **13** Vehículos | **5** Conductores | **39** Antecedentes |
| --- | :---: | :---: | :---: | :---: | :---: |
| Argentina | ✓ | ✓ | ✓ |   | ✓ |
| Bolivia | ✓ | ✓ | ✓ |   | ✓ |
| Brasil | ✓ | ✓ | ✓ |   | ✓ |
| Canadá | ✓ | ✓ | ✓ | ✓ | ✓ |
| Chile | ✓ | ✓ | ✓ | ✓ | ✓ |
| Colombia | ✓ | ✓ | ✓ | ✓ | ✓ |
| Costa Rica | ✓ | ✓ | ✓ |   | ✓ |
| Ecuador | ✓ | ✓ | ✓ |   | ✓ |
| España | ✓ | ✓ | ✓ |   | ✓ |
| Estados Unidos | ✓ | ✓ | ✓ | ✓ | ✓ |
| México | ✓ | ✓ | ✓ |   | ✓ |
| Panamá | ✓ | ✓ |   |   | ✓ |
| Paraguay | ✓ | ✓ | ✓ |   | ✓ |
| Perú | ✓ | ✓ | ✓ | ✓ | ✓ |
| Uruguay | ✓ | ✓ |   |   | ✓ |
| Venezuela | ✓ | ✓ |   |   | ✓ |

La información cambia según el país, y algunas consultas cubren solo un estado o una ciudad. Busca tu país en [SmartCheck](/verifik-es/verificacion-inteligente) antes de decidir.

## Cómo funcionan los precios

**0 USD** Mensualidad con pago por uso

**10 USD** Recarga mínima

**0,05 USD** Precio inicial por consulta en registros

**0,30 USD** Mediana del precio de lista por consulta en registros

Los planes pagos bajan el precio de la mayoría de las consultas. Los precios son públicos. Mira [Planes y precios](/verifik-es/planes-y-precios) y el [precio de cada API](https://verifik.co/precios/).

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
