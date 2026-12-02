# 블로그 백로그

## 정리거리 (12-02 기준선, INBOX #576) — 39건 전부 12-02 정리함

디렉터 「백로그들 정리하자」(12-02). 커밋 220d35a·d62acaa·8968f2c·84dac54와 잔디 주 수 커밋. 묶음마다 빌드 결과를 기준본과 대조했고(겉모습이 바뀌면 안 되는 정리는 HTML이 같아야 통과), 라이트·다크 12페이지 24장 스크린샷이 픽셀 단위로 같았다. 아래 목록은 기록으로 남긴다.
각 항목의 꼴은 `파일:줄 — 무엇 — 크기 — 위험`이다. 위험 「높음」은 URL·SEO head·광고·트래킹에 닿거나 화면이 바뀌는 것이다.

### 공용으로 묶을 것

1. `devlog.astro:59-77` · `today-i-learn.astro:92-108` — 더보기/접기 토글 스크립트가 글자 하나 다르지 않게 두 벌 있다. 공용 모듈 하나로 — 작음 — 낮음
2. `devlog.astro:25-53` · `today-i-learn.astro:32-64` — 프로젝트 그룹 마크업(그룹·글 수·5개 넘으면 숨김·토글 버튼)이 거의 같다. `ProjectGroup` 컴포넌트로 — 중간 — 높음
3. 「날짜 ｜ 링크」 목록 한 줄이 일곱 곳에 있다(`apps:65`, `ue5:27·45`, `index:37·51`, `devlog:43`, `today-i-learn:48`). `PostListItem` 컴포넌트로 — 중간 — 높음
4. `apps.astro:32-50` · `index.astro:67-79` — 앱 타일 마크업이 같다. `AppTile` 컴포넌트로 — 중간 — 높음
5. `apps.astro:10-13` · `ue5.astro:9-12` — summary 프로젝트 필터가 같다. `posts.ts` 헬퍼로 — 작음 — 낮음
6. `Post.astro:48-91` — 앱 카드와 비디오 카드 마크업이 거의 같다 — 작음 — 높음
7. `Post.astro:140-155` · `165-175` — 시리즈 카드와 추천 카드 마크업이 겹친다 — 작음 — 높음
8. `Post.astro` 전체(192줄) — 카드·배너·광고·시리즈·추천을 한 파일이 다 들고 있다. 컴포넌트로 쪼갤 수 있다. 28-182행은 들여쓰기도 어긋나 있다 — 중간 — 높음
9. `posts.ts:96-103` · `123-130` — 링크 만드는 매핑이 두 벌이다 — 작음 — 낮음
10. `search.json.ts:28-30` · `tags.json.ts:12-14` — JSON 응답을 만드는 코드가 같다 — 작음 — 낮음
11. 날짜 내림차순 비교식이 다섯 곳에 반복된다(`posts.ts:34·92·121`, `index.astro:15-17`, `reviews.astro:7-11`) — 작음 — 낮음
12. `${date}T00:00:00+09:00`을 만드는 코드가 두 곳에 있다(`Post.astro:20`, `sitemap.xml.ts:41`). `kst.ts`로 — 작음 — 낮음
13. 썸네일 경로 `/assets/images/${project}.png`가 네 곳에 있다(`Post.astro:21`, `apps:38`, `index:70`, `og.ts:10-11`) — 작음 — 낮음
14. YouTube 썸네일·embed 주소가 다섯 곳에 있다(`Post.astro:76·83·110`, `index:104`, `audio:40`) — 작음 — 낮음
15. `index.astro:128-168` — 워드클라우드 스크립트 40줄이 페이지 안에 있다. `lib/`로 옮긴다 — 작음 — 낮음

### 상수로 뺄 것

16. 더보기 기준 5가 열다섯 곳 안팎에 흩어져 있다(`devlog`·`today-i-learn`·`index`). `MORE_AFTER` 하나로 — 작음 — 낮음
17. 그 밖의 숫자 — 추천 4(`posts.ts:122`), 시리즈 스크롤 10(`Post.astro:141`), RSS 20(`feed.xml.ts:7`), 태그 60·높이·글자 크기(`index.astro:146·153·158`), 51·52주(`ContributionGraph.astro:32·41`) — 작음 — 낮음
18. 사이트 주소가 다섯 곳에 있다(`astro.config.mjs:6`, `og.ts:4`, `Base.astro:12`, `sitemap.xml.ts:7`, `feed.xml.ts:11`) — 작음 — 높음
19. 사이트 제목은 네 곳(`Base:13`, `Footer:5`, `Header:3`, `feed:9`), 설명은 두 곳에 있다. `lib/site.ts`로 — 작음 — 높음
20. 이메일·YouTube·privacy 주소가 두 벌씩 있다(`Footer` · `contact` · `privacy-policy`) — 작음 — 낮음
21. `Base.astro:37·80` — GTM ID가 두 번 나온다 — 작음 — 높음
22. `Post.astro:116-131` — AdFit 단위 ID와 크기가 마크업에 박혀 있다 — 작음 — 높음
23. 정적 앱 목록이 두 벌이고 수도 다르다. `copy-static.mjs:22`는 넷, `sitemap.xml.ts:21`은 셋이다(sandrop-color-demo가 빠졌다). 의도인지 확인한다 — 작음 — 높음
24. `Header.astro:4-12`의 nav와 `sitemap.xml.ts:8-20`의 PAGES — 정적 페이지 목록이 두 벌이다 — 작음 — 높음

### 이름

