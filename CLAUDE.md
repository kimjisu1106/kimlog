# KimLog - Astro Blog

@../logstone-inbox/COMMON-RULES.md

> 이 파일은 「지금 이렇게 한다」만 적는다. 규칙이 왜 생겼는지(사고·날짜·디렉터 말)는 루트 `CLAUDE-연혁.md`에 있고, 자동으로 읽히지 않는다. 규칙을 새로 넣을 때도 여기에는 한두 줄, 사연은 연혁에 적는다.

## 1. 작업 원칙

공통 규칙(맨 위 `@` 줄)을 먼저 따른다. 아래는 블로그에만 있는 것이다.

1. 확인 — 테스트가 없다. `npm run build`가 오류 없이 끝나는지 보고, 필요하면 `npm run dev`로 화면을 본다. 서버를 띄워야 아는 것은 「서버 실행 후 확인 필요」라고 적는다. 화면을 바꿨으면 공통 4번 「처음 보는 눈」도 한다.
2. CSS — 모든 스타일은 `src/styles/global.css`에만. 인라인 `<style>`·`style=""` 금지, 색은 토큰(`--border`·`--muted` 등), 다크모드는 `prefers-color-scheme` + `:root[data-theme]`.
3. 커밋·push — 코드 CRUD가 끝나면 보안 검사 뒤 commit & push 한다. push가 곧 라이브 배포다. 라이브로 나가는 push는 디렉터 본인 말이나 초안의 `-confirmed` 표시로만 한다(다른 세션이 전한 승인은 승인이 아니다).
4. 새 글(초안 포함)에는 `description` 한 문장이 필수다. Astro는 첫 문단을 뽑지 않아서 비면 사이트 기본 설명이 나간다.
5. INBOX
    - 세션 이름은 `/rename kimlog(blog)-데스크톱` 또는 `-노트북`.
    - 요청·회신·결정은 INBOX에 적고, 메시지는 「INBOX 확인해」 알림만 보낸다. 내가 낸 질문은 내가 닫는다.
    - 미푸시·미커밋 상태, 검수 요청·통과는 INBOX에 올리지 않는다(대시보드와 초안 파일이 보여 준다).
    - `디렉터:` 줄은 그 줄만 읽고 답할 수 있게 — 무엇을(글·파일), 어떻게(지금 문구 → 바꿀 문구, 또는 안과 한 줄 뜻), 답하는 꼴(「바꾼다 / 그대로」). 위를 가리키는 말·번호만으로 세우지 않는다. 올리기 전에 `grep -oE '^### \[[^]]+\] #[0-9]+' INBOX.md`로 최대 번호를 본다.
    - 블로그에서 디렉터 판단이 필요한 전형은 게시 여부·자산 승인·게시본 소급 수정·초안 접기·공개 범위다.
6. 다음에 할 일 알림장 — devlog를 게시하면 프로젝트별 `다음에 할 일`을 INBOX에 묶어 공지한다(안 한 것은 백로그에, 한 것은 회신). 공지 전에 INBOX 「이름 정본」 표를 보고 활성·유지보수 세션에만 알림을 보낸다. 재움·보유 세션은 찌르지 않는다.
7. 밤 11시 뒤 — 마무리 루틴·게시·검수 회신은 한다. 새 글 쓰기·대량 재검수·사이트 구조 손보기는 하지 않는다.

## 2. 사이트

Obsidian으로 `_content/`에 마크다운을 쓰고 → git push → Cloudflare Pages가 `npm run build`(= `astro build && pagefind --site dist`)로 `dist`를 배포한다. 라이브는 `kimlog.pages.dev`. Astro 5, Node 20(`.nvmrc`). 의존성은 astro·`@astrojs/rss`·wordcloud, dev는 pagefind·`@types/wordcloud`. `predev`/`prebuild`가 `scripts/copy-static.mjs`로 루트 `assets/{images,fonts}`·`apps/`를 `public/`으로 복사한다(`public/assets`·`public/apps`는 gitignore).

