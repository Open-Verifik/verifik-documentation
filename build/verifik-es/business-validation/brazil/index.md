# Verificación empresarial (CNPJ)

> Verificación empresarial en Brasil (CNPJ). La referencia HTTP completa está en Validación empresarial.
> Canonical docs: https://docs.verifik.co/verifik-es/business-validation/brazil/

Esta ruta de documentación se mantenía duplicada con parámetros incorrectos (`cnpj` en lugar de `documentType` / `documentNumber`). La referencia canónica en español para **`v2/br/company`** (encabezados, parámetros, ejemplos y respuestas) está en **[Verificación empresarial (CNPJ)](/verifik-es/validacion-empresarial/brazil)**.

Usa siempre `documentType=CNPJ` y un CNPJ de 14 dígitos en `documentNumber`, más `Accept: application/json` y tu token en `Authorization`.
