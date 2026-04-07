# Execução dos Testes

## Ambiente

* URL: https://reservas.desbravador.com.br/hotel-app/hotel-teste-desbravador-8050
* Navegador: Chrome
* Data: 02/04/2026
---


##🧪 Execução dos Testes
| ID   | Cenário                | Passos Executados                                 | Resultado Esperado         | Resultado Obtido               | Status        | Observações |
|------|------------------------|---------------------------------------------------|----------------------------|--------------------------------|---------------|-------------|
| CT01 | Reserva com sucesso    | Fluxo completo de reserva                         | Reserva concluída          | Funcionou corretamente         | ✅ Passou     | Essencial para o funcionamento basico da aplicação |
| CT02 | Período inválido       | Data saída menor que entrada                      | Sistema deve bloquear      | Sistema bloqueou               | ✅ Passou     | Seria interessante adicionar um aviso ao usuário caso ele tente |
| CT03 | Campos obrigatorios    | Não preenchidos campos obrigatórios               | Mensagem de indisponível   | Funcionou corretamente         | ✅ Passou     | Sistema avisou sobre campos obrigatórios, mas precisa ser visto pois outros campos seriam interessantes serem obrigatórios, como numero de telefone  |
| CT04 | Pagamento inválido     | Inserção de cartão inválido, diferente do passado para teste| Sistema bloquear  |Sistema aceitou                | ⚠️ Parcial    | Possível limitação por integração externa (gateway), precisa ser tratado para caso não tenha integração ativa, aceita somente os dados mockados na aplicação |
| CT05 | Pagamento inválido     | Inserção de cartão inválido, diferente do passado para teste| Sistema bloquear  |Sistema aceitou                | ⚠️ Parcial    | Possível limitação por integração externa (gateway), precisa ser tratado para caso não tenha integração ativa, aceita somente os dados mockados na aplicação |
| CT06 | Atualizar página durante reserva | Iniciar reserva → dar F5                | Sistema deve manter ou tratar estado|Sistema manteve os dados na sessão                    | ✅ Passou     | Teste de estabilidade, sistema manteve os dados salvos na sessão da reserva |
| CT07 | Responsividade        | Acessar em tela menor                             | Layout deve se adaptar       | Layout se adaptou                  | ✅ Passou       | Importante para usuário em outros aparelhos e tamanho de telas diferentes |
| CT08 | Validação idade criança | Inserir criança com idade acima do permitido | Sistema deve validar idade ou cobrar como adulto | Sistema validou idade | ✅ Passou | Regra de negócio aplicada corretamente |
-