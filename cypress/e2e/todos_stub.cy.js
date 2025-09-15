describe('Testando intercept na prática', () => {
  it('deve retornar apenas 2 tarefas mockadas', () => {
    cy.intercept('GET', 'https://jsonplaceholder.typicode.com/todos', {
      body: [
        { id: 1, title: "Estudar Cypress", completed: false },
        { id: 2, title: "Finalizar projeto QA", completed: true }
      ]
    }).as('getTodos')

    cy.visit('cypress/fixtures/index.html')
    cy.wait('@getTodos').its('response.body').should('have.length', 2)
  })
})
