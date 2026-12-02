# 예시 지시문 — FFmpeg (클립 조립·자막 합성·MP4 내보내기)

- 구분: 오픈소스 도구 (무료 로컬 CLI)
- 공식 사이트: https://ffmpeg.org
- Git 레포: https://github.com/FFmpeg/FFmpeg

## 복사해서 쓰거나 에이전트에 지시하는 예시

```text
FFmpeg 명령어로 아래 작업을 수행하는 셸 스크립트(assemble.sh)를 작성하고 실행해줘.

1. list.txt에 적힌 6개 MP4 클립을 해상도 1920x1080, 24fps로 맞춰 이어붙이기
2. 첫 클립 시작 0.5초 fade-in, 마지막 클립 끝 0.8초 fade-out 적용
3. subtitles.ass 자막을 NanumSquare 폰트로 번인(burn-in)
4. loudnorm으로 오디오 음량 평탄화 후 final_V71.mp4로 출력
```
