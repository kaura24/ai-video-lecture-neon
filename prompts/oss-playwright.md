# 예시 지시문 — Playwright (브라우저 렌더·프레임 캡처·시각 검수)

- 구분: 오픈소스 도구 (헤드리스 브라우저 자동화, 무료)
- 공식 사이트: https://playwright.dev
- Git 레포: https://github.com/microsoft/playwright

## 복사해서 에이전트에 바로 쓰는 지시문

```text
Playwright 스크립트를 작성해서 HTML로 만든 메시지 카드(card_S10.html)를 1920x1080 해상도로 렌더링하고 시각 검수해줘.

[작업 내용]
1. 0초, 2초, 5초(중간), 9초 시점의 PNG 스틸 프레임을 캡처해 stills/에 저장
2. 텍스트가 화면 밖으로 잘리거나 겹치는 요소(overflow)가 없는지 자동 검증
3. 폰트(NanumSquare)가 정상 로드됐는지 document.fonts 상태로 확인해 보고해줘.
```
