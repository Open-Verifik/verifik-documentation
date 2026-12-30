---
id: data-retention-overview
title: APIs de Retención y Privacidad de Datos
sidebar_label: "APIs de Retención y Privacidad de Datos"
description: Endpoints para gestionar políticas de retención, derecho de supresión y borrado automatizado de archivos KYC
---

### Descripción general

Las APIs de Retención de Datos permiten administrar políticas de almacenamiento, configurar ciclos de cumplimiento GDPR / Ley 1581 (Habeas Data) y ejecutar solicitudes de supresión manual sobre registros individuales o proyectos completos.

### Endpoints disponibles

| Método | Endpoint | Descripción |
| :--- | :--- | :--- |
| `GET` | [`/v2/data-retention/policy`](/verifik-es/resources/data-retention/retrieve-data-retention-policy) | Consultar la política efectiva de retención de una cuenta o proyecto |
| `PUT` | [`/v2/client-settings/data`](/verifik-es/resources/data-retention/update-client-retention-policy) | Actualizar la política de retención predeterminada de la cuenta |
| `PUT` | [`/v2/projects/:id/data-retention`](/verifik-es/resources/data-retention/update-project-retention-policy) | Configurar políticas específicas a nivel de proyecto |
| `DELETE` | [`/v2/document-validations/:id/files`](/verifik-es/resources/data-retention/delete-document-validation-files) | Eliminar imágenes de documentos conservando los resultados de validación |
| `DELETE` | [`/v2/app-registrations/:id/data`](/verifik-es/resources/data-retention/delete-app-registration-data) | Derecho de supresión: eliminar permanentemente imágenes y PII de un usuario inscrito |
| `POST` | [`/v2/data-retention/erase`](/verifik-es/resources/data-retention/erase-data-bulk) | Iniciar borrado masivo asíncrono por proyecto o cuenta |

Para conocer los modos de almacenamiento, tipos de archivos multimedia y purgas programadas en detalle, consulta la [Guía de Retención de Datos y Privacidad de SmartEnroll](/verifik-es/smartenroll/retencion-de-datos).
