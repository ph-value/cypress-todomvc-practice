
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