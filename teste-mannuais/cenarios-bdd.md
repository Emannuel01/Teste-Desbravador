# Casos de Teste - Sistema de Reservas Desbravador

## 📌 Objetivo
Validar o fluxo de reserva de hospedagem, garantindo o correto funcionamento em cenários críticos do sistema.

---

## 🧠 Estratégia de Teste

Os testes foram definidos com foco nos principais fluxos do negócio:

- Realização de reserva (fluxo principal)
- Validação de datas
- Disponibilidade de quartos
- Processo de pagamento

Também foram considerados:
- Elementos dinâmicos (calendário)
- Possíveis integrações externas (gateway de pagamento)

---

## 📌 Cenários em BDD (Gherkin)

### ✅ CT01 - Reserva com sucesso (CRÍTICO)

```gherkin
Cenário: Realizar reserva com sucesso
Dado que o usuário acessa o sistema de reservas
Quando seleciona um período válido de no mínimo 3 dias
E escolhe o quarto STANDARD ST1
E informa 2 adultos e 1 criança
E preenche os dados corretamente
E realiza o pagamento com cartão válido
Então a reserva deve ser concluída com sucesso
```
Importância:
Fluxo principal do sistema. Caso falhe, o sistema perde sua funcionalidade básica e impacto direto no negócio.

### ❌ CT02 - Período inválido

```gherkin
Cenário: Selecionar período inválido
Dado que o usuário acessa o sistema
Quando seleciona uma data de saída anterior à data de entrada
Então o sistema deve bloquear a ação
E exibir uma mensagem de erro
```
Importância:
Evita inconsistência de dados e reservas inválidas no sistema.

### ⚠️ CT03 - Campos obrigatórios

```gherkin
Cenário: Campos obrigatórios não preenchidos
Dado que o usuário está preenchendo os dados da reserva
Quando deixa campos obrigatórios em branco
Então o sistema deve impedir o avanço
E exibir mensagens de validação
```
Importância:
Garante integridade dos dados e evita reservas incompletas.

### 🔒 CT04 - Pagamento inválido

```gherkin
Cenário: Pagamento com cartão inválido
Dado que o usuário está na etapa de pagamento
Quando informa um número de cartão inválido
Então o sistema deve recusar a transação
E exibir mensagem de erro
```
Importância:
Garante integridade dos dados e evita reservas incompletas.

### 🔒 CT04 - Pagamento inválido

```gherkin
Cenário: Pagamento com cartão inválido
Dado que o usuário está na etapa de pagamento
Quando informa um número de cartão inválido
Então o sistema deve recusar a transação
E exibir mensagem de erro
```
 Importância:
Evita transações incorretas e possíveis falhas financeiras.

### 💳 CT05 - Cartão expirado

```gherkin
Cenário: Pagamento com cartão expirado
Dado que o usuário está na etapa de pagamento
Quando informa um cartão com data de validade vencida
Então o sistema deve recusar o pagamento
E exibir mensagem informando cartão expirado
```
 Importância:
Validação essencial para evitar pagamentos inválidos e falhas no processamento.

### 🔄 CT06 - Atualizar página durante reserva

```gherkin
Cenário: Atualizar página durante o processo de reserva
Dado que o usuário iniciou uma reserva
Quando ele atualiza a página
Então o sistema deve manter os dados da sessão
Ou tratar corretamente a perda de sessão
```
Importância:
Garante estabilidade e evita perda de dados durante a navegação.

### 📱 CT07 - Responsividade

```gherkin
Cenário: Acessar sistema em diferentes tamanhos de tela
Dado que o usuário acessa o sistema em um dispositivo com tela reduzida
Quando navega pelo sistema
Então o layout deve se adaptar corretamente
```
Importância:
Garante boa experiência para usuários mobile e diferentes dispositivos.

### 👶 CT08 - Validação de idade da criança

```gherkin
Cenário: Inserir idade inválida para criança
Dado que o usuário informa uma criança na reserva
Quando insere idade acima do permitido
Então o sistema deve validar ou ajustar a cobrança
```
Importância:
Garante aplicação correta das regras de negócio e cobrança.