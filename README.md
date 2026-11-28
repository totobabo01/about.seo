# 장현서 · Hyeonseo Jang — Portfolio

Java · Spring Boot 백엔드 개발자 장현서의 포트폴리오 사이트입니다.
빌드 과정 없는 정적 사이트(HTML · CSS · JavaScript)이며 한국어/영어 전환을 지원합니다.

## 구조

```
index.html            메인 (Home · About · Skills · Projects · Experience · Contact)
project.html          프로젝트 상세 (project.html?id=findex | monew | otboo)
css/style.css         스타일 (반응형)
js/i18n.js            한/영 전환 · UI 문구
js/common.js          헤더, 모바일 메뉴, 마그네틱 버튼, 페이지 전환, 등장 애니메이션
js/main.js            메인 페이지 렌더링
js/project.js         상세 페이지 렌더링
js/data/profile.js    소개 · 강점 · 경험 · 연락처
js/data/skills.js     기술 스택
js/data/projects.js   프로젝트 정보
assets/               프로필 사진, 프로젝트 이미지, 파비콘
vercel.json           Vercel 설정
```

## 콘텐츠 수정

- 문구는 `js/data/*.js`에서 `{ ko: "...", en: "..." }` 형태로 수정합니다.
- 프로젝트 저장소 링크는 `js/data/projects.js`의 `github` 값에 넣습니다. 비어 있으면 GitHub 프로필로 연결됩니다.
- 프로젝트 이미지는 `assets/projects/`의 같은 파일명으로 교체하면 됩니다. 현재 이미지는 Unsplash License 사진입니다.

## 로컬 실행

`index.html`을 브라우저로 열거나, 아래 명령으로 실행합니다.

```
npx serve .
```

## 배포 (Vercel)

1. 이 저장소를 GitHub에 push 합니다.
2. https://vercel.com/new 에서 저장소를 Import 합니다.
3. Framework Preset은 **Other**, Build Command와 Output Directory는 비워 두고 Deploy 합니다.

이후 `main` 브랜치에 push 할 때마다 자동으로 다시 배포됩니다.
