# 아키텍처

수학 개념 노트의 구조와 동작 방식을 정리한 문서입니다. 코드를 고칠 때 함께 고쳐 주세요.
글 쓰는 법은 [WRITING_GUIDE.md](WRITING_GUIDE.md), 공개·광고 절차는 [LAUNCH_GUIDE.md](LAUNCH_GUIDE.md)에 있습니다.

## 1. 한눈에 보기

- **무엇:** 초·중·고 수학 개념과 공식을 정리한 공개 사이트입니다. 로그인 없이 보고, 광고(Google AdSense)로 운영합니다.
- **취지:** 검색해서 들어온 사람이 **페이지 맨 위 상자만 보고도** 그 개념의 정의·공식·조건을 빠짐없이 얻어 가게 합니다. 그 아래 본문은 설명과 유도 과정입니다.
- **방식:** Markdown 파일(개념 1개 = 파일 1개)을 Astro가 빌드할 때 HTML로 바꾸는 **정적 사이트**입니다. 서버·데이터베이스가 없습니다.
- **규모:** 개념 255개(초등 60, 중등 66, 고등 129), 빌드 결과 295쪽.
- **범위:** 2022 개정 교육과정. 단원 목차는 [TOC.md](../TOC.md).

```mermaid
flowchart LR
  MD["개념 Markdown<br/>src/content/concepts/**.md"] --> B
  CODE["페이지·컴포넌트<br/>src/pages, src/components"] --> B
  B["Astro 빌드<br/>KaTeX로 수식을 HTML로"] --> D["dist/ 정적 파일<br/>HTML·CSS·sitemap"]
  D --> GA["GitHub Actions<br/>main에 올리면 자동 실행"]
  GA --> GP["GitHub Pages<br/>공개 주소"]
  GP --> U["방문자 브라우저"]
  U -.광고 스크립트.-> ADS["Google AdSense"]
  GP -.사이트맵 수집.-> SE["구글·네이버 검색"]
```

## 2. 기술 스택

| 항목 | 사용 | 이유 |
|---|---|---|
| 사이트 생성 | Astro 5 (정적 출력) | Markdown 중심 콘텐츠에 맞고, 결과물이 순수 HTML이라 빠르고 검색에 유리합니다. |
| 수식 | KaTeX 0.16.47, remark-math, rehype-katex | 빌드할 때 수식을 HTML로 바꿔 두므로 방문자 브라우저에서 계산하지 않습니다. |
| 사이트맵 | @astrojs/sitemap | 모든 쪽 주소를 `sitemap-index.xml`로 자동 생성합니다. |
| 호스팅 | GitHub Pages + GitHub Actions | 무료, `main`에 올리면 자동 배포됩니다. |
| 광고 | Google AdSense (디스플레이 광고) | |

> **KaTeX 버전 주의:** 화면용 CSS(`katex` 패키지)와 수식 변환(`rehype-katex` 안의 katex)이 같은 버전이어야 합니다. 어긋나면 ≠ 같은 기호가 깨집니다. 그래서 `katex`를 0.16.47로 맞춰 두었습니다. rehype-katex를 올릴 때 함께 맞추세요.

## 3. 폴더 구조

```
math-site/
├─ src/
│  ├─ content/concepts/        개념 Markdown (elementary/ middle/ high/)
│  ├─ content.config.ts        개념 frontmatter 형식(스키마)
│  ├─ levels.ts                학교급·학년·학기·과목 분류와 주소 규칙
│  ├─ listing.ts               목록 쪽 묶음 계산(학년·학기 → 단원 → 개념)
│  ├─ url.ts                   배포 하위 경로를 붙이는 u() 함수
│  ├─ layouts/Base.astro       모든 쪽 공통 틀(head, 머리글, 바닥글, 광고 스크립트)
│  ├─ components/
│  │  ├─ GradeMenu.astro       머리글의 학년·학기 드롭다운
│  │  ├─ ConceptBlocks.astro   목록 쪽의 학년·학기 / 단원 / 개념 카드
│  │  └─ AdSlot.astro          광고 자리
│  ├─ pages/                   주소별 쪽 (4장 참고)
│  └─ styles/global.css        전체 스타일(밝은·어두운 테마)
├─ public/ads.txt              AdSense 판매자 확인 파일
├─ scripts/check-content.mjs   개념 파일 검사 도구
├─ docs/                       문서 (이 파일, 작성 기준, 공개 절차)
├─ TOC.md                      교육과정 목차와 작성 현황
└─ .github/workflows/deploy.yml  빌드·배포
```

