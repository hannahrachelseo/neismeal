<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# NEIS 학교 급식 조회 웹앱

구글 AI 스튜디오에서 제작한 NEIS school meal information tracker 웹앱입니다.

## 기능

- 전국 학교의 급식 정보 조회
- 특정 기간의 급식 메뉴 검색
- 교육청별 학교 검색

## 로컬 실행

**필수 요구사항:** Node.js 18 이상

1. 의존성 설치:
   ```bash
   npm install
   ```

2. `.env.local` 파일에 Gemini API Key 설정:
   ```bash
   GEMINI_API_KEY=your_gemini_api_key_here
   ```

3. 개발 서버 실행:
   ```bash
   npm run dev
   ```

4. 브라우저에서 `http://localhost:3000`으로 접속

## Netlify로 배포하기

### 1단계: GitHub에 리포지토리 푸시

```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/your-username/neis-school-meal-tracker
git push -u origin main
```

### 2단계: Netlify에 연결

1. [Netlify](https://netlify.com)에 접속하고 GitHub 계정으로 로그인
2. "Add new site" → "Import an existing project" 선택
3. GitHub 리포지토리에서 `neis-school-meal-tracker` 선택
4. 빌드 설정 확인:
   - Build command: `npm run build`
   - Publish directory: `dist`

### 3단계: 환경 변수 설정

1. Netlify 대시보드에서 "Site settings" → "Environment" 클릭
2. "Add a variable" 클릭
3. 다음 변수 추가:
   - **Key:** `GEMINI_API_KEY`
   - **Value:** your Gemini API key
4. Save 후 자동으로 재배포됨

### 4단계: 배포 확인

배포가 완료되면 Netlify에서 제공하는 URL로 접속하여 웹앱 사용

## 프로젝트 구조

```
├── components/           # React 컴포넌트
│   ├── Header.tsx
│   ├── SearchForm.tsx
│   └── MealCard.tsx
├── services/            # API 서비스
│   └── neisService.ts
├── App.tsx              # 메인 앱 컴포넌트
├── index.tsx            # 진입점
├── constants.ts         # 상수
├── types.ts             # TypeScript 타입 정의
├── vite.config.ts       # Vite 설정
├── tsconfig.json        # TypeScript 설정
├── netlify.toml         # Netlify 설정
└── .env.local           # 로컬 환경 변수
```

## 기술 스택

- **Frontend:** React 19
- **Build Tool:** Vite 6
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **API:** NEIS Open API (한국교육과정평가원)

## 주의사항

- NEIS API Key는 공개하지 마세요 (`.env.local`에만 저장)
- Netlify 배포 시 환경 변수는 반드시 Netlify 대시보드에서 설정하세요
- 프로덕션 환경에서는 .env.local 파일이 필요하지 않습니다
