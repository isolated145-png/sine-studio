# SINE STUDIO 풀스택 홈페이지 (모듈형 프론트엔드 + SQLite DB 백엔드)

바로 코드를 수정할 수 있도록 HTML / CSS / JS를 분리하고, 백엔드에 **SQLite 데이터베이스(`data/sine_studio.sqlite`)**를 연동해 포트폴리오 관리와 고객 DB(문의·이메일 리드·방문 통계) 수집까지 한 번에 해결할 수 있도록 구성한 프로젝트입니다.

## 폴더 구조 (바로 수정할 위치)
- `public/index.html` — 페이지 구조 및 텍스트
- `public/styles.css` — 애플 스타일 폰트·컬러·여백 스타일
- `public/app.js` — 인터랙션 및 백엔드 API 연동 코드
- `public/images/` — 시니 마스코트 및 기본 스틸컷 이미지
- `server.js` — Express API 서버 + SQLite DB(`works`, `inquiries`, `leads`, `page_events`, `site_settings`)
- `data/sine_studio.sqlite` — 서버 실행 시 자동 생성되는 실제 SQLite DB 파일
- `uploads/` — 관리자 페이지에서 업로드한 포트폴리오 이미지 저장 폴더

## 실행 방법 (3분 완료)
```bash
npm install
cp .env.example .env
npm start
```
실행 후 `http://localhost:3000` 에 접속하세요. 개발 중 코드 수정 시 자동 재시작하려면 `npm run dev`를 사용합니다.

## 관리자 페이지 & DB 수집 기능
홈페이지 맨 아래 푸터의 **관리자** 버튼 클릭 (기본 비밀번호: `sine2026`, `.env`에서 변경 가능)
1. **대시보드 & 리드 DB**: 페이지 조회수, 포트폴리오 클릭수, 접수 문의, 회사소개서 요청 이메일 리드를 확인하고 **엑셀용 CSV 파일**로 다운로드할 수 있습니다.
2. **포트폴리오 관리**: 새 작품 추가(이미지 파일 직접 업로드), 기존 작품 수정·삭제가 즉시 반영됩니다.
3. **문의(CRM) 관리**: 예산·일정·마케팅 동의 여부를 포함한 고객 문의를 확인하고, 상태(`신규` / `상담중` / `완료`)와 내부 메모를 저장하거나 CSV로 내보낼 수 있습니다.
4. **사이트 문구 바로 수정**: 코드를 열지 않고도 히어로 제목·부제·스튜디오 주소·이메일·운영시간을 즉시 변경할 수 있습니다.