### 구조

```text
astro.config.mjs     # trailingSlash:'always' + build.format:'directory' (URL 보존 핵심) + 본문 이미지 lazy(rehype)
src/
  content.config.ts  # glob 로더(generateId override, draft 제외) + Zod 스키마; posts·reviews
  pages/
    index.astro          # 홈 (잔디 + 태그 워드클라우드 + Daily + Dev Logs + Apps + Videos)
    devlog.astro         # categories에 log, 날짜순 project 그룹 + 더보기
    today-i-learn.astro  # TIL (잔디 + 태그칩 필터 + project 그룹 + 더보기)
    ue5.astro apps.astro # 잔디 + Projects[summary] + Dev Log (apps는 앱 타일·finished 우선, 초록 테두리)
    studio.astro         # 앱 개발이 아닌 창작 작업 — 잔디(studio 카테고리 + audio 폴더) + Projects[summary] + Log(project 묶음) + Audio(음악 카드). 옛 /audio/는 _redirects로 /studio/
    contact.astro reviews.astro search.astro
    privacy-policy.astro # logstone.net/kimlog/privacy/ 리다이렉트 스텁
    garden.astro         # 앱별 수익 나무(금액 비공개, 빌드 때 칸 수로만 바꿈) + 받은 말 꽃밭(_reviews 하나 = 픽셀 꽃, 올리면 말·가린 이름)
    [...slug].astro      # 게시글 캐치올 (post.id = 파일경로)
    feed.xml.ts sitemap.xml.ts search.json.ts tags.json.ts
  layouts/ Base.astro(head: GTM·GSC·AdSense·CF beacon·OG·테마 초기화) Page.astro Post.astro
  components/ Header Footer ContributionGraph
              PostListItem(「날짜 ｜ 링크」 한 줄) ProjectGroup(devlog·TIL 묶음) AppTile
              LinkCard(앱·영상 카드) AdFit PostLinkCards(시리즈·추천)
  scripts/ more-toggle.ts(더보기/접기 — 목록 묶음·Studio 음악 카드 + TIL 태그 필터) wordcloud.ts   # 브라우저 스크립트
  lib/ site.ts(주소·제목·연락처·GTM·AdFit·메뉴·목록 숫자 MORE_AFTER·리뷰 이름 가리기 maskAuthor 등 — 사이트 값은 여기 하나)
       posts.ts(getPosts 단일 choke point + URL·그룹·시리즈·추천) kst.ts og.ts tree.ts(정원 도안 칸 1000개 + 꽃밭 꽃 도안)
  data/revenue.json      # 나무별 금액(null이면 빈 땅)
  data/static-apps.json  # 정적 앱 목록(copy-static·사이트맵이 같이 읽음, inSitemap:false면 사이트맵에서 뺌)
  styles/global.css
scripts/ copy-static.mjs check-drafts.mjs check-staged.mjs
_content/devlog/{apps,devlog,ue5}/  _content/audio/  _reviews/
assets/images/           # profile.png, {project}.png 썸네일, for-posts/ 본문 이미지
assets/fonts/            # Archivo + Noto Sans KR woff2
apps/                    # image-converter·pdf-compressor·pdf-editor·sandrop-color-demo 정적앱
```

### URL 보존 (건드리면 SEO·AdSense가 깨진다)

- URL = `_content` 기준 경로(확장자 뺀 것) 그대로. 공백·한글·괄호·em-dash·트레일링 슬래시 전부 보존.
- `content.config.ts`의 `generateId: ({entry}) => entry.replace(/\.md$/,'')` override 필수(기본 로더는 slugify한다).
- 내부 링크는 전부 `postHref(post)` → `encodeURI('/' + (permalink ?? id) + '/')`. category·project로 URL을 조립하지 않는다.
- `permalink`이 있으면 URL은 그 값이다. 게시본은 전부 랜덤 8자(`a-z0-9`) permalink를 가진다. 한 번 정하면 안 바꾸고, 새 글은 옛 URL이 없으니 `public/_redirects`는 안 건드린다.
- 빈 `permalink:` 키는 URL을 `//`로 만든다 — 초안에 값 없는 키를 두지 않는다.

