# Netlify 배포 가이드

이 가이드는 NEIS 급식 조회 웹앱을 Netlify를 통해 배포하는 **완전한 단계별 지침**입니다.

---

## 📋 배포 전 체크리스트

- [ ] Node.js 18.0.0 이상 설치
- [ ] GitHub 계정 보유
- [ ] Gemini API Key 준비 (Google AI Studio에서 복사)
- [ ] .env.local 파일에 API Key 설정 확인

---

## 🚀 배포 단계

### 단계 1: 로컬에서 빌드 테스트

프로덕션 빌드가 제대로 작동하는지 확인하세요.

```bash
# 의존성 설치
npm install

# 프로덕션 빌드
npm run build

# 빌드된 파일 미리보기 (선택사항)
npm run preview
```

**성공 시:** `dist` 폴더가 생성되고 오류가 없어야 합니다.

---

### 단계 2: Git 리포지토리 초기화

```bash
# Git 초기화
git init

# 모든 파일 스테이징
git add .

# 첫 번째 커밋
git commit -m "Initial commit: NEIS school meal tracker app"

# 리모트 리포지토리 추가 (your-username 수정)
git remote add origin https://github.com/your-username/neis-school-meal-tracker

# main 브랜치로 푸시
git push -u origin main
```

**주의:** GitHub에서 리포지토리를 미리 생성해야 합니다.

---

### 단계 3: Netlify 계정 생성 및 연결

1. **Netlify 방문:** https://netlify.com

2. **가입:**
   - "Sign up" 클릭
   - "Continue with GitHub" 선택
   - GitHub 권한 승인

3. **연결 완료 후 대시보드에서:**
   - "Add new site" → "Import an existing project" 클릭
   - GitHub 리포지토리 선택안내:
     - 리포지토리: `neis-school-meal-tracker`
     - 브랜치: `main`

---

### 단계 4: 빌드 설정 확인

Netlify가 자동으로 감지하지만, 다음을 확인하세요:

**빌드 설정:**
```
Build command: npm run build
Publish directory: dist
Node version: 20
```

이미 `netlify.toml` 파일이 설정되어 있어서 자동으로 적용됩니다.

---

### 단계 5: 환경 변수 설정 ⚠️ **중요**

이 단계를 건너뛰면 앱이 작동하지 않습니다!

1. **Netlify 대시보드 접속**
2. **사이트 선택** → **Site settings**
3. **Build & deploy** → **Environment** 클릭
4. **"Add a variable" 버튼 클릭**

**변수 설정:**

| Key | Value |
|-----|-------|
| `GEMINI_API_KEY` | Google AI Studio에서 복사한 API Key |

**저장(Save) 클릭**

---

### 단계 6: 자동 재배포

Netlify는 환경 변수 저장 후 자동으로 재배포합니다.

**배포 상태 확인:**
1. **Netlify 대시보드** → **Deploys** 탭
2. 최신 배포 항목에서 상태 확인:
   - 🟢 Published: 배포 성공
   - 🟡 Building: 빌드 중
   - 🔴 Failed: 배포 실패

**배포 실패 시:**
- 배포 항목 클릭
- "Deploy log" 확인하여 오류 메시지 확인

---

### 단계 7: 배포된 웹앱 접속

배포가 성공하면:

```
https://your-site-name.netlify.app
```

**사이트 주소 변경:**
1. **Site settings** → **General**
2. **Site details** → **Change site name**
3. 원하는 이름 입력 (예: `neis-meal-tracker`)
4. 저장

---

## 🔄 이후 업데이트

코드를 수정한 후 배포하려면:

```bash
# 코드 수정 후
git add .
git commit -m "Update: 설명"
git push origin main
```

Netlify는 GitHub에 푸시될 때마다 **자동으로 재빌드 및 재배포**합니다.

---

## ❌ 문제 해결

### 문제: 배포는 성공했으나 앱이 작동하지 않음

**원인:** 환경 변수 미설정
**해결:**
1. Netlify 대시보드 → Site settings → Environment
2. `GEMINI_API_KEY` 올바르게 설정 확인
3. 재배포 (Deploys → Trigger deploy)

### 문제: 페이지 새로고침 시 404 에러

**원인:** SPA 라우팅 미설정
**해결:** 이미 `netlify.toml`과 `_redirects`에 설정되어 있습니다. 배포 시간 기다린 후 다시 시도하세요.

### 문제: npm run build 실패

**대처:**
```bash
# node_modules 삭제 후 재설치
rm -r node_modules
npm install

# 다시 빌드
npm run build
```

---

## 📱 모바일 접속 테스트

배포 후 모바일 기기에서:
```
https://your-site-name.netlify.app
```

브라우저로 접속하여 정상 작동 확인

---

## 🎯 배포 완료 체크리스트

- [ ] GitHub 리포지토리 생성 및 푸시 완료
- [ ] Netlify 계정 생성 및 GitHub 연결 완료
- [ ] 프로젝트 임포트 완료
- [ ] 환경 변수(GEMINI_API_KEY) 설정 완료
- [ ] 배포 성공(🟢 Published) 확인
- [ ] 웹 주소로 접속하여 앱 정상 작동 확인
- [ ] 모바일에서도 테스트 완료

---

## 📞 추가 도움

- **Netlify 문서:** https://docs.netlify.com
- **React + Vite 배포:** https://vitejs.dev/guide/static-deploy.html
- **NEIS API:** https://open.neis.go.kr

---

**축하합니다! 🎉 NEIS 급식 조회 웹앱을 Netlify에 성공적으로 배포했습니다!**