## 4. 쪽과 주소

| 주소 | 파일 | 내용 |
|---|---|---|
| `/` | `pages/index.astro` | 첫 화면: 학교급 카드, 학년·학기 메뉴 사용 안내, 학교급별 대표 개념 |
| `/level/<학교급>/` | `pages/level/[level].astro` | 학교급 전체 목록 (학년·학기 → 단원 → 개념) |
| `/level/<학교급>/<학년·과목>/` | `pages/level/[level]/[sub].astro` | 한 학년(과목)의 목록 |
| `/level/<학교급>/<학년>-<학기>/` | 같은 파일 | 한 학기의 목록 (초등·중등만) |
| `/concepts/<학교급>/<id>` | `pages/concepts/[...id].astro` | 개념 쪽 |
| `/about`, `/privacy` | `pages/about.astro`, `privacy.astro` | 소개, 개인정보처리방침 |
| `/naesin/` 아래 | `pages/naesin/*.astro` | 내신 계산 (아래 참고) |
| `/robots.txt` | `pages/robots.txt.ts` | 사이트맵 위치를 알려 주는 파일 |
| `/sitemap-index.xml` | 자동 생성 | 모든 쪽 주소 |

학년·과목 주소(`levels.ts`의 `GRADE_SLUG`):

| 학교급 | 예 |
|---|---|
| 초등 | `/level/elementary/3/`, `/level/elementary/3-1/` |
| 중등 | `/level/middle/2/`, `/level/middle/2-2/` |
| 고등 | `common-math-1`, `common-math-2`, `algebra`, `calculus-1`, `probability-statistics`, `calculus-2`, `geometry` |

- 학년·과목 쪽 제목에는 검색어를 넣습니다. 예: "미적분Ⅱ 공식 정리 (미적분2)", "중1 1학기 수학 개념·공식 정리". 흔한 다른 표기는 `GRADE_ALIAS`에 있습니다.
- 예전 주소 `/level/<학교급>/?grade=…&term=…`로 들어오면 새 주소로 넘깁니다(`[level].astro`의 짧은 스크립트).
- 모든 내부 링크는 `u()`를 거칩니다. 사이트가 하위 경로(`/math-site/`)에 배포되어도 링크가 맞게 됩니다.

### 내신 계산 (`/naesin/`)

같은 도메인 안에서 **고입 내신 계산**(`/naesin/middle/…`, 중학생)과 **고등 내신 계산**(그 밖의 `/naesin/…`, 5등급제) 두 서비스로 나뉩니다. `Base.astro`가 주소를 보고 머리글 이름·메뉴·제목 뒤 이름·바닥글 문구를 바꿉니다. 고등 계산기·설명 쪽 주소는 예전 그대로입니다.

홈 화면 바로가기도 서비스마다 따로 설치됩니다. `pages/naesin/middle/manifest.webmanifest.ts`(start·scope `/naesin/middle/`)와 `pages/naesin/high/manifest.webmanifest.ts`(start `/naesin/high/`, scope `/naesin/`)가 있고, `Base.astro`가 쪽마다 맞는 manifest·아이콘(`public/icons/naesin-*.png`)·홈 화면 이름을 넣습니다. 바로가기 버튼(`InstallButton`)은 두 첫 화면에 있습니다.

같은 운영자가 함께 운영하는 **별도 서비스**로 보이게 만들었습니다. `Base.astro`에 `site="naesin"`을 넘기면 머리글·바닥글·제목 뒤 이름("| 내신 계산")·강조색(청록)이 바뀝니다. 글꼴·카드·광고 방식은 개념 노트와 같습니다. 모든 쪽 맨 위에는 `Base.astro`의 **서비스 바**(수학 개념 노트 · 중등 고입 내신 · 고등 내신 5등급제)가 있어 세 서비스를 한 번에 오갑니다. 지금 있는 서비스는 주소로 판단해 강조합니다(`/naesin/` 첫 화면은 두 내신을 함께 보여 주므로 강조 없음). 중등·고등 개념 쪽 본문 아래에는 해당 학교급 내신 계산기로 가는 연결 카드가, 내신 쪽에는 같은 학교급 개념 노트로 가는 카드가 있습니다.

