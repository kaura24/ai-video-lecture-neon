# 예시 지시문 — ElevenLabs Python SDK (메시지 카드 나레이션 API)

- 구분: 오픈소스 SDK + 상용 음성 API (메시지 카드 나레이션 권장)
- 공식 사이트: https://elevenlabs.io
- Git 레포: https://github.com/elevenlabs/elevenlabs-python

## 복사해서 에이전트에 바로 쓰는 지시문

```text
elevenlabs-python SDK를 사용해 메시지 카드 S03의 한국어 나레이션 음성(WAV/MP3)을 생성하는 스크립트를 작성해줘.

[대사]
"고객사의 니즈에 맞춰 기업 개별카드 100장을 15분 만에 접수할 수 있는 환경을 만들었습니다."

[조건]
- 목표 길이: 8~9초 (10초 카드 안에 여유 있게 들어가도록 속도 조절)
- 톤: 차분하고 신뢰감 있는 기업 홍보 아나운서 톤
- 출력 파일: audio/S03_narration.mp3
- 생성 직후 ffprobe로 실제 음성 길이를 측정해 10초를 넘으면 알려줘.
```
