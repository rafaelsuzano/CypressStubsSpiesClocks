// cypress/e2e/clocks.cy.js
describe('Manipulando tempo com clocks', () => {
  it('deve simular timeout de 3 segundos', () => {
    cy.clock()

    setTimeout(() => {
      console.log('Timeout finalizado!')
    }, 3000)

    cy.tick(3000) // avança 3s sem esperar
  })
})
