// cypress/e2e/todos_real.cy.js
describe('Testando ToDos com API real', () => {
  it('deve retornar 200 tarefas reais', () => {
    cy.request('https://jsonplaceholder.typicode.com/todos')
      .its('body')
      .should('have.length', 200) // API real retorna 200 registros
  })
})