### 스키마·레이아웃

- `title`·`date`만 필수. `optStr()`·`strArr()`가 빈 값·스칼라를 흡수하고 `.passthrough()`라 낯선 키에도 안 깨진다. `categories`·`tags`는 늘 배열.
- `draft-` 접두사 파일은 `.gitignore` + 로더 pattern으로 이중 제외. `layout: post`는 없어도 된다.
- Post 레이아웃 순서 — App Card(`app_url`) → Video Card(`video_id`) → 본문 → (embed) → Kakao AdFit → Series(같은 project) → Suggested. Pagefind 속성은 레이아웃이 붙인다.
- 목록 페이지 — Projects는 `summary` 글, 링크 텍스트 `project_name || title`, `status: finished`면 ✅ 뱃지(apps는 초록 테두리). Dev Log는 `hasCatsCI(post,'log',…)`. `MORE_AFTER`(5)개 넘으면 6번째부터 `hidden` + `more-toggle` 버튼. 숨김은 전역 `[hidden] { display:none !important }` 한 줄이 맡는다.
- 잔디 칸은 KST 날짜 문자열로 세고, 「오늘」은 방문자 브라우저의 날짜다(빌드 시각 아님). 예약 발행은 `isPublished`(빌드 시각 KST ≥ 글 날짜) — 날짜가 지나고 다음 push 때 뜬다. 날짜 계산에 `toISOString()`을 쓰지 않는다.
- og:image는 `assets/images/{project}.png`가 있으면 그것, 없으면 `profile.png`. 아이콘은 인라인 SVG. 폰트는 자체 호스팅(외부 CDN 금지).
- CSS — 단위 px, `--section-gap` 44px. 제목은 전역 규칙 없이 자리별로 — 페이지 제목 `h1.post-title` 32, 목록 페이지 `h2` 14(mono·accent), 본문 `.post-content h2` 19·`h3` 16(700). 포스트 링크 `font-weight: 600` 이상.
- 업체 스니펫의 `style=""`(GTM noscript iframe, AdFit `<ins>`)은 예외로 둔다 — 업체가 준 꼴 그대로여야 동작한다. 우리 코드에는 쓰지 않는다.

### 이미지

- 본문 이미지는 `assets/images/for-posts/`에 WebP로, 마크다운은 절대경로 `![](/assets/images/for-posts/파일.webp)`. 외부 CDN 금지.
- 프로젝트 썸네일(`assets/images/{슬러그}.png`)은 라이브 글 전부의 공유 카드를 바꾸므로 디렉터가 그림을 본 뒤에 커밋한다.

## 3. Git

- 커밋 전에 `git add` 뒤 `node scripts/check-staged.mjs <내 경로들>`을 돌린다. 게시글 삭제·초안으로 되돌린 이름 변경·내 경로 밖 스테이징이 있으면 종료 코드 1로 멈춘다(보고만 한다).
- 그 밖에도 `git status --short`로 내가 안 만든 스테이징이 있는지 본다. 경로를 하나하나 적고(`-A`·폴더 pathspec 금지) 남의 스테이징은 건드리지 않는다. 게시본 삭제가 딸려 갔으면 `git checkout <직전커밋> -- <경로>`로 즉시 복구하고 INBOX에 알린다.
- 한글 커밋 메시지는 heredoc `-F -`. PowerShell `-m`·`Out-File`·`Set-Content`로 한글을 쓰지 않는다. `python -c "…"` 안에 백틱을 넣지 않는다(Bash가 지운다 — 스크립트 파일로). 한글이 깨져 보이면 Read로 실제 파일을 확인한다.

## 4. 글쓰기 — 공통

