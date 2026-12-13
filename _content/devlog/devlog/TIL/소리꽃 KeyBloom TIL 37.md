---
title: 소리꽃 KeyBloom TIL 37
date: 2026-12-08
permalink: "ujxmxp7j"
categories:
  - today-i-learn
project: today-i-learn
project_name: Today I Learn
video_id:
app_url:
status:
description: 서명 스크립트가 시작도 하지 않은 까닭은 PowerShell 실행 정책이었다. 스크립트 파일만 막는 안전장치이고, PC 설정을 바꾸지 않고도 그 한 번만 건너뛸 수 있다.
tags:
  - PowerShell
  - Windows
---
## 서명 스크립트가 시작도 하지 않았다

0.1.12 설치본에 서명을 붙일 차례였다. Claude가 서명 스크립트 파일을 만들어 두고, 내 터미널에서 그 파일을 부르는 한 줄을 줬다. 그 줄을 넣었는데 서명 파일이 생기지 않았다. 스크립트는 맨 처음에 「시작」 시각부터 기록하는데, Claude가 보니 그 기록조차 새로 남지 않았다. 스크립트가 한 줄도 돌지 않은 것이다.

터미널에 뜬 빨간 글씨를 Claude에게 붙여 줬다. 「이 시스템에서 스크립트를 실행할 수 없으므로 … 파일을 로드할 수 없습니다」. Windows의 PowerShell 실행 정책이 막은 것이었다.

---

## 실행 정책은 스크립트 파일만 막는다

실행 정책(execution policy)은 PowerShell이 스크립트 파일(`.ps1`)을 돌려도 되는지 정하는 설정이다. 일반 Windows PC는 기본값이 「제한됨(Restricted)」이라, 명령을 한 줄씩 치는 것은 되지만 스크립트 파일을 부르면 막는다.

막는 까닭은 실수다. 메일이나 다운로드로 받은 `.ps1`을 더블클릭 한 번에, 또는 경로 하나 잘못 넣어서 돌려 버리는 일을 막으려는 것이다. 그래서 같은 내용을 한 줄씩 손으로 치면 통과한다. Microsoft도 이것을 공격을 막는 보안 장치가 아니라 사용자가 모르고 스크립트를 돌리지 않게 하는 안전장치라고 설명한다.

---

## 그 한 번만 건너뛰기와 설정 바꾸기

Claude가 다시 준 줄은 이 꼴이었다.

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File '…\kb-sign-0112.ps1'
```

새 PowerShell을 하나 띄우면서 그 PowerShell에만 「건너뛰기(Bypass)」를 걸고 스크립트를 돌린다. 스크립트가 끝나면 그 PowerShell도 닫히고, PC의 실행 정책은 처음 그대로 「제한됨」이다. 이렇게 돌리니 바로 비밀번호를 물었고 서명이 붙었다.

다른 길은 PC 설정 자체를 바꾸는 것이다(`Set-ExecutionPolicy`). 한 번 바꾸면 그 뒤로는 경로만 넣어도 돌아가니 편하다. 대신 앞으로 어떤 스크립트를 실수로 불러도 막아 주지 않는다. 서명 스크립트는 판을 낼 때만 가끔 돌리므로, 설정은 그대로 두고 그때마다 건너뛰는 쪽이 맞았다.

---

## 요약

- PowerShell 실행 정책은 스크립트 파일 실행을 막는 설정이고, 일반 Windows PC의 기본값은 「제한됨」이다
- 공격을 막는 장치가 아니라 모르고 스크립트를 돌리는 실수를 막는 안전장치다
- `-ExecutionPolicy Bypass`를 붙여 띄우면 그 한 번에만 적용되고 PC 설정은 바뀌지 않는다
- 가끔 돌리는 스크립트라면 설정을 바꾸지 말고 그때마다 건너뛰는 쪽이 낫다
