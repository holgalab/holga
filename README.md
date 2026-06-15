# 홀가분연구소 홈페이지

지역문제해결을 위한 교육·컨설팅·워크숍·연구를 소개하는 홀가분연구소의 공식 홈페이지입니다.
빌드 도구 없이 동작하는 **순수 정적 사이트**로, GitHub Pages에 바로 게시됩니다.

---

## 폴더 구조

```
index.html              홈
about.html              소개 (회사·대표·협력 파트너)
services.html           사업영역 (교육·워크숍 / 컨설팅 / 연구·프로젝트)
portfolio.html          포트폴리오 목록 (카테고리 필터)
portfolio-detail.html   사례 상세 템플릿 (복사해서 사례별로 사용)
contact.html            문의하기 (폼 + 연락처)
assets/css/style.css    디자인 시스템 (색상·폰트·여백을 맨 위 변수에서 관리)
assets/js/main.js       메뉴 토글·필터·폼 동작
assets/img/uploads/     로고·공유 이미지·프로필·사례 이미지 폴더
sitemap.xml, robots.txt SEO 기본 파일
hand-off.md             인수인계 문서 (꼭 먼저 읽어주세요)
기획서.md               기획 배경·구성 정리
```

---

## 로컬에서 미리 보기

별도 설치 없이 `index.html`을 브라우저로 열면 됩니다. (또는 아래 명령으로 간이 서버 실행)

```bash
python3 -m http.server 8000
# 브라우저에서 http://localhost:8000 접속
```

---

## 자주 하는 수정

### 1. 글자(카피) 바꾸기
각 `.html` 파일의 제목, 본문, 카드 문구를 바꾸면 사이트에 바로 반영됩니다. 공통 헤더·푸터 정보는 모든 페이지에서 같은 값으로 맞춰 주세요.

### 2. 색·폰트 바꾸기
`assets/css/style.css` 맨 위 `:root { ... }` 안의 값만 바꾸면 사이트 전체에 반영됩니다.

```css
--navy: #003A6A;   /* 진한 남색 */
--blue: #0086C5;   /* 메인 블루(포인트) */
```

### 3. 이미지 바꾸기
1. `assets/img/uploads/` 폴더에 이미지를 올립니다. 권장 파일명·사이즈는 그 폴더의 `.gitkeep`을 참고하세요.
2. HTML의 이미지 경로를 새 파일명으로 바꿉니다.
   ```html
   <img class="media media--wide" src="assets/img/uploads/case-01.svg" alt="주민참여예산 교육 사례" />
   ```
   실제 사진을 넣을 때는 다음처럼 바꿉니다.
   ```html
   <img class="media media--wide" src="assets/img/uploads/case-01.jpg" alt="주민참여예산 워크숍 현장" />
   ```

### 4. 포트폴리오 사례 추가
`portfolio.html`에서 `<a class="card" data-category="edu" ...>` 한 덩어리를 복사해
`data-category`(edu / consulting / research)와 내용을 바꿔 붙여넣으세요.

### 5. 문의 폼 연결
`contact.html`의 `https://formspree.io/f/FORM_ID`에서 `FORM_ID`를 Formspree가 발급한 실제 값으로 바꾸면 이메일 접수가 시작됩니다.

---

## GitHub Pages 게시 방법

1. 변경 사항을 커밋·푸시합니다.
2. GitHub 저장소 → **Settings → Pages** 로 이동합니다.
3. **Source: Deploy from a branch** 선택 → 게시할 브랜치와 `/ (root)` 폴더 지정 → Save.
4. 잠시 후 표시되는 `https://<사용자명>.github.io/holga/` 주소에서 사이트를 확인합니다.
5. (이후) 가비아에서 `www.holga.co.kr` 도메인을 GitHub Pages에 연결합니다. → 자세한 절차는 `hand-off.md` 참고.

> 비개발자라면 **`hand-off.md` 의 "Codex와 함께 수정하기"** 흐름을 따르는 것을 권장합니다.
