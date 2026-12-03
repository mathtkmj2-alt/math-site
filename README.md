# 수학 개념 노트

초·중·고 수학 개념과 공식, 유도 과정을 정리한 정적 웹사이트입니다. (Astro + KaTeX, GitHub Pages 배포)

## 새 개념 추가하기

`src/content/concepts/<elementary|middle|high>/` 폴더에 `.md` 파일을 하나 만들면 됩니다.
파일 이름이 주소가 됩니다. 예) `middle/linear-function.md` → `/concepts/middle/linear-function`

```markdown
---
title: 일차함수의 기울기
level: middle            # elementary | middle | high
grade: 중2               # 화면에 보일 학년/과목
category: 함수           # 학년 목록에서 묶이는 단원
summary: 검색 결과와 목록에 보일 한두 문장 설명
formula: 'a = \frac{y_2 - y_1}{x_2 - x_1}'   # 대표 공식 (LaTeX)
order: 50                # 목록 정렬 순서
prerequisites: [middle/linear-equation]      # 선행 개념 (선택)
---

## 유도 과정

본문 수식은 `$...$`(문장 안), `$$...$$`(한 줄 전체)로 씁니다.
```

## 로컬에서 보기

```bash
npm install
npm run dev
```

## 배포 (GitHub Pages)

1. 이 폴더를 GitHub 저장소에 올립니다 (`main` 브랜치).
2. 저장소 Settings → Pages → Source를 **GitHub Actions**로 설정합니다.
3. 이후 `main`에 올릴 때마다 `.github/workflows/deploy.yml`이 자동으로 빌드·배포합니다.

## 광고 (Google AdSense)

1. 본인 도메인을 연결합니다 (Settings → Pages → Custom domain). `github.io` 주소로는 AdSense 신청이 안 됩니다.
2. AdSense 승인 후 저장소 Settings → Secrets and variables → Actions → **Variables**에 등록합니다:
   `PUBLIC_ADSENSE_CLIENT`(ca-pub-…), `PUBLIC_AD_SLOT_TOP`, `PUBLIC_AD_SLOT_BOTTOM`, `PUBLIC_AD_SLOT_LIST`
3. `public/ads.txt`의 주석을 풀고 게시자 ID를 넣습니다.
4. `src/pages/about.astro`, `src/pages/privacy.astro`의 연락처 이메일을 바꿉니다.
