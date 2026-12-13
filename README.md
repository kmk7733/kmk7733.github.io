# Minkyung Kim — personal website

Astro로 만든 정적 사이트. 글은 Markdown 파일이고, GitHub에 push하면 GitHub Pages로 배포된다.

## 미리보기

```bash
npm install        # 처음 한 번
npm run dev        # http://localhost:4321 — 파일을 저장하면 바로 반영
npm run build      # dist/ 에 실제 사이트 생성 (배포 전 확인용)
```

원격 서버에서 실행할 때는 내 컴퓨터에서 `ssh -L 4321:localhost:4321 <서버>`로 접속한 뒤 브라우저에서 http://localhost:4321 을 열면 된다.

## 새 글 쓰기

1. `src/content/posts/` 안에 폴더를 하나 만든다. 폴더 이름이 주소가 된다.
   예) `src/content/posts/first-flight/` → `/blog/first-flight/`
2. 그 안에 `index.md`를 만들고 맨 위에 아래처럼 적는다.

```markdown
---
title: 첫 비행
date: 2027-01-10
tags: [robots]        # robots · research · career · hobby · life
lang: ko              # 영어 글이면 en
cover: ./cover.jpg    # 선택. 같은 폴더에 이미지를 넣는다
draft: true           # 선택. true면 배포에서 빠진다 (dev에서는 보임)
---

본문은 여기부터 Markdown으로.

![사진 설명](./photo.jpg)
```

3. 연재 글이면 `series:`와 `episode:`를 추가한다.

```markdown
series: robots-being-loved
episode: 6
```

새 연재를 시작할 때는 `src/data/series.ts`에 제목, 부제, 소개를 한 번 등록한다.

4. 영어 버전도 보여주려면 같은 폴더에 `index.en.md`를 만든다. 그러면 글 페이지가 책처럼 왼쪽 한국어, 오른쪽 영어로 바뀐다 (휴대폰에서는 한국어/English 전환 버튼).

```markdown
---
title: What Holds Our Gaze
---

한국어 글과 **문단 수를 똑같이** 맞춘다. 문단끼리 같은 줄에 나란히 놓인다.
```

문단 수가 다르면 빌드할 때 `[book] ... rows will not line up` 경고가 뜬다.

5. 각주(참고문헌)는 문장 끝에 `[^1]`을 붙이고, 글 맨 아래에 `[^1]: 출처 내용`을 적는다. 글 아래에 작은 번호 목록으로 나온다. 영어 버전이 있으면 `index.en.md`에도 같은 번호로 넣는다.

## 자주 고치는 곳

| 고칠 것 | 파일 |
|---|---|
| 소개 문구, 링크, News, 학력 | `src/data/profile.ts`, `src/pages/index.astro` |
| 논문 | `src/data/publications.ts` |
| 연재 정보 | `src/data/series.ts` |
| Studio 그림·음악 | `src/data/studio.ts` (그림 파일은 `src/assets/studio/`) |
| 색과 글꼴 | `src/styles/global.css` |
| 홈 화면 LED 얼굴과 흐르는 글자 | `src/components/FaceLed.astro` (`ticker="..."`로 글자 변경) |

## 배포

`.github/workflows/deploy.yml`이 `master` 브랜치에 push될 때마다 빌드해서 GitHub Pages에 올린다.
GitHub 레포의 Settings → Pages → Source를 **GitHub Actions**로 바꿔야 한다.

## 메모

- "Robots Being Loved" 6편은 https://chillbot.weaven.io/ 에서 옮겨 왔다. 원본 백업은 `~/personal/chillbot-archive/`에 있다.
- 한국어에서 `**굵게**다`처럼 닫는 기호 바로 뒤에 글자가 붙어도 굵게 보이도록 `remark-cjk-friendly`를 켜 두었다 (`astro.config.mjs`).
