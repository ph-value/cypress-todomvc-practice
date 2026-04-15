# Cypress TodoMVC Practice

Cypress와 TypeScript를 사용해 TodoMVC(JavaScript ES6) 애플리케이션을 대상으로 E2E 테스트를 연습하는 프로젝트입니다.

## 목적

- Cypress 기본 사용법 익히기
- TypeScript 기반 테스트 코드 작성 경험 쌓기
- 사용자 관점의 핵심 시나리오를 E2E 테스트로 검증하기
- 테스트 코드 구조화와 유지보수 방식 연습하기

## 테스트 대상

- TodoMVC - JavaScript ES6 버전 ([링크](https://todomvc.com/examples/javascript-es6/dist/))

## 테스트 범위

### 핵심 시나리오
- 할 일 추가
- 할 일 완료 처리
- 할 일 삭제
- 할 일 필터링 (All / Active / Completed)

### 예외 시나리오
- 빈 값 입력 방지
- 공백 입력 처리
- 새로고침 이후 상태 유지

## 기술 스택

- Cypress
- TypeScript

## 프로젝트 구조

```bash
.
├─ cypress/
│  ├─ e2e/
│  │  ├─ todo-add.cy.ts
│  │  ├─ todo-complete.cy.ts
│  │  ├─ todo-delete.cy.ts
│  │  └─ todo-filter.cy.ts
│  ├─ fixtures/
│  └─ support/
│     ├─ commands.ts
│     └─ e2e.ts
├─ cypress.config.ts
├─ package.json
└─ tsconfig.json