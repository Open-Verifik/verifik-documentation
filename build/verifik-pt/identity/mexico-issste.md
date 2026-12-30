# México — Filiação à seguridade social ISSSTE

> Verifique por CURP a filiação à previdência social do setor público mexicano (ISSSTE) e os certificados oficiais de não filiação, incluindo situação trabalhista, fólio oficial, UUID do certificado e selo digital.
> Canonical docs: https://docs.verifik.co/verifik-pt/identity/mexico-issste/

### Endpoint

**GET** `https://api.verifik.co/v2/mx/issste/affiliation`

Verifique por CURP a filiação à previdência social do setor público mexicano (ISSSTE) e os certificados oficiais de não filiação, incluindo situação trabalhista, fólio oficial, UUID do certificado e selo digital.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | `string` | Yes | — | CURP mexicana (18 caracteres). Não diferencia maiúsculas de minúsculas. Example: `LOPE900501HDFGRN01`. |
| `documentType` | `string` | No | `CURP` | Tipo de documento. Valor permitido: CURP. Values: `CURP`. |
| `includePdf` | `boolean` | No | `false` | Indica se o certificado PDF oficial assinado digitalmente deve ser retornado, codificado em Base64, em certificate.pdfBase64. Example: `true`. |

### Example Query

```json
{
  "documentNumber": "LOPE900501HDFGRN01",
  "documentType": "CURP",
  "includePdf": true
}
```

### Sample Responses

#### 200 (Inactive / Non-affiliated)

