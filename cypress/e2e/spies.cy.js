// cypress/e2e/spies.cy.js
describe('Exemplo de Spies', () => {
  it('deve monitorar função console.log', () => {
    cy.spy(console, 'log').as('logSpy')

    console.log('Executando teste Cypress!')

    cy.get('@logSpy').should('have.been.calledOnce')
    cy.get('@logSpy').should('have.been.calledWith', 'Executando teste Cypress!')
  })
})