- 규칙 숫자(누적비율, 성취도 기준, 9등급 비율 등)는 모두 `src/naesin/rules.ts` 한 곳에 상수로 있습니다. 계산 함수도 이 파일에 있고, 설명 쪽의 예시 숫자도 이 함수로 빌드할 때 계산합니다.
- 쪽 목록은 `src/naesin/pages.ts`, 공통 틀은 `layouts/Naesin.astro`, 계산 결과 화면 도우미는 `src/naesin/ui.ts`입니다.
- 계산은 모두 브라우저에서 합니다. 입력란은 `<form>`을 쓰지 않아 주소나 서버로 값이 나가지 않고, 아무것도 저장하지 않습니다.
- 계산기 쪽 광고는 계산기와 결과 아래에만 둡니다.

| 주소 | 내용 |
|---|---|
| `/naesin/` | 고입 내신 / 고등 내신 중 고르는 안내 화면 (예전 `#calculators`·`#guides` 주소는 `high/`로 넘김) |
| `high/` | 고등 내신 계산(5등급제) 첫 화면 (계산기·설명 목록, 고등 수학 개념 연결) |
| `rank-grade/`, `cutoff/`, `achievement/`, `average/`, `convert/` | 계산기 5개 |
| `five-grade-system/`, `class-size/`, `ties/`, `no-rank-subjects/`, `faq/` | 설명 5개 |
| `middle/` | 중등 고입 내신 첫 화면 (지역 목록, 아직 없는 지역 안내) |
| `middle/gyeonggi/`, `middle/gangwon/`, `middle/gyeongnam/`, `middle/jeju/` | 지역별 고입 내신 계산기 (`pages/naesin/middle/[region].astro` 하나로 만듦) |

#### 중등 고입 내신 (`/naesin/middle/`)

- 시·도마다 계산 방법이 달라, 규칙 숫자와 계산식은 지역별로 `src/naesin/middle-rules.ts`의 `Region` 객체 하나에 모았습니다. 각 객체에 근거 지침 제목·주소, 배점표, 주의 사항, `compute()`가 있습니다.
- **교육청 지침 원문을 직접 열어 확인한 지역만** 넣습니다(현재 2027학년도 경기·강원·경남·제주). 확인하지 못한 지역은 `PENDING_REGIONS`에 적어 두면 첫 화면에 안내됩니다.
- 지역을 추가하려면 `Region` 객체를 하나 만들어 `REGIONS`에 넣으면 됩니다. 쪽과 목록은 자동으로 생깁니다. 해마다 지침이 바뀌면 `ADMISSION_YEAR`와 숫자를 고칩니다.
- 입학전형에 실제로 쓰는 석차백분율은 학교 전체 성적이 있어야 나오므로 계산하지 않고, 쪽에서 그렇게 설명합니다.

## 5. 콘텐츠 모델

개념 하나가 `src/content/concepts/<학교급>/<id>.md` 파일 하나입니다. 파일 경로가 곧 id이고 주소입니다(`middle/linear-function` → `/concepts/middle/linear-function`). 형식은 `content.config.ts`에서 검사하며, 맞지 않으면 빌드가 실패합니다.

| 항목 | 필수 | 뜻 |
|---|---|---|
| `title` | ○ | 쪽 제목 |
| `level` | ○ | `elementary` · `middle` · `high` |
| `grade` | ○ | 초등 `초4`~`초6`, 중등 `중1`~`중3`, 고등은 과목명 |
| `category` | ○ | 단원 이름. 목록에서 이 이름으로 묶입니다. |
| `summary` | ○ | 쪽 설명, 검색 결과 설명, 목록 카드 설명 |
| `formula` | ○ | 대표 공식(LaTeX). `formulas`가 없을 때 상자에 보입니다. |
| `formulas` |  | **이름 붙은 공식 목록** `{name, tex, note?}`. 있으면 상자에 이것을 보여 줍니다. |
| `points` |  | 상자 아래쪽 핵심 정리(정의·공통 조건·성질) 한 줄씩. `$수식$`, `**굵게**` 사용 |
| `order` |  | 정렬 순서. 학년·과목별 기준값 + 목차 순서 (WRITING_GUIDE 참고) |
| `term` |  | 학기(1·2). 초등은 직접 적고, 중등은 단원 이름으로 자동 결정(`levels.ts`의 `MIDDLE_TERM`) |
| `also` |  | 여러 학기에 걸친 개념이 **다른 학기 목록에도** 보이게 할 위치 `{grade, term, category, order}` |
| `prerequisites` |  | 선행 개념 id 목록. 개념 쪽의 "먼저 알면 좋은 개념"과 "다음에 배울 개념"을 만듭니다. |

본문 Markdown은 `## 개념`/`## 공식` → `## 유도 과정`(또는 `## 왜 그럴까?`) → `## 예시` → `## 자주 하는 실수` 순서로 씁니다. 수식은 `$…$`와 `$$…$$`입니다.

