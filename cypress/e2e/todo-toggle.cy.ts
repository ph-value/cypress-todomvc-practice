describe('Todo 완료 처리', () => {
    beforeEach(() => {
        cy.visit('');
        const newTodos = ['Buy milk', 'Read book', 'Write code']
        newTodos.forEach((todo) => {
            cy.get('.new-todo').type(`${todo}{enter}`);
        })
    });

    it('체크박스를 클릭하면 해당 Todo가 완료 상태가 된다.', () => {

        // 체크 박스 클릭
        // <input class="toggle" type="checkbox">
        cy.get('.todo-list li').first().find('.toggle').click();


        // 완료 상태 확인
        cy.get('.todo-list li').first().should('have.class', 'completed')

    });

    it('완료 상태에서 다시 클릭하면 미완료 상태로 돌아온다.', () => {
        
        // 체크 박스 클릭
        cy.get('.todo-list li').first().find('.toggle').click();
        
        // 체크 확인
        cy.get('.todo-list li').first().should('have.class', 'completed')

        // 체크 재클릭
        cy.get('.todo-list li').first().find('.toggle').click();

        // 체크 해제 확인
        cy.get('.todo-list li').first().should('not.have.class', 'completed')

    });
})