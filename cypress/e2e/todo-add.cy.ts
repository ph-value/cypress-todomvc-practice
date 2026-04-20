describe('Todo 추가', () => {
  beforeEach(() => {
    cy.visit('')
  })

  it('새 할 일을 입력하고 Enter를 누르면 목록에 추가된다', () => {
    const newTodo = 'Buy milk'

    cy.get('.new-todo').type(`${newTodo}{enter}`)
    cy.get('.todo-list li').should('have.length', 1)
    cy.get('.todo-list li').first().should('contain.text', newTodo)
  })

  it('여러 개를 연속 입력하면 입력한 순서대로 추가된다', () => {
    const newTodos = ['Buy milk', 'Read book', 'Write code']

    // 연속 입력
    newTodos.forEach( (todo) => {
      cy.get('.new-todo').type(`${todo}{enter}`)
    })

    // 개수 검증
    cy.get('.todo-list li').should('have.length', newTodos.length)

    // 순서 검증 (최근 입력이 상단이므로 역순 비교)
    const displayedTodos = [...newTodos].reverse()
    cy.get('.todo-list li').each(($li, index) => {
      cy.wrap($li)
      .invoke('text')
      .then((rawText) => {
        const normalized = rawText.trim()
        expect(normalized).to.eq(displayedTodos[index])
      })
    })
  })

  it('빈 문자열(또는 공백만) 입력 후 Enter를 눌러도 추가되지 않는다.', () => {
    // 기준 상태(목록 개수 + main 표시 상태) 저장
    cy.get('body').then(($body) => {
      const initialCount = $body.find('.todo-list li').length
      const isMainHidden = $body.find('main.main').css('display') === 'none'

      cy.wrap(initialCount).as('initialCount')
      cy.wrap(isMainHidden).as('isMainHidden')
    })

    // 공백(스페이스 4개) 입력
    cy.get('.new-todo').type(`    {enter}`)

    // 기준 상태에 따른 검증
    cy.get('@initialCount').then((initialCount) => {
      cy.get('body').find('.todo-list li').should('have.length', Number(initialCount))
    })

    cy.get('@isMainHidden').then((isMainHidden) => {
      if (isMainHidden) {
        cy.get('main.main').should('have.css', 'display', 'none')
      } else {
        cy.get('main.main').should('not.have.css', 'display', 'none')
      }
    })
  })

})
