
## 1. 프로젝트 생성 및 실행 확인

```bash
# 1. npm 초기화
npm init -y

# 2. Cypress 설치
npm install cypress --save-dev

# 3. Cypress 최초 실행 (기본 구조 생성)
npx cypress open

# 4. TypeScript 설치
npm install typescript --save-dev

# 5. tsconfig.json 생성
npx tsc --init

# 6. tsconfig.json  내용 수정

{
  "compilerOptions": {
    "target": "ES6",
    "lib": ["es6", "dom"],
    "types": ["cypress", "node"]
  },
  "include": [
    "cypress/**/*.ts"
  ]
}

```

- `--save-dev` 로 진행한 이유: 앱이 실제 사용자에게 서비스될 때 필요한 코드가 아니라, 개발/테스트할 때만 필요한 도구이기 때문

7. cypress.config.ts 내용 수정
```ts
import { defineConfig } from 'cypress';

export default defineConfig({
  e2e: {
    baseUrl: 'https://todomvc.com/examples/javascript-es6/dist/',
    supportFile: 'cypress/support/e2e.ts',
  },
});
```

8. 테스트 파일 생성
   - `cypress/e2e/todo-add.cy.ts`

9. 스크립트 추가, 실행
    - `package.json`에 추가
    ```json
    "scripts": {
        "cy:open": "cypress open",
        "cy:run": "cypress run"
    }
    ```
    - GUI 실행: `npm run cy:open`
    - 헤드리스: `npm run cy:run`
    
    
---

## 예제 코드 실행 -> 오류 발생 

### 공식 문서의 예제를 실행하니 오류가 발생하여 해결하는 과정

```
[tsl] ERROR
      TS5107: Option 'moduleResolution=classic' is deprecated and will stop functioning in TypeScript 7.0. Specify compilerOption '"ignoreDeprecations": "6.0"' to silence this error.
```
- 현재 사용 중인 TypeScript 버전을 확인해야겠다.
- `npx tsc -v` : Version 6.0.2

- 'moduleResolution=classic' 은 무엇인가?
  - Cypress 내부 webpack/ts-loader 설정 중 하나.
  - TypeScript가 import한 모듈을 찾는 방식에 대한 옵션.
  - `classic`은 예전 방식, `node`는 Node.js(node_modules) 방식

- 원인?
  - typescript@6.0.2에서 deprecated 옵션을 에러로 처리해서.

- 해결방법?
  - `tsconfig.json` 의 `compilerOptions`에 "ignoreDeprecations": "6.0" 를 추가.
  - cypress를 재시작하여 예제 테스트 코드의 결과를 확인 하였다. 
  ```ts
  describe('template spec', () => {
    it('passes', () => {
      cy.visit('https://example.cypress.io')
    })
  })
  ```

---

## 간단한 시나리오 작성
[Cypress TodoMVP Test Scenarios](./cypress-test-scenarios.md)

---

## 예제 Cypress 프로젝트 찾아보고 둘러보기

[cypress-example-recipes](https://github.com/cypress-io/cypress-example-recipes/)

---

## TIL : Today I Learned
### [todo-add.cy.ts](./cypress/e2e/todo-add.cy.ts)를 작성하며

```ts
cy.get('.todo-list li').each(($li, index) => {
      cy.wrap($li)
      .invoke('text')
      .then((rawText) => {
        const normalized = rawText.trim()
        expect(normalized).to.eq(displayedTodos[index])
      })
    })
```
- `cy.wrap($li)` : 요소나 일반 값을 Cypress 체인으로 감싸서 Cypress 명령을 이어서 사용할 수 있게 함
- Cypress 체인이란? : Cypress가 이 명령들을 큐에 넣고 순서대로 실행/재시도까지 관리해줘서 테스트가 안정적임
- `invoke('text')` : 해당 요소의 `text()`메서드를 호출해서 문자열을 가져오는 명령.
- `expect(actualCount).to.eq(expectedCount)` : 실제값과 기대값이 완전히 같은지 검사하는 assertion.
- `const isMainHidden = $body.find('main.main').css('display') === 'none'` : CSS 속성을 가져올 때 사용
- alias
  - `.as('이름')`으로 저장하고 `cy.get('@이름')`으로 꺼내 씀.
  ```ts
  // 1) 요소 alias
  cy.get('.new-todo').as('input')
  cy.get('@input').type('Buy milk{enter}')
  ```

  ```ts
  // 2) 값 alias
  cy.wrap(3).as('count')
  cy.get('@count').then((count) => {
    expect(count).to.eq(3)
  })
  ```

  ```ts
  // 3) 네트워크 alias
  cy.intercept('GET', '/api/todos').as('getTodos')
  cy.wait('@getTodos').its('response.statusCode').should('eq', 200)
  ```

---
### [todo-delete.cy.ts](./cypress/e2e/todo-delete.cy.ts)를 작성하며
- assert에 해당하는 `should`를 Arrange 단계에서 아래와 같이 작성하는게 맞나 싶어서 AI에게 물어보았다.
```ts
it('삭제 버튼을 클릭하면 해당 Todo가 삭제된다.', () => {

        cy.get('.todo-list li').should('have.length', 3);

        // 삭제 버튼 클릭
        cy.get('.todo-list li').first().trigger('mouseover')
        cy.get('.todo-list li').first().find('.destroy').click({ force: true });

        cy.get('.todo-list li').should('have.length', 2);
    })
```
</br>

  > 이 케이스에서는 Arrange를 “검증”보다 “준비” 중심으로 쓰면 깔끔해요.

- 그리고 AAA, GWT으로 작성한다면 어떻게 작성하는지 물어보고 각각의 코드를 비교해보았다.

- AAA
```ts
it('삭제 버튼을 클릭하면 해당 Todo가 삭제된다.', () => {
  // Arrange
  const targetTodo = 'Buy milk';
  cy.contains('.todo-list li', targetTodo).as('target');

  // Act
  cy.get('@target').trigger('mouseover');
  cy.get('@target').find('.destroy').click({ force: true });

  // Assert
  cy.contains('.todo-list li', targetTodo).should('not.exist');
  cy.get('.todo-list li').should('have.length', 2);
});

```

- GWT
```ts
it('삭제 버튼을 클릭하면 해당 Todo가 삭제된다.', () => {
  // Given: 기본 Todo 3개가 등록되어 있고, 삭제할 항목이 보인다.
  cy.contains('.todo-list li', 'Buy milk').as('targetTodo');

  // When: 해당 Todo의 삭제 버튼을 클릭한다.
  cy.get('@targetTodo').trigger('mouseover');
  cy.get('@targetTodo').find('.destroy').click({ force: true });

  // Then: 해당 Todo는 목록에서 사라지고, 전체 개수는 2개가 된다.
  cy.contains('.todo-list li', 'Buy milk').should('not.exist');
  cy.get('.todo-list li').should('have.length', 2);
});
```

- 두 방식 모두 전체 개수로 assertion 하길래 삭제 전 3개를 확인 하지 않는 이유를 물었더니 아래와 같이 응답함.
  > “전제 상태를 만든다”가 핵심이라서, *이미 beforeEach에서 3개를 확실히 만들고 있다면* 생략 가능합니다.</br>
  다만 테스트를 더 _방어적으로_ 쓰고 싶으면 Given에 전제 검증을 넣어도 됩니다.

- :question: [WIP] 실무에서도 이렇게 쓰는지 깃헙 레포를 찾아봐야겠다.