```json
{
  "data": {
    "documentType": "CURP",
    "documentNumber": "LOPE900501HDFGRN01",
    "curp": "LOPE900501HDFGRN01",
    "firstName": "MARIA ELENA",
    "lastName": "LOPEZ GARCIA",
    "fullName": "MARIA ELENA LOPEZ GARCIA",
    "paternalSurname": "LOPEZ",
    "maternalSurname": "GARCIA",
    "dateOfBirth": "1990-05-01",
    "sex": "M",
    "gender": "MUJER",
    "affiliationStatus": "INACTIVO",
    "affiliationStatusDescription": "El ciudadano cuenta con registro previo en el ISSSTE pero se encuentra actualmente inactivo (sin relación laboral vigente en el sector público federal).",
    "certificate": {
      "institution": "Instituto de Seguridad y Servicios Sociales de los Trabajadores del Estado",
      "certificateType": "Constancia de acreditación de no afiliación",
      "folio": "082603377",
      "uuid": "1E031D08-A497-4A4B-B273-C8157CC8100C",
      "issuedAt": "29/10/2026 11:38:02 p. m.",
      "digitalSeal": "RCTlkw4xRsjDNzt0AO+/XXv6rWi2sAuzvNpALi7RCcIZ9qJOPOJRcAORXY/2VNtNcxYiE9IfL8KFHiKTYRQmqfQexN2hmQfUSaZVstY7W/2assOHy5L8DA1sK73Qd+ax51CZMbBnoxd8UGWe0r53koHTS2g0jkzf7yE+BQN58qg="
    }
  },
  "signature": {
    "dateTime": "October 30, 2026 11:30 AM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 404 (Not Found)

```json
{
  "code": "NotFound",
  "message": "Record not found."
}
```

#### 409 (Missing / Invalid Parameter)

```json
{
  "code": "MissingParameter",
  "message": "missing documentNumber\n"
}
```

A **API de filiação ao ISSSTE do México** da Verifik permite que organizações, empregadores e equipes de conformidade verifiquem a situação de filiação de um cidadão à previdência social do setor público e obtenham certificados oficiais de não filiação diretamente com uma **CURP** de 18 caracteres (*Clave Única de Registro de Población*):

- **Verificação da situação trabalhista**: determina se a pessoa está ativa (*ACTIVO*), inativa com registros históricos (*INACTIVO*) ou não localizada (*NO LOCALIZADO*) no registro federal de previdência social do setor público.
- **Dados digitais certificados**: extrai os metadados oficiais do certificado, incluindo número de fólio do código de barras, identificador único (UUID), data e hora de emissão e selo digital criptográfico.
- **Documento PDF oficial assinado**: gera e baixa, quando solicitado (`includePdf=true`), o certificado PDF oficial assinado digitalmente (*Constancia de Acreditación de No Afiliación*), codificado em Base64.
- **Validação demográfica federal**: valida e retorna o nome legal oficial do cidadão, separado em `firstName`, `paternalSurname`, `maternalSurname`, `dateOfBirth`, `sex` e `gender`.

---

## O que esta API valida?

- **Situação de filiação (`affiliationStatus`)**: informa se a pessoa tem vínculo trabalhista ativo no setor público com o governo mexicano (`ACTIVO`), se já trabalhou no setor público federal mas está inativa (`INACTIVO`) ou se nunca teve contribuições registradas (`NO LOCALIZADO`).
- **Confirmação demográfica**: verifica a identidade do cidadão e retorna atributos demográficos normalizados: `firstName`, `lastName`, `paternalSurname`, `maternalSurname`, `dateOfBirth` (`YYYY-MM-DD`), `sex` e `gender`.
- **Verificação do certificado digital (`certificate`)**: retorna os dados do certificado oficial:
  - `folio`: o fólio de registro único impresso ao lado do código de barras (por exemplo, `082611565`).
  - `uuid`: o UUID criptográfico oficial que rastreia o registro da certificação.
  - `issuedAt`: a data e hora exatas de geração do certificado.
  - `digitalSeal`: o hash criptográfico oficial codificado em base64 que garante validade legal à prova de adulteração.
  - `pdfBase64`: (opcional) o certificado PDF oficial completo assinado digitalmente.
- **Assinatura criptográfica da Verifik**: cada resposta é assinada pela Verifik para certificar a origem e a integridade da data e hora.

---

## Referência da API

### Notas

- Este endpoint tem preço inicial de **`0.50` créditos**.
- Consultas que retornam 404 (registro não encontrado) ou 409 (erros de validação) não descontam créditos.
- Para obter o arquivo PDF completo assinado digitalmente, informe o parâmetro de consulta `includePdf=true`.

---

## Sandbox e testes

Ao testar no **ambiente sandbox** (`mode: sandbox`), nenhum crédito é descontado e dados fictícios determinísticos são retornados:

| Perfil / caso de teste | Número do documento | Resultado esperado | Descrição |
| --- | --- | --- | --- |
| **Perfil inativo padrão** | `LOPE900501HDFGRN01` | `200 OK` | Pessoa de teste válida `MARIA ELENA LOPEZ GARCIA`, situação `INACTIVO`, fólio certificado `082603377`. |
| **Com certificado PDF em Base64** | `LOPE900501HDFGRN01` (`includePdf=true`) | `200 OK` | Inclui o certificado PDF oficial assinado em `certificate.pdfBase64`. |
| **Perfil de teste 2** | `PERJ900502HDFRRD02` | `200 OK` | Pessoa de teste válida `JOSE ANTONIO PEREZ RODRIGUEZ`. |
| **Perfil de teste 3** | `MARF900503HDFRNF03` | `200 OK` | Pessoa de teste válida `CARLA ISABEL MARTINEZ FERNANDEZ`. |
| **Registro não encontrado (404)** | `LOPE900404HDFNTF01` | `404 Not Found` | Simula uma CURP não localizada ou inexistente. |
| **Formato de CURP inválido (409)** | `INVALID123` | `409 Conflict` | Retorna `MissingParameter` ou `InvalidDocumentFormat`. |

---

## Casos de uso comuns

- **Admissão de funcionários e conformidade pré-contratação**: verifique se os candidatos que ingressam em empresas privadas não têm cargo ativo no setor público nem conflito de interesses.
- **Matrículas acadêmicas e universitárias**: agilize o cadastro de alunos e professores obtendo automaticamente o comprovante oficial de não filiação exigido para subsídios de saúde e bolsas de estudo.
- **Auditoria jurídica e previdenciária**: forneça trilhas de auditoria verificáveis, com selo digital e números de fólio do código de barras, para verificações de antecedentes trabalhistas.

---

## Endpoints relacionados

- [🇲🇽 México — CURP](/verifik-pt/identity/mexico): validação demográfica completa por CURP.
- [🇲🇽 México — RFC e conformidade fiscal](/verifik-pt/identity/mexico-rfc): validação bidirecional de RFC e de conformidade com os artigos 69 / 69-B do SAT.
- [🇲🇽 México — Licença profissional](/verifik-pt/identity/mexico-cedula-profesional): consulte diplomas universitários e licenças profissionais oficiais.

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/mx/issste/affiliation
```

- Parâmetros de consulta: `documentNumber`, `documentType`, `includePdf`
