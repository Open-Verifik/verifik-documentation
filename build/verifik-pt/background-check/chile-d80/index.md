# Chile - Veículo no registro de transporte (D80)

> Confirme um táxi ou veículo D80 chileno pela placa no registro do Ministério dos Transportes (MTT). Retorna serviceType, vehicleStatus e o vencimento do serviço pelo endpoint de veículos de transporte.
> Canonical docs: https://docs.verifik.co/verifik-pt/background-check/chile-d80/

No Chile, as plataformas de transporte por aplicativo perguntam aos motoristas se usam um carro particular, um táxi ou um veículo **D80**. Táxis e veículos D80 devem estar registrados no Ministério dos Transportes e Telecomunicações (MTT).

A Verifik confere esse registro pela placa com o endpoint [Veículo de transporte do Chile](/verifik-pt/vehicle-validation/chile/transport-vehicle). Você não precisa de um produto separado.

## Requisição

```bash
curl -G "https://api.verifik.co/v2/cl/transport-vehicle" \
  -H "Authorization: Bearer $VERIFIK_TOKEN" \
  --data-urlencode "plate=BBCC12"
```

Envie a placa sem espaços, pontos ou hífens.

## O que verificar na resposta

| Campo               | Use para                                                                                  |
| ------------------- | ------------------------------------------------------------------------------------------ |
| `serviceType`       | Confirmar a categoria em que o veículo está registrado, como `TRANSPORTE URBANO DE PASAJEROS`. Compare com as categorias aceitas pelo seu programa. |
| `vehicleStatus`     | Aceitar somente veículos com status `VIGENTE`.                                            |
| `serviceExpiryDate` | Rejeitar ou sinalizar registros que vencem antes da sua próxima revisão.                          |
| `serviceResponsibleName` | Comparar com o motorista ou o proprietário da frota cadastrado.                                   |
| `brand`, `model`, `plate` | Conferir com o veículo declarado pelo motorista.                                               |

Uma placa que não consta no registro do MTT retorna `404`. Isso significa que o veículo não está registrado para transporte de passageiros, o que é o resultado esperado para um carro particular.

Consulte a [referência completa](/verifik-pt/vehicle-validation/chile/transport-vehicle) para ver todos os campos e erros.

## Relacionados

- [Chile - Certificado de Antecedentes](/verifik-pt/background-check/chile-antecedentes)
- [API de uso](/verifik-pt/resources/usage) para informar quantas verificações cada país executou
