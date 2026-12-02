# 예시 지시문 — Pillow (이미지 처리·스틸·썸네일 가공)

- 구분: 오픈소스 도구 (Python 이미지 라이브러리, 무료)
- 공식 사이트: https://python-pillow.org
- Git 레포: https://github.com/python-pillow/Pillow

## 복사해서 에이전트에 바로 쓰는 지시문

```text
Python Pillow를 사용해서 output/stills/ 폴더의 모든 장면 이미지를 강의·스토리보드용 규격으로 일괄 정리해줘.

[처리 규칙]
1. 모든 원본 이미지를 16:9 (1280x720) 비율로 중앙 크롭 및 리사이즈 (LANCZOS 보간)
2. 썸네일 타임라인용 소형 버전(480x270, WebP 품질 85)을 thumbnails/ 폴더에 별도 저장
3. 파일명 앞에 Scene ID(S01_, S02_...)가 유지되도록 검증 로그를 출력해줘.
```
