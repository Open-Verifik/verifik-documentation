# Demos Interactivos y Simuladores

> Experimenta con los umbrales de calibración de Vivacidad de Documentos de Verifik, explora la cobertura de SmartCheck y prueba flujos de SmartEnroll, SmartAccess y SmartReports.
> Canonical docs: https://docs.verifik.co/verifik-es/demos/

Prueba la lógica de verificación de Verifik, los umbrales de calibración y las respuestas JSON certificadas directamente en el navegador antes de escribir una sola línea de código.

## Laboratorio de Calibración de Vivacidad de Documentos

Activa o desactiva pipelines individuales de antisuplantación, evalúa cómo responden los umbrales `SOFT` (`0.35`), `REGULAR` (`0.50`) y `HARD` (`0.70`) ante fotos de pantalla, fotocopias y retratos sustituidos, e inspecciona el informe forense IA por `$0.00`.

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
