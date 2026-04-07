# 🧪 Teste Prático QA - Desbravador

## 📌 Objetivo
Validar o fluxo de reserva do sistema de hospedagem, garantindo funcionamento correto em cenários críticos.

🔗 URL testada:
https://reservas.desbravador.com.br/hotel-app/hotel-teste-desbravador-8050

---

## 🧠 Estratégia de Teste

Os testes foram elaborados com foco nos principais pontos do negócio:

- Fluxo de reserva (principal)
- Validação de datas
- Disponibilidade de quartos
- Processo de pagamento

Também foram considerados:
- Elementos dinâmicos (calendário)
- Possíveis integrações externas (gateway de pagamento)

---

## 📌 Cenários (BDD)

### ✅ Reserva com sucesso

```gherkin
Cenário: Realizar reserva com sucesso
Dado que o usuário acessa o sistema
Quando seleciona um período válido
E escolhe o quarto STANDARD ST1
E informa 2 adultos e 1 criança
E realiza o pagamento
Então a reserva deve ser concluída# 🧪 Teste Prático QA - Desbravador

## 📌 Objetivo
Validar o fluxo de reserva do sistema de hospedagem, garantindo funcionamento correto em cenários críticos.

🔗 URL testada:
https://reservas.desbravador.com.br/hotel-app/hotel-teste-desbravador-8050

---

## 🧠 Estratégia de Teste

Os testes foram elaborados com foco nos principais pontos do negócio:

- Fluxo de reserva (principal)
- Validação de datas
- Disponibilidade de quartos
- Processo de pagamento

Também foram considerados:
- Elementos dinâmicos (calendário)
- Possíveis integrações externas (gateway de pagamento)

---

## 📌 Cenários (BDD)

### ✅ Reserva com sucesso

```gherkin
Cenário: Realizar reserva com sucesso
Dado que o usuário acessa o sistema
Quando seleciona um período válido
E escolhe o quarto STANDARD ST1
E informa 2 adultos e 1 criança
E realiza o pagamento
Então a reserva deve ser concluída