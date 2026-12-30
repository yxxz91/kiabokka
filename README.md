# 키아보까 (Kiabokka) 웹앱(PWA) 배포 안내

이 폴더의 파일들을 **GitHub Pages**, **Netlify**, 또는 **Cloudflare Pages** 같은 무료 정적 호스팅에 올리면, 피클 앱 없이도 **PC·모바일 브라우저에서 무설치 앱처럼** 바로 실행할 수 있어요.

## 포함된 파일
- `index.html`: 메인 웹앱 (달력/다이어리 전환, 어항별 상태, 검색, 리포트, KO/EN 전환, 귀여운 마스코트, 인라인 SVG 아이콘 포함)
- `data.js`: 2026년 2월~12월 엑셀 기록 574건 + 12/22 어항 청소 내역(총 575건)
- `manifest.webmanifest`: 휴대폰 홈 화면 추가용 웹앱 설정
- `sw.js`: 오프라인 실행 캐시 서비스워커
- `icon.svg`: 키아보까 마스코트 아이콘

## 1) 가장 쉬운 무료 배포 (Netlify Drop — 1분)
1. PC 브라우저에서 https://app.netlify.com/drop 접속 (무료 가입)
2. 이 폴더(`kiabokka-pwa`)를 통째로 끌어다 놓기
3. 바로 `https://xxxx.netlify.app` 전용 주소가 생겨요!

## 2) GitHub Pages로 무료 배포
1. GitHub에서 새 저장소(예: `kiabokka`) 만들기
2. 이 폴더의 파일 5개를 업로드
3. 저장소 `Settings` → `Pages` → `Deploy from a branch` → `main` 선택 후 저장
4. `https://<아이디>.github.io/kiabokka/` 주소로 접속 가능!

## 3) 휴대폰에 앱처럼 추가하기
- **Android (Chrome)**: 주소 열기 → 오른쪽 위 `⋮` → `홈 화면에 추가` (또는 `앱 설치`)
- **iPhone (Safari)**: 주소 열기 → 하단 `공유` → `홈 화면에 추가`

## 4) PC ↔ 모바일 자동 연동 안내
- 기본 상태에서는 각 기기 브라우저의 `localStorage`에 저장돼요 (다른 기기와 **자동 연동은 되지 않음**).
- PC와 모바일에서 실시간으로 **자동 연동**되게 하려면, 무료 **Supabase** 프로젝트를 만든 뒤 아래 SQL로 테이블 1개를 만들고 `index.html`에 프로젝트 URL과 anon key만 연결하면 돼요:

```sql
create table kiabokka_records (
  id text primary key,
  date text not null,
  text text not null,
  tanks jsonb default '[]'::jsonb,
  cats jsonb default '[]'::jsonb,
  deleted boolean default false,
  updated_at timestamptz default now()
);
```

Supabase 프로젝트를 만들어 주시면 URL/연결 부분까지 제가 이어서 완성해 드릴게요!
