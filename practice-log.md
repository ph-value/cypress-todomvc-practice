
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


