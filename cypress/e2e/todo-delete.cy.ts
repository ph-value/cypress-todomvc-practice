describe('Todo 삭제 처리', () => {
    beforeEach(() => {
        cy.visit('');
        const newTodos = ['Buy milk', 'Read book', 'Write code']
        newTodos.forEach((todo) => {
            cy.get('.new-todo').type(`${todo}{enter}`);
        })
    });
    
    it('삭제 버튼을 클릭하면 해당 Todo가 삭제된다.', () => {

        cy.get('.todo-list li').should('have.length', 3);

        // 삭제 버튼 클릭
        cy.get('.todo-list li').first().trigger('mouseover')
        cy.get('.todo-list li').first().find('.destroy').click({ force: true });

        cy.get('.todo-list li').should('have.length', 2);
    })

    
})