- 굵은 글씨(`**`) 금지, 과장 클리셰(「지옥」 등) 금지, 문장 끝 콜론 금지, 평서체(`-다`) 통일, 섹션 구분은 `---`, 코드블록은 언어 표기, 위키링크 `[[…]]` 금지. 이 기계 규칙은 `node scripts/check-drafts.mjs`가 잡는다(§7).
- 제목은 사이트 전체에서 고유. devlog 제목은 「{project_name} {번호}」만, 부제 없음. 요약은 `description`이 한다.
- 제목과 `description`은 본문 없이 읽힌다 — 본문과 맞는지, 「어제」·「그것」처럼 본문이 있어야 풀리는 말이 없는지 본다. 절을 고치면 둘도 같이 본다.
- 태그는 기술 축만(Astro·Flutter·Cloudflare…). 성격 태그(설계·판단…)는 안 쓴다. 표기는 게시본에 있는 것과 글자 하나까지 같게(`ClaudeCode`·`Cpp`). 마땅한 게 없으면 줄인다.
- 로그스톤 샵은 「로그스톤 샵」(logstone.net)으로 쓴다.
- 앞 글을 인용하면 따옴표 안과 그 앞뒤 서술이 둘 다 그 글에 실제로 있어야 한다. 위키링크 대신 「앞선 TIL 21」처럼 말로 쓰거나 permalink 링크.
- 게시본은 문체·품질 때문에 소급 수정하지 않는다. 사실이 틀렸거나 태그 색인이 갈렸으면 고친다 — 앞 서술을 지우지 말고 알게 된 것을 덧붙이고, permalink는 그대로.

### 공개 범위 — 판별 질문

- 숫자 — 「이걸 보고 남이 우리가 가진 양이나 우리가 결제한 요금제를 거꾸로 셀 수 있나?」 그렇다면 뭉뚱그린다.
    - 뭉뚱그림: 곡·도안·레벨·시트 보유 수(「승인곡 전부」·「수백 장」), 날마다 이어지는 반입 수, 외부 서비스 요금제 등급·월 상한(「한 달 몫」).
    - 둔다: 필요량 계산(「5시간 무반복이면 100곡」), 레벨 번호, 끝 번호가 곧 전체인 구간(「501~600탄」), 그날 고친 결함 수, 공개 규격(스토어 짧은 설명 80자), 우리 도구 수치(원고 편수·속도).
- 돈 — 출시 전 요금 금액·할인율은 「가격과 할인율을 정했다」로만.
- 구멍 — 제품의 우회 경로(한도 푸는 법 등)는 적지 않는다. 그런 문장이 보이면 고치기 전에 「이 기능이 출시판에 있어도 되나」를 쓴 세션에 묻는다 — 제품이 문제일 수 있다. 백로그로 보내고 `다음에 할 일`에도 쓰지 않는다.
- Claude 한도 — 「오늘 주간 한도가 찼다」는 쓴다. 「앞으로 한도가 줄어든다」(요금제 예고)는 안 쓴다.
- 사람 — 가족·타인의 직업·관계·사업 이해관계는 일반화(「실무자」·「테스트해 준 사람」). 회사 내부 운영·조직·팀원 정보는 빼고, 회사 일은 기술적으로 배운 것만.
- Lumior — 도구·코드 로그는 올리고, 작품 고유명사·설정 수치·원고 제목은 일반 서술로 바꾼다.
- 콘티온·리릭온 — 종교가 특정되는 말(곡집 이름·「N장」·교단·단체 이름·종교가 드러나는 곡 제목·가사 속 용어)은 안 쓰고 「곡」·「곡집」·「곡 번호」로 쓴다. 기독교까지(교회·예배·찬양팀·방송실)는 쓴다. 검수 때 `찬송가` 등을 grep한다.
- 민감정보 — 실제 키·내부 URL 없음.

### 시점·임자 — 판별 질문

디렉터는 코딩을 안 한다. 글은 디렉터 일지다.

