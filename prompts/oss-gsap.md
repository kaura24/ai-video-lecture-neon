# 예시 지시문 — GSAP (타임라인 모션그래픽 엔진)

- 구분: 오픈소스/무료 모션 라이브러리
- 공식 사이트: https://gsap.com
- Git 레포: https://github.com/greensock/GSAP

## 복사해서 에이전트에 바로 쓰는 지시문

```text
GSAP 타임라인(gsap.timeline)을 사용해서 10초짜리 메시지 카드 모션을 정밀 제어하도록 코드를 짜줘.

[타임라인 큐시트]
- 0.0s: 상단 브랜드 표기 fade-in (0.4s, power2.out)
- 0.6s: 메인 헤드라인 줄 단위 stagger 등장 (y: 28 → 0, stagger: 0.14s)
- 2.2s: 막대 그래프 2개(70%, 80%) 바닥에서 위로 성장 + 숫자 카운트업 (1.0s, power3.out)
- 3.5s ~ 9.0s: 정지 유지 (시청자가 숫자를 읽는 시간)
- 9.2s: 전체 부드러운 fade-out (0.8s)
- prefers-reduced-motion 환경에서는 이동 없이 즉시 표시되도록 처리해줘.
```
