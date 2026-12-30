# Chile - Certificado de Antecedentes

> Verifique o Certificado de Antecedentes de um motorista ou candidato chileno no Registro Civil usando o folio e o código de verificação. Usa o endpoint de certificados do Registro Civil.
> Canonical docs: https://docs.verifik.co/verifik-pt/background-check/chile-antecedentes/

O **Certificado de Antecedentes** é a certidão de antecedentes criminais emitida pelo Registro Civil (SRCEI) do Chile. Plataformas de transporte por aplicativo e de entregas costumam pedir que os motoristas enviem uma durante o onboarding.

A Verifik faz a verificação com o endpoint [Verificação de certificados do Registro Civil](/verifik-pt/background-check/chile-certificate-verify). Você não precisa de um produto separado.

## O que você precisa pedir ao candidato

| Campo              | Onde aparece no certificado | Exemplo        |
| ------------------ | ----------------------------------- | -------------- |
| `folio`            | Número do folio, de 10 a 15 caracteres   | `50070080804`  |
| `verificationCode` | Código Verificador                  | `2aacbb9a636a` |

## Requisição

```bash
curl -G "https://api.verifik.co/v2/cl/registro-civil/certificado" \
  -H "Authorization: Bearer $VERIFIK_TOKEN" \
  --data-urlencode "folio=50070080804" \
  --data-urlencode "verificationCode=2aacbb9a636a"
```

A resposta confirma que o Registro Civil emitiu o certificado. Ela retorna `name`, `run` e `dateOfBirth` do titular, cada registro de condenações com sua entrada `fines` (por exemplo, `No registra anotaciones`) e o PDF oficial em `urlPDF` e `pdfBase64`. Consulte a [referência completa](/verifik-pt/background-check/chile-certificate-verify) para ver todos os campos e erros.

## Verificações de onboarding

- **Confira o titular.** Compare `details.run` com o documento do candidato. Você pode confirmar o RUN com [Cidadão chileno](/verifik-pt/identity/chile).
- **Confira a data de emissão.** Muitos programas só aceitam certificados emitidos nos últimos 60 dias. A data de emissão está impressa no PDF retornado.
- **Analise os registros.** Cada entrada em `details.registers` informa um registro e o que consta nele. Defina quais entradas bloqueiam o onboarding segundo sua política.

Uma consulta de antecedentes criminais apenas pelo RUN exige a ClaveÚnica do candidato; por isso, o folio do certificado é a forma de verificá-los pela Verifik.

## Relacionados

- [Chile - Veículo no registro de transporte (D80)](/verifik-pt/background-check/chile-d80)
- [API de uso](/verifik-pt/resources/usage) para informar quantas verificações cada país executou
