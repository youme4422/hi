# 死了么

`死了么`는 주문 상태 확인을 위한 웹앱 + Node.js 정적 서버 기반의 초기 프로젝트입니다.

## 대상 플랫폼
- **웹앱(프론트엔드) + 백엔드 포함 풀스택(정적 파일 서빙 서버)**
- 스택: **Vanilla JavaScript + Node.js HTTP 서버**

## 실행 방법

### 1) 개발 실행
```bash
npm run dev
```
- 기본 포트: `4173`
- 접속 주소: `http://localhost:4173`

### 2) 빌드
```bash
npm run build
```
- `src/`의 정적 자산을 `dist/`로 복사합니다.

### 3) 시작(프로덕션 유사)
```bash
npm run start
```

## 최소 검증 명령
```bash
npm run lint
npm run build
npm run dev
```

## 폴더 구조
```text
.
├── .github/
│   └── ISSUE_TEMPLATE/
│       ├── notification-feature.md
│       ├── order-list-feature.md
│       └── status-tracking-feature.md
├── scripts/
│   ├── build.js
│   └── lint.js
├── src/
│   ├── index.html
│   ├── main.js
│   └── styles.css
├── server.js
├── package.json
└── README.md
```

## 기본 화면 구성
- 앱 타이틀: `死了么`
- 주요 액션 버튼: `상태 갱신`
- 상태 표시 영역: `현재 상태: ...`