25. `posts.ts:79` `SeriesLink.url`에 URL이 아니라 `urlId`가 들어 있다 — 작음 — 높음
26. `href`라는 같은 이름이 목록 페이지에서는 `postHref`를, `Post.astro:6`에서는 `postUrl`을 가리킨다 — 작음 — 높음
27. 추천글에도 `SeriesLink` 타입을 쓴다. `PostLink`가 맞다 — 작음 — 낮음
28. CSS `til-graph`·`til-cell`·`devlog-list`·`devlog-toggle`이 TIL·devlog 밖에서도 쓰인다. 범용 이름이 맞다 — 중간 — 높음
29. `copy-static.mjs:20` 주석은 「정적 웹앱 3종」인데 실제로는 넷이다 — 작음 — 낮음

### 안 쓰는 것·효과 없는 것

30. 안 쓰는 필드 — `posts.ts:79` `SeriesLink.id`, 추천글의 `project_name`·`short_title`, `content.config.ts:22` `layout` — 작음 — 낮음
31. 안 쓰는 CSS — `global.css:204` `.post {}`가 빈 규칙이다. `.post-list`·`.footer-icon--yt`는 클래스만 붙어 있고 규칙이 없다 — 작음 — 낮음
32. 효과 없거나 겹치는 CSS — `global.css:154·159·122·207·102·148`, `:85-86` light 아이콘 규칙 — 작음 — 낮음
33. `global.css:29-35` · `39-45` — 다크 토큰 블록이 두 벌이다. 규칙상 피할 수 없으니 「둘 다 고칠 것」 주석을 단다 — 작음 — 높음
34. `Base.astro:41` `X-UA-Compatible`은 IE용이고, `:59` shortcut icon은 `:58`과 중복이다 — 작음 — 높음
35. `check-drafts.mjs:69`의 죽은 조건, `:37` MIEUM_OK의 걸릴 수 없는 낱말(삶·앎·세팅값·시즌제) — 작음 — 낮음
36. `check-drafts.mjs:43-138` — `check()` 한 함수가 95줄이다. 셋으로 나눈다 — 중간 — 낮음

### 규칙 위반으로 남은 것

37. 하드코딩 색 — `global.css:135` `#fff`, `:189` `rgba`, `index.astro:154` 워드클라우드 색 여섯 개(다크모드 대응 없음) — 작음 — 높음
38. 인라인 `style=""` — `Base.astro:83`(GTM noscript)과 `Post.astro:119·127`(AdFit)은 업체 스니펫이다. 예외로 문서화할지 정한다. `onerror="this.style.display='none'"`도 세 곳에 있다 — 작음 — 높음
39. CLAUDE.md와 코드가 어긋난다 — 전역 h1/h2/h3 크기, `.devlog-badge` top, `.devlog-summary` 여백(문서 30px, 코드 12px), 잔디 「오늘」(문서는 빌드 시각, 실제는 방문자 로컬 시간). 문서와 코드 중 어느 쪽을 맞출지 정한다 — 작음 — 낮음

## 버그 (12-02 기준선 — 8건 전부 12-02 고침, INBOX #579, 커밋 247b504·cbb7aec)

고치다 9번을, 정리하다 10번을 더 찾아 고쳤다.

1. `Post.astro:181` — 마이크로포맷 `u-url`이 permalink를 거치지 않고 파일 경로로 URL을 만든다. 그래서 숨은 링크가 404를 가리킨다. `postHref(post)`로 바꾼다 — 화면에는 안 보인다.
2. `feed.xml.ts:16` — RSS 링크를 `postHref`를 거치지 않고 직접 만든다. encodeURI가 빠져서 permalink 없는 글이 들어오면 인코딩 안 된 링크가 나간다. 지금은 증상이 없다.
3. `today-i-learn.astro:79-88` — 태그 칩 필터와 더보기 접힘 상태가 엉킨다. 「전체」를 누르면 6번째부터 다 펼쳐지는데 버튼은 「더보기」로 남는다. 필터 중에 더보기를 누르면 태그가 안 맞는 글까지 보인다.
4. `search.astro:66-72` — fallback 검색이 tags를 보지 않고, Pagefind도 본문만 색인한다. 그래서 워드클라우드에서 태그를 눌러도 태그가 frontmatter에만 있는 글은 안 나온다.
5. `search.astro:43-46` — 제목·주소를 이스케이프 없이 `innerHTML`에 넣는다. 제목에 `<`·`&`가 있으면 결과 줄이 깨진다. 자기 데이터라 보안 위험은 낮다.
6. `scripts/check-drafts.mjs:26` — 존댓말 정규식이 받침 ㅂ이 음절에 붙은 「줍니다·씁니다」를 못 잡는다. 명시한 낱말 밖의 `-ㅂ니다`가 다 샌다. 종성 ㅂ을 검사하게 바꾼다.
7. `index.astro:96-97` — 영상이 0개면 `<ul>` 안에 `<p>`가 들어간다(잘못된 HTML). 「더보기」 타일은 키보드로 열 수 없다.
8. `Post.astro:187-191` — `loading=lazy`를 페이지 끝 스크립트로 붙인다. 그때는 이미 요청이 나간 뒤라 효과가 없다.
9. `global.css:116` — `.devlog-list li`의 `display:flex`가 `hidden`을 덮어서 devlog·TIL 목록의 6번째부터 접기가 처음부터 동작하지 않았다(더보기 버튼만 글자가 바뀌었다). `[hidden]` 규칙을 더했다.
10. `posts.ts` — 같은 날짜 글끼리는 Astro 글 저장소에 들어간 순서를 따랐는데, 그 순서가 빌드 캐시에 따라 바뀌어 시리즈 카드·목록 순서가 빌드마다 달랐다(라이브와 로컬도 달랐다). 같은 날짜면 파일 경로 순으로 고정했다(b4fcc1e).
