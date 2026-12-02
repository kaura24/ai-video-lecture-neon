# 예시 지시문 — ffmpeg-skill (클립 조립·자막·노멀라이징)

- 구분: 스킬형 도구 (Agent Skill)
- 공식 URL / Git 레포: https://github.com/kajisho5/ffmpeg-skill

## 복사해서 에이전트에 바로 쓰는 지시문

```text
ffmpeg-skill 지시서를 따라서 아래 순서대로 클립을 조립하고 최종 MP4를 만들어줘.

[입력 클립 순서]
1. S01_intro.mp4 (동영상 신, 13초 — 시작 0.5초 페이드 인)
2. S02_interview.mp4 (동영상 신, 15초)
3. S03_card_voiced.mp4 (메시지 카드 + 내레이션, 10초)
4. S04_closing.mp4 (마지막 카드, 8초 — 끝 0.8초 페이드 아웃)

[요구사항]
1. 모든 클립을 1920x1080, 24fps, H.264(yuv420p), AAC 48kHz 스테레오로 정규화해 이어붙이기
2. subtitles/final.ass 자막 파일을 하드섭으로 합성
3. loudnorm 필터(I=-16, TP=-1.5, LRA=11)로 전체 음량을 평탄하게 노멀라이징
4. 배경음악 bgm.mp3가 있으면 음성 대비 -22dB 수준으로 믹싱
5. 결과 파일: production/assembly/final_v1.mp4
```