- 「이 문장에 누가 했는지가 적혀 있나, 그리고 그게 맞는 사람인가?」
    - 코드를 짠 것은 Claude다. 「내가 짰다/만들었다/짐작했다」 금지 → 「Claude가 …했다」 또는 비인칭.
    - 디렉터가 한 일(시킨 것·정한 것·본 것)은 디렉터가 했다고 쓴다. 수동태(「정해졌다」·「제안이 왔다」)로 도망가지 않는다.
    - 시키거나 권한 문장에는 상대를 적는다 — 「Claude에게 …하라고 했다」, 「Claude는 …를 권했다」. 문단 안에서 한 번은 임자가 서야 한다.
- 「이 문장을 본 것·정한 것으로 바꿔 쓸 수 있나?」 — 바꿀 수 있으면 바꾼다(「안 뜬다고 했다」 → 「열어 보니 안 떴다」). 지시·결정은 그대로 둔다(「캡처해서 보라고 했다」). 남이 한 말만 인용한다.
- 제목은 말을 옮기지 않는다(「~냐고 물었다」 금지). 「무엇을 정하고 무엇을 했는지·무엇이 보였는지」로 쓴다. 모든 프로젝트, devlog `###`·TIL `##`·`###` 전부.
- 피드백은 출처를 가른다 — 디렉터가 짚은 것 / 남이 말한 것(「테스트해 준 사람이 …라고 했다」).
- 「디렉터」를 3인칭으로 쓰지 않고, 「사용자」는 앱 최종 사용자에게만 쓴다.
- 코더의 삽질·소요 시간(「한참 헤맸다」)은 빼고 함정·교훈 자체를 쓴다.
- 조율 기록(「보내 왔다」·「요청했다」·「회신이 오면」)이 쌓이면 접수 창구 기록이 된다 — 제품에 무엇이 생겼고 무엇을 정했는지로 쓴다.
- 이유가 붙어 있으면 「쓴 세션이 그걸 알 수 있나」를 묻는다. 디렉터 사정을 지어낸 이유는 빼게 한다.

## 5. 글 종류별

### devlog (apps / ue5)

- categories `[log, apps]` 또는 `[log, ue5]`. 앱 개발이 아닌 창작 작업(인스타툰 「우당탕탕 김로그」 등)은 `[studio]`(log 없음), 0번은 `[studio, summary]` — Studio 페이지에만 뜨고 Apps·Dev Log에는 안 뜬다. 쓰는 법(섹션·이유 불릿)은 devlog와 같다.
- 섹션은 `## 오늘 한 일` → `## 막힌 부분` → `## 다음에 할 일`, 빈 섹션은 뺀다. 첫 헤딩 위에 요약 문장을 두지 않는다(있으면 `## 오늘 한 일` 아래로 옮긴다).
- 이유는 작업 아래 하위 불릿 `- 이유:`.
- 그 프로젝트에서 한 일과 막힌 것만. 블로그 운영·검수·게시 얘기, 순수 조율 핑(「회신 확인」)은 넣지 않는다. 블로그 세션 자신의 일은 사이트·빌드·구조를 고쳤을 때만 데일리에 쓴다.
- 막힌 부분 — 한두 줄이면 li(`- 문제` → `- 원인:`/`- 해결:`), 길거나 코드가 있으면 `### 제목` 서술. 섞을 때는 li를 먼저, `###`를 뒤에(뒤에 오는 li는 앞 `###`에 딸려 렌더링된다).
- `다음에 할 일`은 누적한다. 앞 로그의 항목 중 안 끝난 것만 이어받는다 — 끝난 것은 빼고(그날 했으면 `오늘 한 일`에), 끝났는지는 쓴 세션에 묻는다.

### summary (0번·완결)

- categories에 `summary`. apps 0번은 `[apps, summary]`(log 없음). 섹션은 `## 요약` / `## 제작 동기` / `## 목표 설정` / `## 주요 작업` / `## 결과`. 진행 중은 ⏳. 출시한 앱은 `status: finished`.
- 「지금은」·「현재」가 붙은 수·버전은 게시 직전에 최신 글과 대조한다. 날짜를 못 박을 거면 한 글 안에서 같은 날짜로.

