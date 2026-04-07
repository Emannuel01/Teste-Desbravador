describe('Fluxo de Reserva - Teste Híbrido com Intervenção (CAPTCHA)', () => {

  it('Teste automatizado de reserva', () => {
    
    // Acessa a aplicação
    cy.visit('https://reservas.desbravador.com.br/hotel-app/hotel-teste-desbravador-8050')

    // 1. Aguarda a renderização completa do calendário
    cy.get('.month-wrapper', { timeout: 20000 }).should('be.visible')

    // 2. Seleciona as datas de forma dinâmica (evitando hardcode de dias indisponíveis)
    cy.get('.day.toMonth.valid')
      .should('have.length.greaterThan', 5)
      .then(($dias) => {
        // Seleciona Check-in (1º dia válido disponível)
        cy.wrap($dias).eq(0).click({ force: true })
        
        cy.wait(500) // Pausa de estabilização da UI
        
        // Seleciona Check-out (4º dia válido, garantindo 3 diárias)
        cy.wrap($dias).eq(3).click({ force: true })
      })

    // 3. Valida visualmente se a data de checkout foi preenchida no span correto
    cy.get('#calendar-selected-checkout')
      .invoke('text')
      .should('not.be.empty')

    // 4. Preenchimento de Adultos (Interação com input number)
    cy.get('input[name="calendar-adults"]')
      .should('be.visible')
      .clear()
      .type('2')

    // 5. Preenchimento de Crianças (Interação com dropdown e input)
    cy.get('.btn-children-container .dropdown-toggle')
    .click({ force: true })

    cy.get('input#faixa1')
    .should('be.visible')
    .click({ force: true })
    .clear({ force: true })
    .type('{selectall}1', { force: true }) // garante que será 3

    // fecha dropdown
    cy.get('body').click(0, 0)

    cy.log('PAUSANDO EXECUÇÃO PARA RESOLUÇÃO MANUAL DO CAPTCHA')
    cy.pause()

    // 6. Submete a busca por disponibilidade
    cy.contains('button', 'Verificar Disponibilidade')
      .should('be.visible')
      .click({ force: true })

  })

})