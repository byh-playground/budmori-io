# 버드모리 · Budmori

농장에서 일꾼과 병력을 키우고 번식·합체를 통해 거대한 보스에 도전하는 2.5D 전략 게임입니다. 농장 경영과 자동 군단 전투를 오가며 병력을 성장시킵니다.

**[바로 플레이](https://byh-playground.github.io/budmori-io/)** · [소개 영상](https://byh-playground.github.io/budmori-io/#/showcase) · [BLOOM PLAYGROUND](https://byh-playground.github.io/bloom-world/playground/)

## 주요 특징

- 먹이와 일꾼을 활용한 농장 운영
- 번식·합체로 다양한 병종 육성
- 병종별 역할을 조합하는 자동 군단 전투
- 보스 도전과 농장 성장

## 플레이 방법

농장에서 일꾼과 번식 인원을 관리하고 병력을 키웁니다. 준비한 군단으로 보스에게 도전합니다. 화면을 드래그해 이동하고 휠이나 두 손가락으로 확대·축소합니다.

WebGL을 지원하는 PC·모바일 브라우저에서 싱글 플레이를 제공합니다. 한국어·영어 UI를 지원합니다.

## 로컬 실행

저장소 루트에서 다음 명령을 실행합니다.

```sh
python -m http.server 8000
```

브라우저에서 `http://localhost:8000/`을 엽니다. 로컬 개발 시 원본 HTML과 모듈을 HTTP 서버에서 읽습니다. 개발 검사는 `npm ci` 후 `npm run check`, `npm test`를 사용합니다.

## 관련 문서

- [변경 이력](CHANGELOG.md)
- [병종 수치](docs/unit-stats.md)
- [기능별 구조](docs/feature-architecture.md)
- [언어](docs/i18n.md)
- [개발 지침](AGENTS.md)
- [이전 README 기록](docs/readme-archive.md)
- [공통 개발 규칙](https://github.com/byh-playground/bloom-reference)

## 브라우저 배포 검증

PM-016에 따라 Pages는 GameKit v0.69.13로 브라우저 모듈을 묶고 공통 로더를 삽입한 뒤 배포 파일을 검사합니다. 배포 폴더를 새로 준비한 후 검사에 통과한 결과만 게시합니다. 소스 개발 서버에서는 원본 모듈을 직접 실행할 수 있습니다.

로컬에서는 GameKit의 같은 태그에서 `browser-build.mjs`와 `browser-loader.js`를 `.browser-kit/`에 준비한 뒤 아래 명령을 실행합니다.

```sh
npm install --prefix .browser-kit --ignore-scripts --no-package-lock --no-save esbuild@0.28.2
npm run build:pages
```