## 6. 개념 쪽은 이렇게 만들어집니다

`pages/concepts/[...id].astro`가 개념 하나마다 한 쪽을 만듭니다. 위에서부터:

1. **경로:** 학교급 › 학년·학기(학년 쪽 링크) · 단원
2. **제목과 summary**
3. **핵심 정리 상자** (`.formula-box`): `formulas`가 있으면 공식마다 이름, 공식, 조건(note)을 보여 주고, 없으면 `formula` 하나를 보여 줍니다. 그 아래에 `points` 목록이 붙습니다. 수식은 모두 빌드할 때 KaTeX로 HTML이 됩니다.
4. **먼저 알면 좋은 개념:** 이 쪽의 `prerequisites`
5. **다음에 배울 개념:** 이 쪽을 `prerequisites`에 넣은 다른 개념들(최대 4개). 없으면 목차상 다음 개념
6. 광고(위)
7. **본문** (Markdown)
8. **이전 개념 / 다음 개념:** 같은 학교급 안에서 `order` 순서로 앞뒤 개념
9. 광고(아래)
10. **다음에 배울 개념** 카드 목록(5번과 같은 개념들, 요약 포함)

개념 사이 연결(4·5·8·10)은 방문자가 여러 쪽을 이어 보게 하려는 장치입니다. 모든 개념 쪽에 이전·다음 링크가 있어 막다른 쪽이 없습니다.

## 7. 학년·학기 분류

`levels.ts`에 모여 있습니다.

- `GRADES`: 학교급별 학년·과목과 그 순서(메뉴 순서)
- `HAS_TERMS`: 학기로 나누는 학교급(초등·중등)
- `termOf()`: 개념의 학기. frontmatter `term`이 있으면 그 값, 없으면 중등은 단원 이름으로 정합니다.
- `GRADE_SLUG`, `gradePath()`, `gradeTitle()`: 주소와 제목

목록을 묶는 계산은 `listing.ts` 한 곳에 있습니다.
- `getEntries(level)`: 개념의 기본 위치와 `also` 위치를 모두 펼쳐 `order` 순으로 정렬합니다.
- `toBlocks()`: 펼친 목록을 학년·학기 → 단원 → 개념으로 묶습니다.

학교급 쪽과 학년·학기 쪽이 모두 이 두 함수와 `ConceptBlocks.astro`를 함께 씁니다.

학년·학기 배치 기준은 다음과 같습니다.
- **초등:** 2022 개정 교과서의 학년·학기·단원을 따릅니다. 3~6학년은 검정 교과서라 가장 일반적인 배치를 씁니다. 여러 학기에 걸친 개념은 핵심 공식을 배우는 학기를 기본 위치로 하고, 나머지 학기는 `also`에 둡니다.
- **중등:** 단원 이름으로 학기를 정합니다(`MIDDLE_TERM`).
- **고등:** 과목 자체가 단위입니다. 학기 구분이 없고, 공통수학1·2만 이름에 "고1 1학기/2학기"를 붙입니다.

## 8. 광고와 검색엔진 연결

**광고 자리** (`AdSlot.astro`): 광고 단위 번호(슬롯 ID)가 없으면 아무것도 그리지 않습니다. 그래서 승인 전에는 빈 자리가 보이지 않습니다.

| 위치 | 변수 |
|---|---|
| 개념 쪽 상자 아래 | `PUBLIC_AD_SLOT_TOP` |
| 개념 쪽 본문 끝 | `PUBLIC_AD_SLOT_BOTTOM` |
| 첫 화면 하단, 목록 쪽 하단 | `PUBLIC_AD_SLOT_LIST` |

소개·개인정보처리방침 쪽에는 광고를 넣지 않습니다.

**모든 쪽 `<head>`** (`Base.astro`):
- AdSense 스크립트와 `google-adsense-account` 메타 태그를 넣습니다.
- 구글 서치 콘솔·네이버 서치어드바이저 소유 확인 메타 태그를 넣습니다.
- canonical 주소와 OG 태그를 넣습니다.

**설정값 정하는 법:** 게시자 ID와 검색엔진 확인 코드는 저장소 변수(Actions Variables)를 먼저 쓰고, 없으면 `Base.astro`·`AdSlot.astro`에 적힌 고정값을 씁니다. 광고 단위 번호 3개는 고정값이 없으므로 저장소 변수로 넣어야 광고가 나옵니다.

**`public/ads.txt`**: AdSense 판매자 확인 파일로, 사이트 맨 위 주소에 그대로 게시됩니다.

## 9. 빌드와 배포

