# SmartCheck

> Pesquise e teste o catálogo atual da Verifik por país: identidade, empresas, veículos, motoristas, antecedentes, jurídico, saúde e votação.
> Canonical docs: https://docs.verifik.co/verifik-pt/smartcheck/

**O SmartCheck é o catálogo de verificação da Verifik.** Pesquise uma fonte oficial, consulte os campos obrigatórios, teste o endpoint no Smart-Agent e use o mesmo serviço por REST, SmartBatch, SmartReports ou MCP.

    **Experimente o catálogo**
    Abra o SmartCheck API Playground, escolha um endpoint e teste com as credenciais da sua conta.

  [Abrir o SmartCheck →](https://ai.verifik.co/postman)

## Um catálogo, quatro formas de usar

    - [SmartCheck](https://ai.verifik.co/postman): Pesquise, filtre, teste e examine cada API de verificação no SmartCheck API Playground.

    - [API REST](/verifik-pt/api-reference/overview): Explore os fluxos hospedados, mais de 240 endpoints por país documentados, o SmartBatch e as APIs de gestão.

    - [SmartBatch](/verifik-pt/smart-batch): Execute verificações repetidas a partir de um arquivo ou da API, encadeie consultas dependentes e processe de forma assíncrona.

    - [MCP da Verifik](/verifik-pt/ai/mcp): Permita que Claude, Cursor, VS Code e outros clientes MCP descubram com segurança os endpoints da sua conta.

## O que o SmartCheck cobre

- **Identidade:** documentos nacionais, documentos de residentes estrangeiros, identificadores fiscais, licenças profissionais e registros de profissionais de saúde.
- **Empresas:** registros comerciais, identificadores fiscais, insolvência, sanções e consultas sobre beneficiários finais.
- **Veículos:** registro, placa, VIN, seguro, inspeção técnica, veículos roubados e registros de transporte.
- **Antecedentes:** antecedentes criminais, PEP, sanções, listas de observação, polícia, tribunais e fontes de conformidade.
- **Registros especializados:** consultas jurídicas, de votação, saúde, finanças, motoristas, certificados e comunicação.

## Como usar um endpoint do catálogo

1. Escolha um país e um tipo de verificação.
2. Abra o guia do endpoint e confira o tipo de documento e os campos obrigatórios.
3. Crie ou reutilize um token em [Smart-Agent, Settings → API Keys](https://ai.verifik.co/settings/api-key).
4. Execute a verificação de forma interativa no [SmartCheck API Playground](https://ai.verifik.co/postman) ou no [SmartCheck AI Chat](https://ai.verifik.co/chat).
5. Use a rota REST documentada no seu backend ou conecte o MCP para explorar com a ajuda de um agente.
6. Antes de ir para produção, confira a estrutura da resposta, os erros, os dados de preço e os limites de cada fonte.

> **TIP: Catálogo sempre atualizado**
A grade de cobertura é gerada na compilação da documentação a partir do menu principal. Novos endpoints por país aparecem aqui automaticamente.
