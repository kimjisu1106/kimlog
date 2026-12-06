---
layout: post
title: 여둘까 Office Layout 39
date: 2026-12-03
permalink: "06l4uuop"
categories:
  - apps
  - log
project: office-layout
project_name: 여둘까 Office Layout
video_id: s9ZV5qPSOkM
app_url: https://office-layout.logstone.net
status: finished
description: 방문자 브라우저가 여둘까 앱 파일을 4시간 들고 있던 도메인 설정을 바꿔, 새 판을 올린 직후에도 옛 파일과 새 파일이 섞이지 않게 한 날.
tags:
  - Cloudflare
---
## 오늘 한 일

- 나는 logstone.net 도메인의 브라우저 캐시 시간을 4시간에서 「기존 헤더 존중」으로 바꿨다. 이제 앱 파일은 방문자가 들어올 때마다 새 판인지 확인받는다
	- 이유: 앱은 파일 여러 개가 서로를 불러 쓰는 구조다. 브라우저가 파일을 4시간씩 들고 있으면, 새 판을 올린 직후 다시 들어온 사람에게 옛 파일과 새 파일이 섞여 앱이 안 열릴 수 있었다. 같은 도메인의 다른 사이트에도 같이 적용된다
- 내가 바꾼 뒤 Claude가 라이브 응답을 다시 받아 앱 파일의 보관 시간이 0초로 나오는 것을 확인했다

---

## 막힌 부분

- 바꾼 뒤에도 라이브 응답은 계속 4시간이었다
	- 원인: 대시보드에서 값을 고른 것이 저장되지 않아 칸이 그대로 「4 hours」였다. 캐시 규칙·페이지 규칙은 없었다
	- 해결: 칸을 캡처해 보고 다시 골랐다. Pages 원래 주소는 처음부터 0초였으므로, 도메인을 거친 응답만 4시간이면 도메인 설정을 먼저 본다

---

## 다음에 할 일

- 폰으로 라이브를 열어 가구를 놓아 본다. 폰 편집은 태블릿과 같은 화면 구성이라 위험은 낮지만 실물로 써 본 사람은 아직 없다