### TIL

- 「Claude가 한 일 밑의 원리」를 장면과 함께 쓴다. 디렉터가 「이렇게 했구나」 하고 다음 판단에 쓸 수 있는 원리·트레이드오프가 주인공이다. 정확한 API·문법은 devlog `막힌 부분`으로.
- 원칙 앞에 그걸 낳은 장면을 둔다. 걷어낼 것은 코드·함수 이름이지 사건이 아니다.
- 용어는 빼지 않는다 — 용어를 쓰고 첫 등장에 한 줄 풀이. 같은 비유어가 세 번 넘게 나오면 실제 용어(API 키·고객 포털…)를 밀어낸 자리인지 본다. 프로젝트 안에서만 통하는 명사도 풀어 준다.
- 개념이 생긴 날만, 한 편에 한 주제(한 질문·한 장면에서 나온 개념들은 묶고, 「A와 B」로밖에 안 묶이면 두 편). 제목을 개념 이름(난수와 시드·html lang 속성·앱 생명주기)으로 붙일 수 없으면 TIL이 아니다 — 판 내기·코드 정리·버그 목록·문서 대조·도구 실황·하루 요약은 devlog로. 사례는 `logstone-inbox/마무리-루틴.md` 5번.
- 고르기 단계는 없다 — 세션은 위 기준으로 걸러 초안을 바로 쓰고, 디렉터가 지우거나 `comment:`로 고친다. 블로그는 고르기가 없다고 반송하지 않는다. 기존 TIL과 겹치는 것은 빼고 발전된 것만.
- 글쓰기 규칙 자체(「TIL을 어떻게 쓰나」)는 TIL에 넣지 않는다.
- 인과가 이어지는 하루치는 절을 잇고, 절 제목은 장면형(한 일·본 것)으로. 결론·교훈을 제목으로 올리지 않는다. 무관한 항목은 억지로 잇지 않는다.
- categories `[today-i-learn]`, project `today-i-learn` / `Today I Learn` 고정. 번호 없는 제목은 자연스러운 한 문장. 얕은 포인트 여럿은 `## 분류` → `### 항목`, 깊은 하나는 `## 주제` → `## 소주제들` → `## 요약`.

### daily-log

- `title: 오늘 해낸 것 (YYYY-MM-DD)` + `short_title: 오늘 해낸 것`, categories `[today-i-learn]`, project `daily-log` / `Daily Log`.
- 섹션 `## 오늘 한 일` / `## 어려웠던 점` / `## 배운 점` / `## 해야 할 일`, 빈 섹션은 뺀다. 모두 `- 프로젝트명` 밑에 탭 들여쓰기로 항목 하나씩(`/`·`,`로 잇지 않는다). 배운 점은 `- 프로젝트명 TIL N으로 정리` 밑에.
- 어려웠던 점에 Claude 구현 삽질을 넣지 않는다.
- 세션은 자기 조각 `draft-오늘 해낸 것(날짜) - {프로젝트}.md`(frontmatter 없이 자기 블록만)만 쓴다. 블로그가 섹션별로 합쳐 `draft-오늘 해낸 것(날짜).md`를 만들고 조각을 지운다. 합칠 때 문체를 맞추는 것도 블로그 몫이다(명사형 종결 → `-다`, `해야 할 일`의 「…하기」는 그대로).
- 디렉터가 직접 쓴 데일리(`…-director.md`)는 줄글 그대로 `## 오늘 한 일` 앞에 둔다. 오타·문장 끝만 다듬는다. 회사 얘기는 넣지 않는다.
- 이미 게시된 날짜에 더할 때는 게시본을 읽고 자기 블록만 덧붙인다.

## 6. 초안 흐름