`main`에 올리면 `.github/workflows/deploy.yml`이 실행됩니다.

1. Node 22 설치, `npm ci`
2. `actions/configure-pages`가 공개 주소와 하위 경로를 알려 줍니다. 이 값이 빌드의 `SITE_URL`·`BASE_PATH`가 되고, `astro.config.mjs`의 `site`·`base`로 쓰입니다. 도메인을 연결하면 주소·사이트맵·robots.txt가 자동으로 새 도메인에 맞춰집니다.
3. `npm run build`: 저장소 변수(`vars.PUBLIC_*`)를 환경변수로 넘깁니다.
4. `dist/`를 Pages에 올려 배포합니다.

로컬에서 확인하려면:

```bash
npm install
```

```bash
npm run dev
```

## 10. 품질 검사

**`node scripts/check-content.mjs [폴더|파일]`** (기본: 전체 개념)
- 필수 항목 누락, frontmatter YAML 오류(`: ` 들어간 값의 따옴표 등)
- `formula`, `formulas`(이름·공식·조건), `points`, 본문의 모든 수식이 KaTeX로 그려지는지
- 짝이 맞지 않는 `$`
- 휴대폰 폭을 넘을 듯한 긴 수식(경고)
- `prerequisites`의 id가 실제로 있는지

오류가 있으면 종료 코드 1로 끝납니다.

**휴대폰 화면 점검:** 콘텐츠를 크게 바꾼 뒤에는 빌드 결과를 375px 폭 브라우저(Playwright)로 열어, 수식이 화면을 넘치지 않는지와 쪽 전체가 가로로 넘치지 않는지 확인해 왔습니다. 이 점검 스크립트는 아직 저장소에 들어 있지 않습니다(11장).

## 11. 설계 결정

| 결정 | 이유 |
|---|---|
| 정적 사이트, 서버 없음 | 유지비가 도메인값뿐이고, 빠르고, 검색엔진이 읽기 쉽습니다. |
| 개념 1개 = 파일 1개 = 주소 1개 | 검색으로 들어오는 단위가 개념 하나이고, 파일만 추가하면 쪽이 생깁니다. |
| 맨 위 핵심 정리 상자 + 이름 붙은 공식 | 사이트 취지(두괄식). 공식만 나열하면 무엇인지 알 수 없어서 이름을 붙입니다. |
| 수식을 빌드할 때 HTML로 변환 | 방문자 쪽 계산이 없어 빠르고, 수식 오류를 빌드·검사 단계에서 잡습니다. |
| 학년·학기별 고유 주소 | "미적분2 공식 정리" 같은 검색에 걸리게 하고, 메뉴 선택 결과를 공유·색인할 수 있게 합니다. |
| 광고 슬롯 ID가 없으면 자리도 숨김 | 승인 전 빈 광고 상자가 보이지 않게 합니다. |
| 분류 규칙을 `levels.ts` 한 곳에 | 학년·학기·주소 규칙이 메뉴, 목록, 개념 쪽에서 어긋나지 않게 합니다. |

## 12. 알려진 한계와 다음 과제

- **배포 전 자동 검사 없음:** `deploy.yml`은 빌드만 하고 `check-content.mjs`를 돌리지 않습니다. 빌드가 실패하는 오류(스키마·YAML)는 막히지만, 수식 렌더 오류나 잘못된 선행 개념 id는 그대로 배포될 수 있습니다. 빌드 앞에 검사 단계를 넣는 것을 권합니다.
- **검사 도구가 직접 선언하지 않은 패키지 사용:** `check-content.mjs`가 쓰는 `js-yaml`은 `package.json`에 없고, Astro가 함께 설치해 주는 것에 기대고 있습니다. `devDependencies`에 넣는 것이 안전합니다.
- **휴대폰 화면 점검 스크립트가 저장소 밖에 있음:** `scripts/`로 옮기면 누구나 같은 점검을 할 수 있습니다.
- **README의 frontmatter 예시가 오래됨:** `formulas`·`points`·`term`·`also`가 빠져 있습니다. 기준은 WRITING_GUIDE입니다.
- **초등 학년·학기 배치의 근거:** 일부 학기(2-2, 3-2, 4-1, 4-2)는 출처가 약합니다. 교과서 목차로 확인되면 `grade`·`term`·`also`를 고칩니다.
- **GitHub Pages 이용 정책:** 상업적 이용 문구가 모호합니다. 트래픽이 커지면 Cloudflare Pages로 옮길 수 있습니다. 정적 사이트라 `dist/`만 올리면 됩니다.
