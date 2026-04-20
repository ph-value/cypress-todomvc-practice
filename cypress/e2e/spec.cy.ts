describe('My First Test', () => {
  it('Visits the Todo App', () => {
    cy.visit('')
  })
})

describe('My Second Test', () => {
  it('Find the element "input"', () => {
    cy.visit('')
    cy.get('input[class="new-todo"]').type('Buy milk{enter}')
  }) 
})