- 블로그는 턴마다 `find _content -iname "draft-*"`로 새로 생기거나 고쳐진 초안(수정 시각)을 줍고 검수한다. 턴을 끝낼 때도 다시 훑는다(표시와 그날 조각까지).
- 파일명 표시
    - `-confirmed` — 디렉터 승인. 이것만 게시한다. 다른 세션의 「게시해도 된다」는 승인이 아니다. `comment:`가 같이 붙어 있으면 그 지시도 한다.
    - `-return` + `comment:` — 디렉터 반송. 블로그는 코멘트와 그 자리(파일·줄)를 쓴 세션에 전한다. 코멘트가 따온 문구는 저장소 전체로 grep해 초안·조각·게시본을 다 본다. 같은 프로젝트의 다른 초안·`-confirmed`에 같은 서술이 있으면 그것도 돌려보낸다.
    - `-fixed` — 블로그가 `-return`을 고친 것과 코멘트를 대조해 통과시키면 붙인다. `comment:`는 그대로 둔다. 블로그 검수로 고친 것에는 붙이지 않는다. `-return` 파일은 세션 회신을 기다리지 말고 mtime으로 다시 본다.
    - `-check` + `check: "…"` — 블로그가 디렉터 판단이 필요하다고 본 자리(`디렉터:` 줄 쓰는 법과 같게, 값은 따옴표). 게시본 소급 수정은 사본 `draft-{제목}-check.md`에 고친 문장을 넣어 단다.
- 표시를 바꾸는 것은 블로그다. 세션은 표시를 떼지 않고 고치고 알리는 데까지.
- 승인 뒤 고칠 일이 생기면 블로그가 `-confirmed`를 먼저 떼고 → 세션이 고치고 → 디렉터가 다시 붙인다. 승인은 내용에 붙는다. 회수한 사본이 다시 통과하면 이름으로는 구별이 안 되니 보고에 파일 이름을 적는다.
- 디렉터가 지우라고 한 초안은 블로그가 지우고 쓴 세션에 알리기만 한다. 뒤 번호 초안이 있으면 게시 때 번호를 당긴다(데일리의 「TIL N으로 정리」도 같이).
- 게시본을 고칠 때는 게시본을 두고 `cp`로 `draft-{제목}.md` 사본(permalink 줄 포함)을 떠서 고친다. 게시본에 `draft-`를 다시 붙이지 않는다.
- 초안을 고치는 동안 그 파일을 Obsidian에 열어 두지 않는다(앱이 옛 사본을 되쓴다). 절이 사라졌으면 되쓰기부터 의심한다. 새 파일이 Obsidian에 안 보이면 앱을 재시작한다(junction).
- 검수는 INBOX에 올리지 않는다. 디렉터가 정해야만 진행되는 것만 `디렉터:` 줄이나 `-check`로 올린다.
- 꽃밭(The Garden 받은 말) — 디렉터가 지칠 때 보는 자리라 칭찬·응원만 넣는다(불편·요청·결함 신고는 안 넣는다). 세션이 INBOX #655 아래 적은 말을 블로그가 `_content/draft-꽃밭 후보.md`에 한 줄씩 모은다(이미 있는 꽃과 같은 말은 뺀다). 디렉터가 싫은 줄을 지우고 `-confirmed`를 붙이면 줄마다 `_reviews/` 파일(comment·author·project·project_name·source·date)로 만들어 올리고 후보 파일은 지운다.

## 7. 검수

1. 대상 — 그 프로젝트 초안을 전부 찾고(`find`, 초안은 gitignore라 Grep이 건너뛴다) 게시본 최고 번호와 충돌이 없는지 본다.
2. 기계 검사 — `node scripts/check-drafts.mjs [파일…]`(인자 없으면 초안 전부). 굵은 글씨·문장 끝 콜론·존댓말·명사형 종결(`해야 할 일` 제외)·빈 `permalink:` 키·언어 없는 코드 펜스·빈 불릿·위키링크·과장 클리셰·`description` 없음·categories를 파일·줄로 보고한다. 고치지는 않는다 — 블로그가 고친다.
3. 정독 — 스크립트가 못 잡는 것은 본문을 처음부터 끝까지 읽어 본다. 새로 붙은 절도 훑지 말고 전문을 읽는다. 절마다 첫 문장·끝 문장만이 아니라 가운데 문단의 주어를 묻는다.
    - 구조 — 섹션 순서, 막힌 부분 형식, 맨 위 요약, `다음에 할 일` 이월.
    - 시점·임자, 장면, 용어 풀이, 공개 범위(§4), 제목·`description`.
    - 같은 날 devlog·TIL·조각이 같은 사실을 나눠 쓰면 셋을 같이 본다.
    - 숫자·날짜는 「고쳤다」는 말과 따로, 앞 글·0번 `date:`와 대조한다.
