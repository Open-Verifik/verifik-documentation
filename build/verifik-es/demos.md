# Demos Interactivos y Simuladores

> Experimenta con los umbrales de calibración de Vivacidad de Documentos de Verifik, explora la cobertura de SmartCheck y prueba flujos de SmartEnroll, SmartAccess y SmartReports.
> Canonical docs: https://docs.verifik.co/verifik-es/demos/

Ejecuta **solicitudes reales a la API de Verifik** directamente desde tu navegador: conecta tu sesión de `ai.verifik.co` una sola vez (o prueba gratis la consulta enmascarada de Cédula Colombia sin token), calibra Vivacidad de Documentos en modo simulado o real e inspecciona respuestas JSON certificadas.

---

## Laboratorio de Calibración de Vivacidad de Documentos (Simulado y Real)

Alterna entre **Laboratorio Simulado (0 créditos)** para evaluar los umbrales `SOFT` (`0.35`), `REGULAR` (`0.50`) y `HARD` (`0.70`) o **API en Vivo (Verificación Real)** para subir la foto de un documento y ejecutar `POST /v2/document-liveness` con análisis forense IA.

> **TIP: Prueba cambiar escenarios y umbrales**
Selecciona **Printed Photocopy** (`0.421`) o **Swapped Portrait** (`0.612`) arriba y cambia su calibración entre `SOFT`, `REGULAR` y `HARD` para ver cómo el motor de Verifik actualiza `isLive` y `forensicAnalysis.recommendation` en tiempo real.

---

## Recorridos de Producto

Explora la arquitectura y flujos hospedados de extremo a extremo para onboarding, autenticación y reportes de cumplimiento automatizados.

    - [SmartEnroll](/verifik-es/smartenroll/): Combina OTP por correo/teléfono, OCR de documentos, Vivacidad de Documentos, Biometría Facial iBeta Nivel 2 y validación oficial con webhooks firmados.

    - [SmartAccess](/verifik-es/acceso-inteligente/): Integra Passkeys FIDO2/WebAuthn, OAuth 2.0 / OIDC con JWKS ES256, TOTP MFA, Step-Up biométrico e inicio de sesión HumanID de conocimiento cero.

    - [SmartReports](/verifik-es/smart-reports/run-a-smart-report/): Ejecuta presets multipaso, calcula puntajes de riesgo, genera informes PDF con Puppeteer y envía correos en una sola llamada POST /v2/smart-reports/run.

### Pruebas en Vivo en Smart-Agent y MCP

¿Quieres ejecutar solicitudes reales contra registros gubernamentales o permitir que tu agente IA inspeccione esquemas en vivo?

    - [SmartCheck API Playground](https://ai.verifik.co/postman): Prueba endpoints individuales de SmartCheck en vivo, inspecciona respuestas oficiales y genera tokens JWT en Smart-Agent.

    - [Demos de Biometría y HumanID](https://ai.verifik.co/smart-enroll/demos): Ejecuta pruebas con cámara en vivo para vitalidad facial iBeta Nivel 2, comparación 1:1, búsqueda 1:N y pruebas HumanID.

    - [Servidor Verifik MCP](/verifik-es/ai/mcp/): Conecta Cursor, Claude Code o VS Code a https://mcp.verifik.co/mcp e inspecciona esquemas y costos en créditos con gasto cero.

---

## Catálogo en Vivo de Cobertura SmartCheck

Filtra cada país documentado, alcance regional y capacidad de verificación a continuación, o copia un prompt MCP acotado por país directamente a tu agente de código IA.