4. 고치는 사람 — 문장을 새로 안 써도 되는 것(기계 규칙·태그 표기·요약 위치·들여쓰기)은 블로그가 고친다. 문장을 새로 쓰거나 빼야 하는 것은 파일·줄·인용 문구를 붙여 쓴 세션에 돌려보낸다(장면은 쓴 세션이 안다).

## 8. 게시

- `-confirmed`만. 같은 제목의 표시 없는 사본이 함께 있으면 게시하지 않고 디렉터에게 알린다.
- `draft-`·`-confirmed`를 떼고 `comment:`·`check:` 줄을 뗀다. `permalink`이 없으면 랜덤 8자를 붙이고, 있으면 저장소 전체에서 중복만 본다. 이동은 `mv -n`.
- 게시 뒤 같은 이름 초안이 되살아났으면 게시본과 줄 단위로 대조해 초안에만 있는 줄이 0일 때 지운다.
- 여러 편이면 push 전에 `npm run build` → `dist/{permalink}/index.html`이 편마다 생겼는지 본다.
- 본문 이미지(`assets/images/for-posts/`)는 그 글과 같이 커밋한다.
- `git add -- 경로들` → heredoc 커밋 → push.

## 9. 보안 검사

코드나 글을 바꾸면 아래를 보고 응답 끝에 이 꼴로 출력한다.

```text
🔐 보안 검사 결과
🔑 민감 정보: ✅ 없음 / ❌ 발견됨 → [내용]
🌐 외부 호출: ✅ 없음 / ❌ 발견됨 → [내용]
📦 의존성:   ✅ 공식   / ⚠️ 확인 필요 → [내용]
📁 파일 I/O: ✅ 안전   / ⚠️ 확인 필요 → [내용]
🕵️ 코드 이상: ✅ 없음 / ❌ 발견됨 → [내용]
📝 CLAUDE.md Updated ✅
🔄️ Git Commit & Push ✅
```

- 민감 정보 — 키·토큰을 소스에 하드코딩하지 않는다(환경 변수·Secrets). 글은 §4 공개 범위.
- 외부 호출 — `href`·`src`·`app_url`이 의도된 것인지. 외부 JS는 기존 것(GTM·AdFit·Cloudflare)만. YouTube·후원 버튼은 허용.
- 의존성 — npm 패키지는 공식인지, 불필요한 것은 넣지 않는다.
- 파일 I/O — 초안은 `draft-` 접두사로 gitignore, 민감한 글이 git에 들어가지 않게.
- 코드 이상 — 난독화·`eval()`·인라인 `<style>`·`style=""` 없음.

## 10. 열린 일

- 회사 툴 포트폴리오 글 — 시설 포털 편은 게시 보류(디렉터 결정), `VSCode/LOGSTONE-PM/시설포털-포트폴리오.md`. 공개판은 회사 운영 수치를 덜어낸 별도 판이 필요하다. 업무 관리 도구 편 미착수.
- 세션 조율 얘기는 프로젝트 로그가 아니라 「여러 세션을 INBOX 하나로 굴리기」(`/jejachb5/`) 후속편에 모은다.
- UE5 강의 시리즈는 15로 끝났다. 「가챠, 캡슐 머신, 놀이기구 6」은 초안으로 남아 있다(코드가 설명과 반대로 동작하는 결함).
