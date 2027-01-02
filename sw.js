const CACHE_NAME = "kiabokka-pwa-v123";
// v123: 도감 플러스 2차 — 구라미·복어·시클리드·코리·로치·플레코·메기 22종 추가(278→300종): guide-data.js 22종 + guide-en-data.js 22종 EN 완역 + 대표 사진 22장(실사 18·AI 4: 게오파거스 홍진주·오렌지베네수엘라코리·팬더 로치·화이트심 L183 플레코) + 우리 어항 스프라이트 22장(256×256 투명 PNG·TANK_SPRITES 22개 추가) + index.html 데이터 쿼리 ?v=123. DB 스키마·Edge Function·data.js·manifest 변경 없음. 새 스프라이트는 런타임 캐시라 ASSETS 그대로, 캐시 이름만 v123으로 올림.
// v122: 도감 플러스 1차 — 소형 군영·라스보라·테트라·레인보우·바브·킬리 18종 추가(260→278종): guide-data.js 18종 + guide-en-data.js 18종 EN 완역 + 대표 사진 18장(실사 16·AI 2: 파스카이레인보우·롬보바브) + 우리 어항 스프라이트 18장(256×256 투명 PNG·TANK_SPRITES 18개 추가) + index.html 데이터 쿼리 ?v=122. DB 스키마·Edge Function·data.js 변경 없음. 새 스프라이트는 런타임 캐시라 ASSETS 그대로, 캐시 이름만 v122로 올림.
// v121: v120 디테일 점검 1~10번 일괄 — ① 도감 상세 .guide-profile 홀수 칸 전체폭(어종 권장 수조·수초 성장 속도·돌 질감) ② 알림 라이트 활성 토·일 대비 4.5:1 ③ 다크 어항 탭 가족 어항 버튼·입력 흰 박스 제거 ④ 레이아웃 빈 안내문 어두운 배지(대비 4.5:1↑) ⑤ 어종 상세 자주 걸리는 병 원문자 이중 번호 제거 ⑥ 레이아웃 모달 sticky 푸터 아래 본문 노출 제거 ⑦ 투여량 계산기 입력 3칸 가운데 정렬 통일 ⑧ 모바일 도구 2열 카드 한 줄 정리(EN 도구 이름·설명 2개 축약) ⑨ PC 도감 4열 카드 제목 균형 줄바꿈 ⑩ 검색창 네이티브 ✕ 숨김. 데이터·DB·Edge Function 변경 없음, 새 정적 자산 없음 → ASSETS 그대로, 캐시 이름만 v121로 올림.
// v119: '오늘의 팁' 로테이션 간격 8초 → 10초(10000ms · 10개 한 바퀴 100초) + 소스 교체(terms-data.js 용어 short 55줄 제거 → guide-data.js diseases 20개 prevention 20줄 추가 = basics points 77 + 질병 예방 20 = 97줄, KO "{병명} 예방" 머리말 · EN guide-en-data.js diseases[id].prevention). 날짜 시드 하루 10개 고정 선택·점 10개·달력 탭에서만 타이머 동작·위치·디자인 유지. DB 스키마·Edge Function·data.js·도감 데이터 변경 없음, 새 정적 자산 없음 → ASSETS 그대로, 캐시 이름만 v119로 올림.
// v118: 달력 탭 세 가지 — ① 빈 날·빈 달 안내 문구 '아래 + 기록하기 버튼으로…' ② 오늘 기록 패널 헤더 줄 오른쪽 접기/펼치기 화살표(기본 펼침, kb:dayCollapsed 기억) ③ 달력 탭 맨 끝 '오늘의 팁' 카드(basics points 77 + terms short 55 = 132줄, 날짜 시드 하루 10개를 8초마다 순환 · EN은 guide-en-data.js). DB 스키마·Edge Function·data.js 변경 없음, 새 정적 자산 없음 → ASSETS 그대로, 캐시 이름만 v118로 올림.
// v117: 다이어리 탭 월 이동 바만 < 2027년 1월 > 알약(pill) 한 그룹으로 가로 정중앙 정렬(KO/EN·라이트/다크). 검색어/필터 활성 시 월 바 숨김(v84) 유지, 달력·리포트 탭 월 이동 바 그대로. DB 스키마·Edge Function·data.js 변경 없음, 새 정적 자산 없음 → ASSETS 그대로, 캐시 이름만 v117로 올림.
// v116: 캐시 갱신 안전장치 — ① install 프리캐시는 cache:"reload" 유지(브라우저 HTTP 캐시 무시하고 새로 받음) ② index.html 의 데이터 스크립트·manifest 에 버전 쿼리(?v=119) ③ fetch 에서 핵심 코드/데이터(index.html·data.js·guide-data.js·guide-en-data.js·plants-data.js·hardscape-data.js·terms-data.js·manifest)는 네트워크 우선 + cache:"no-cache" 재검증(성공 시 현재 캐시 갱신, 오프라인은 ignoreSearch 캐시 폴백) ④ register 에 updateViaCache:"none"(index.html) → 버전 업 시 옛 guide-data.js(261어종·혈앵무 등) 잔존 방지. updatefound 토스트·SKIP_WAITING·오프라인 폴백 흐름 유지. DB 스키마·Edge Function·data.js 변경 없음.
// v113: 도구 탭 '도감 인기 TOP 5' 카드 제거(관련 렌더링·스타일·KO/EN 문구 정리). 최근 계산·내 어항 요약 카드 유지, DB 스키마·Edge Function·data.js 변경 없음, 새 정적 자산 없음 → ASSETS 그대로, 캐시 이름만 v113으로 올림.
// v111: 어항 카드 이름 옆 '직접 N건' 표기를 '기록 N건'으로 변경(EN 숫자만 → 'Records N'). 집계 기준·DB 스키마·Edge Function·data.js 변경 없음, 새 정적 자산 없음 → ASSETS 그대로, 캐시 이름만 v111로 올림.
// v110: '어항별' 탭 이름을 '어항'으로 변경(탭·제목·안내 문구·manifest·용어 설명, EN Tanks→Tank) + 실제 어항 카드에 우리 어항 슬롯·마릿수 연동 표시와 합사체크 바로가기가 없음을 재확인·유지. 내부 해시 라우트(#tanks)·변수명·저장값·DB 스키마·Edge Function·data.js 변경 없음, 새 정적 자산 없음 → ASSETS 그대로, 캐시 이름만 v110으로 올림.
// v105: 투여량 계산기 예시 물양 상태에서는 실제 투여량·방울 수 숫자를 숨기고 경고 카드와 입력 안내를 표시하며 결과 복사를 막음. 프로필·직접 입력 물양에서는 기존 계산·배지 유지. KO/EN·DB 스키마·Edge Function·data.js 변경 없음, 새 정적 자산 없음 → ASSETS 그대로, 캐시 이름만 v105로 올림.
// v103: 가이드 5페이지 안내 문구를 "📌 가이드는 우측 상단[?아이콘]에서 다시 볼 수 있어요."로 교체(KO/EN), 한 줄 유지 위해 안내 글자 크기 소폭 축소. 아이콘 글자 바로 옆·수직 정렬·주황색 유지, DB 스키마·Edge Function·data.js 변경 없음, 새 정적 자산 없음 → ASSETS 그대로, 캐시 이름만 v103으로 올림.
// v100: 처음 시작 가이드 자동 표시 조건 변경 — 이미 쓰던 사람에게도 '다시 보지 않기'를 체크하고 닫기 전까지 자동으로 뜬다. 예전 조용한 완료 기록(kb:welcomeGuideDone)과 구분하기 위해 명시적 체크 전용 새 키(kb:welcomeGuideDontShowV2) 사용, 가족 모드 분리·딥링크 시 이번엔 안 띄우기 유지. 가이드 문구·디자인·? 버튼 위치·KO/EN·DB 스키마·Edge Function·data.js 변경 없음, 새 정적 자산 없음 → ASSETS 그대로, 캐시 이름만 v100으로 올림.
// v98: 처음 시작 가이드 제목·버튼 폰트를 쿠키런체로 교체(본문 고운돋움 유지, 로딩 실패 시 주아·기존 폰트 폴백), 뒤로/다음 버튼 글자 정중앙 정렬, 마지막 시작하기 버튼 안쪽 여백 확대. KO/EN 문구·디자인·DB 스키마·Edge Function·data.js 변경 없음, 새 정적 자산 없음 → ASSETS 그대로, 캐시 이름만 v98로 올림.
// v97: 처음 시작 가이드 확정 문구·고급진 히어로 패널(실제 앱 스프라이트)·STEP 칩·우측 상단 X·첫 페이지 뒤로 없음·다음 버튼/다시 보지 않기 간격 확대 + 상단 우측 눈에 띄는 ? 가이드 다시 보기 버튼. 가이드 스프라이트 5장(neontetra·betta·amazonsword·montecarlo·spiderwood)을 ASSETS에 추가해 첫 실행 오프라인에서도 보이게 함. KO/EN·DB 스키마·Edge Function·data.js 변경 없음.
// v89: 우리 어항 [1][2][3] 슬롯별 적용 레이아웃 분리 — 예전에는 적용 레이아웃이 하나만 저장돼 한 어항에서 레이아웃을 바꾸면 다른 어항도 함께 바뀌던 버그 수정. 새 키 kiabokka_my_tank_layouts_v2에 슬롯별 저장, 예전 단일 레이아웃은 [1]번 어항 것으로 보존해 마이그레이션(예전 키도 [1]번과 동기화 유지). 클라우드 layout_json은 물고기와 같은 규칙으로 [1]번 레이아웃만 동기화, [2]·[3]은 이 기기 전용. KO/EN 화면·DB 스키마·Edge Function·data.js 변경 없음, 새 정적 자산 없음 → ASSETS 그대로, 캐시 이름만 v89로 올림.
// v88: 도구 탭 개인화 대시보드 — 최근 계산(용량·투여량·합사 저장 상태) · 오늘의 돌봄/알림 요약(실제 routines/alarms) · 자주 쓰는 도구(kb:toolUse 실제 클릭 횟수 순) · 도감 인기 TOP 5 바로가기. 데스크톱 2열, 모바일 1열. 가짜 데이터 없음(없으면 안내 문구). KO 원본 데이터·DB 스키마·Edge Function·data.js 변경 없음, 새 정적 자산 없음 → ASSETS 그대로, 캐시 이름만 v88로 올림.
// v87: EN 도감 상세 본문 번역 2차 완료 — 어종 나머지 210 + 수초 105 + 재료 49 + 기초 14 + 용어 55, 전 551개 항목 상세 본문 영어 번역 완료(guide-en-data.js 확장, index.html 오버레이에 rock/wood/substrate/basic/term 버킷 추가, 도감 상단 안내 완료 문구로 갱신). KO 원본 데이터·DB 스키마·Edge Function·data.js 변경 없음, 새 정적 자산 없음 → ASSETS 그대로, 캐시 이름만 v87로 올림.
// v86: ① PC 도구 탭 카드 2×2 크게 + '내 어항 요약' 카드(프로필 규격·실제 물양·30% 환수량·계산기/투여량 연결) ② 어항 카드 1개일 때 '＋ 새 어항 추가' 점선 카드 ③ EN 도감 상세 본문 번역 1차(guide-en-data.js 신규 — 인기 TOP 50 어종 + 질병 20 + 약품 48 상세 본문, TOP 50 외 어종 210 + 수초 105 영어 한 줄 요약, 미번역 상세 안내 한 줄). KO 원본 데이터·DB 스키마·Edge Function·data.js 변경 없음. 새 정적 자산 guide-en-data.js를 ASSETS에 추가.
// v85: 모바일 390×844 달력 인라인 '빠른 기록' 줄의 어항 드롭다운 '모든 어항 ▾' 잘림 수정 — .day-quick flex-wrap: wrap + #tapLogTankSelect min-width 88px·width auto·flex-shrink 0, 모바일 max-width 82px 제한 제거. DB 스키마·Edge Function·데이터 변경 없음, 새 정적 자산 없음 → ASSETS 그대로, 캐시 이름만 v85로 올림.
// v84: ① 다이어리 검색창·필터를 맨 위로, 월 헤더(2027년 1월 < >)는 그 아래로 — 검색어/필터 활성 시 월 헤더 자동 숨김(전체 기간 검색임을 명확히) ② 서비스워커 업데이트 적용(kbApplyUpdate) 강제 리로드 지연 600ms → 2500ms(캐시 교체 전 새로고침으로 같은 버전 토스트가 반복되는 현상 방지). DB 스키마·Edge Function·데이터 변경 없음, 새 정적 자산 없음 → ASSETS 그대로, 캐시 이름만 v84로 올림.
// v83: 루미 카드 마지막 밥·급여 오늘 판별 정확화 — 한 일지에 어항 급여와 루미 상태가 섞여 있어도("엔젤피쉬항 냉짱 급여 루미는 건강함") 루미가 대상인 밥 기록만 인정("루미 밥 잘먹음" · "루미 귀뚜라미 급여" · "루미 슈퍼푸드" · 빠른 기록 루미 급여). DB 스키마·Edge Function·데이터 변경 없음, 새 정적 자산 없음 → ASSETS 그대로, 캐시 이름만 v83으로 올림.
// v82: 우리 어항 첫 방문 기본값 — 모바일(≤760px) 기본 접힘 한 줄 배너 / PC(넓은 화면) 기본 펼침(헤엄치는 미니 어항). 저장값(kb:tankCollapsed) 있으면 그 값 우선, 직접 접거나 펼치면 "1"/"0" 기억. v81의 다이어리+검색 통합·빠른 기록·오늘의 돌봄·EN 모드 등 그대로. DB 스키마·Edge Function·데이터 변경 없음, 새 정적 자산 없음 → ASSETS 그대로, 캐시 이름만 v82로 올림.
// v81: 달력 첫 화면 시원 정리 — ① 다이어리 + 검색 통합(하위 3탭 달력·다이어리·리포트 · 다이어리 안 검색창 한 줄 + 접힌 [필터 ▾] · 옛 #search/switchTab("search")/어항별 기록 모두 보기는 다이어리 보기로 호환) ② 우리 어항 [1][2][3] PC·모바일 첫 방문 기본 접힘 한 줄 배너 ③ 빠른 기록 3버튼을 선택한 날짜 일지 카드 안 초슬림 1줄로 이동 + 오늘의 돌봄은 달력 아래 접힘 카드. DB 스키마·Edge Function·데이터 변경 없음, 새 정적 자산 없음 → ASSETS 그대로, 캐시 이름만 v81로 올림.
// v80: EN 모드 전면 개편(전 도감 551개 항목 영문명 메인 제목 + 한글 이름 보조 부제 · 전 태그/난이도/분류/배지 영문 사전 TAG_EN_MAP · 인기 TOP 50 어종 + 질병 20 + 약품 48 한 줄 영문 요약 · 도감 상단 정직한 한 줄 안내) + 앱 시작 화면 #appSplash(복어·루미 위 / 키아보까 아래 · 약 0.55초 뒤 페이드아웃 · pointer-events:none · prefers-reduced-motion 즉시 생략) + 도구 탭 하단 💡 물생활 도구 활용 팁 카드(어항 프로필 · 합사 체크기 · 도감 TOP 50). DB 스키마·Edge Function·데이터 변경 없음, 새 정적 자산 없음 → ASSETS 그대로, 캐시 이름만 v80으로 올림.
// v79: ① 투여량·용량 계산기 소수점 입력칸을 type=text+inputmode=decimal로 전환(접근성 트리 float32 값 54.70000076293945 제거, 표시·값 "54.7") ② 용량·투여량 계산기 상단 '예시 규격(60×30×36cm) 기준' 안내 배지 + 내 규격·프로필·물양을 넣으면 '내 어항 규격/물양 기준'으로 전환 ③ 도감 24개씩 페이지 나누기(GUIDE_PAGE_SIZE=24 · ‹ 이전·쪽 번호·다음 › + 범위 · 모바일 390은 1/N 컴팩트 · 페이지 넘김 시 도감 상단 스크롤 · 필터 변경 시 1쪽 · 상세에서 뒤로 오면 보던 쪽 유지 · 검색 24개 초과 시 페이징) ④ PC 돌봄 항목 관리 어항 드롭다운 '모든 어항 ▾' 잘림 수정(width auto · min-width 92px). DB 스키마·Edge Function·데이터 변경 없음, 새 정적 자산 없음 → ASSETS 그대로, 캐시 이름만 v79로 올림.
// v78: '어항별' 탭에서 '전체항' 카드 제거(개인·가족 모드 모두 — '전체항'은 어항 이름이 아니라 '모든 어항 공통' 기록, 기존 '전체항' 데이터·경과일 공통 반영·검색 '전체' 조회는 그대로) + 화면 표시 용어 '전체항' → '모든 어항'(EN 'All tanks') 통일(빠른 기록 셀렉트·알림/돌봄 항목 어항 드롭다운·기록 모달 어항 칩·토스트·배지 '(모든 어항 공통)'). 내부 저장값·SQL·Edge Function·데이터 변경 없음, 새 정적 자산 없음 → ASSETS 그대로, 캐시 이름만 v78로 올림.
// v77: 살아있는 미니 어항 3종 업그레이드 — ① 우리 어항 [1][2][3] 슬롯(kb:miniTanks3, [1]은 기존 fish_ids 100% 보존·관리 시트 별명 변경·접힘 배너 [N] 표시) ② 같은 종 여러 마리 담기(최대 15마리 유지 · 도감 카드는 '담김 N' 배지/+1 · 관리 시트는 같은 종 묶음 [-][N][+][×] · 말풍선 빼기는 1마리) ③ 어종별 수심층 유영 getFishSwimZone(top/mid/bottom) + 층 안 레인 균등 분산·가로 위치/속도/박자 스태거링. DB 스키마·Edge Function·데이터 변경 없음, 새 정적 자산 없음 → ASSETS 그대로, 캐시 이름만 v77로 올림.
// v76: 9점 돌파 마감 4+1 — ① 모바일 돌봄 항목 행 2줄 컴팩트(제목 잘림 0) + 검색 placeholder 짧게 ② 모든 모달/시트 Esc 닫기 통일(합사·AI·용량·투여량·어항 프로필·레이아웃·가족 공유·도감·동기화·알림) + 투여량 계산기 부동소수점 정리 ③ 홈 빠른 기록 어항 1탭 전환 셀렉트(kb:lastlogtank 기억) + 모바일 어항별 하단 바 날짜 영역 display:none ④ 수질 GH·KH 추가(9항목·그래프 칩) + 어항 프로필 미설정 placeholder 구분·안내 ⑤ 레이아웃 저장 슬롯 최대 5→3(기존 저장분 보존, 추가만 제한). DB 스키마·Edge Function·데이터 변경 없음, 새 정적 자산 없음 → ASSETS 그대로, 캐시 이름만 v76으로 올림.
// v75: 어종(생물) 상세에서 🛒 구매처 섹션·앵커 칩 제거(수초·돌·유목·바닥재·약품은 유지) + 미니 어항 스프라이트 리뉴얼 9종(노란 알비노 안시 · 붉은 플래티 4종 platy·triangleplaty·waxplaty·mickeyplaty · 소드테일 · 백운산 · 아로와나 · 달마시안 세일핀 몰리). 스프라이트는 런타임 캐시라 ASSETS 그대로, img src에 ?v=75 쿼리로 HTTP 캐시 우회, 캐시 이름만 v75로 올림.
// v73: ① 개인 모드에도 어항 편집 통합(＋ 어항 추가·이름 바꾸기·삭제 → localStorage kb:personalTanks, 기록은 그대로) ② 도감 카드 긴 이름↔[+] 간격 ③ 새 버전 자동 안내 토스트(updatefound→installed→"새 업데이트가 있어요"+새로고침, SKIP_WAITING 메시지) ④ 기록 모달 Esc 닫기 + 합사 체크기 빈 '지우기' 숨김 ⑤ 가로 스크롤 칩 클릭/탭 100% 전달(6px 이상 움직였을 때만 드래그 캡처) ⑥ 홈 달력 1탭 퀵 기록(급여·30% 환수·물보충 + 실행 취소 토스트) + 오늘의 돌봄 접이식 줄(체크→오늘 일지 자동 기록 토글) ⑦ 알림 만들기·돌봄 항목 관리에 어항 선택 드롭다운(kb:alarmTanks·kb:routineTanks) + [메인항] 배지. DB 스키마·Edge Function·데이터 변경 없음. 새 정적 자산 없음 → ASSETS 그대로, 캐시 이름만 v73으로 올림.
// v71: ① 가족 공유 코드·링크 글자 색 #0b3c46 명시(라이트·다크 대비 12:1) ② 모바일 '+ 기록하기' 없는 5개 탭 빈 흰 하단 바 제거 → AI 버튼 단독 플로팅 ③ AI 상담↔무러보까? 즉시 전환(빈 프레임 0·항상 흰 글자 #fff) + AI 입력 placeholder 간결화 ④ 도감 상세 딥링크 해시를 탭 이동·모달 닫기 때 현재 탭 해시로 정리(?family 보존·재열림 차단) ⑤ 앵무새시클리드↔혈앵무 중복 통합(261→260·옛 ID parrot 폴백) + 전체 데이터 배열 중복 전수 정리·'다른 이름' 자기 이름/중복 제거 + 검색 빈 '지우기' 숨김 + 구매처 네이버 링크 로그인 없는 search.naver.com 교체. 새 정적 자산 없음(중복 스프라이트 1개 삭제) → ASSETS 그대로, 캐시 이름만 v71으로 올림.
// v70: 안티그래비티 UX 평가 잔여 6가지 마감 — ① 새 일지 기록 사진 첨부를 한국어 커스텀 버튼 '📷 사진 추가 (여러 장 가능)'으로 교체(브라우저 기본 file input 숨김·선택 장수 표시) ② 가족 공유 문구 범용화 + 리포트 백업 안내를 클라우드 동기화/로컬로 분기 ③ 기록 검색 어항 칩에서 '전체항' 숨김('전체'와 통합, 기존 전체항 데이터·편집 모드 노출 차단) ④ 모바일 도감 헤더 keep-all 줄바꿈·검색 placeholder 간결화·'우리 어항' 접힘 상태 kb:tankCollapsed 기억(모바일 기본 접힘 + 한 줄 컴팩트 배너) ⑤ 넓은 PC(1240px~)는 도크를 본문 밖 오른쪽 여백 세로 배치 + 하단 여백 보강(플로팅 버튼 가림 마감) ⑥ 도구 탭 💧 투여량 계산기(라벨 숫자로 ml·방울 계산, 범용). 새 정적 자산 없음 → ASSETS 그대로, 캐시 이름만 v70으로 올림.
// v69: 뮤즈 평가 잔여 핵심 7가지 — ① '검색' 탭 → '기록 검색' + 0건 시 "도감에서 '○○' 찾기" 바로가기 ② 도감 검색을 '이름·별명 일치' vs 접이식 '관련 설명에 언급된 항목'으로 분리 + 백점병(용어/질병) 중복 제거 ③ 리포트 선택 달 0건 빈 상태 카드(+ 기록하기) ④ 계산기 권장 바닥재 양(L · 8L 소일 포대 수) ⑤ 미니 어항 물고기 클릭 → '구피 · 도감 보기 ›' 이름 말풍선(3초 자동 닫힘) ⑥ 도감 상세 딥링크 #guide/<type>/<id> + 🔗 링크 복사 ⑦ 처음 시작하기 3단계 카드(kb:hideOnboarding). 새 정적 자산 없음 → ASSETS 그대로, 캐시 이름만 v69로 올림.
// v65: 도감 분류 정리(관상어 삭제→담수어 통합 · 빈 기타 삭제 · 인기 TOP 30 추가) + 수초 105종 대표 사진 전수 감사(불일치·비수중·표본·저품질 교체) + 약품·관리제 대폭 확충(11→48종, 질병 20종과 양방향 연결). 새 정적 자산 없음 → ASSETS 그대로, 캐시 이름만 v65로 올림.
// v64: 합사 체크기 전 조합 규칙 판정(good/caution/bad + 근거) + [이 조합 AI에게 물어보기] 프리필 버튼 · 도감 대표 사진 전수 감사(죽은 표본·손/그물·불일치 30종 AI 참고 이미지 교체, 6종 live 사진 스왑). 새 정적 프리캐시 자산 없음 → ASSETS 그대로, 캐시 이름만 v64로 올림.
// v63: 엄마·아빠용 가족 코드 링크(?family=<code>) — 알림 클릭(notificationclick)이 가족 쿼리(?family=<code>&openLog=1&...)를 보존한다.
//      앱이 알려 준 가족 코드를 SW 메타 캐시(KB_META_CACHE)에 기억해 두고, 서버 푸시(./#alarms)처럼 family 가 없는 url 에도 붙여 연다.
//      가족 모드 창과 개인 모드 창이 섞이지 않게, 열려 있는 창 중 family 가 같은 창만 포커스/메시지 대상으로 삼는다.
const KB_META_CACHE = "kiabokka-sw-meta";
const KB_FAMILY_META_URL = "./__kb_family_code__";
function normalizeFamilyCode(v) {
  const s = String(v == null ? "" : v).trim().toLowerCase();
  return /^[a-z0-9][a-z0-9_-]{2,31}$/.test(s) ? s : "";
}
function familyFromUrl(rawUrl) {
  try { return normalizeFamilyCode(new URL(rawUrl, self.registration.scope).searchParams.get("family") || ""); }
  catch (e) { return ""; }
}
async function readStoredFamily() {
  try {
    if (typeof caches === "undefined" || !caches.match) return "";
    const res = await caches.match(new URL(KB_FAMILY_META_URL, self.registration.scope).href);
    if (!res) return "";
    return normalizeFamilyCode(typeof res.text === "function" ? await res.text() : "");
  } catch (e) { return ""; }
}
async function storeFamily(code) {
  const fam = normalizeFamilyCode(code);
  try {
    if (typeof caches === "undefined" || !caches.open) return;
    const cache = await caches.open(KB_META_CACHE);
    const req = new URL(KB_FAMILY_META_URL, self.registration.scope).href;
    if (fam) await cache.put(req, new Response(fam, { headers: { "Content-Type": "text/plain" } }));
    else { try { await cache.delete(req); } catch (e) {} }
  } catch (e) {}
}
// 앱이 가족 모드로 열릴 때 알려 주는 가족 코드를 기억한다 (kiabokka-family-set)
// v73: 새 버전 안내 토스트의 [새로고침]을 누르면 앱이 보내는 SKIP_WAITING — 기다리던 새 워커를 바로 활성화한다
self.addEventListener("message", (event) => {
  const d = event && event.data;
  if (!d) return;
  if (d.type === "SKIP_WAITING") { try { self.skipWaiting(); } catch (e) {} return; }
  if (d.type !== "kiabokka-family-set") return;
  const p = storeFamily(d.family);
  if (event && typeof event.waitUntil === "function") { try { event.waitUntil(p); } catch (e) {} }
});
// v62: 알림 → 기록 연결 — 푸시 알림을 누르면 ?openLog=1&alarmTitle=...&alarmId=... 로 앱을 열어 오늘 기록창을 프리필(앱은 한 번 열고 history.replaceState로 정리). 알림 push data에 title·tag 보관, 알림 행에 '기록' 버튼 + '+ 직접 만들기' 이모지 선택 줄은 index.html 안. 새 정적 자산 없음 → ASSETS 그대로, 캐시 이름만 v62로 올림.
// v61: 알림 탭 단일 통합 — '돌봄 루틴' 카드 + '알림 목록' 카드를 '내 알림' 카드 하나로 합치고(+ 알림 추가 버튼 상단 고정, 켜진 알림 우선 정렬, 켜짐/꺼짐 배지) 돌봄 항목 관리는 기본 접힘 details로, 알림 시트에 '+ 직접 만들기' 추가. DB 스키마·push-tick 변경 없음. 새 정적 자산 없음 → ASSETS 그대로, 캐시 이름만 v61로 올림.
// v60: 커스텀 레이아웃 적용 시 기본 미니 어항의 회색 돌 4개(.tb-stone) 숨김(기포 .tb는 유지) · 원터치 버튼 줄(#quickBar, ✏️ 편집 시트·DEFAULT_QUICKS·placeQuickBar·i18n 포함) 완전 제거. 새 정적 자산 없음 → ASSETS 그대로, 캐시 이름만 v60으로 올림.
// v59: 원터치 버튼 고정 해제(하단 플로팅 → 달력·어항별 탭 상단 흐름 한 줄, 날짜 가림 제거 · 모바일 하단 여백을 도크 높이만큼으로 축소) · 어항별 카드에 '마지막 환수·청소 며칠 전' 배지(직접 기록 우선, 전체항 포함 시 표시, 루미는 급여만, 7일 초과 주황 강조, KO/EN). 새 정적 자산 없음 → ASSETS 그대로, 캐시 이름만 v59로 올림.
// v58: 레이아웃 전환·헤더 슬림화·연도 전환 — 우리 어항 안 🎨 레이아웃 꾸미기 버튼 + 저장 레이아웃 원터치 전환 칩 + 물고기 간편 관리 시트 · 상단 헤더 큰 통계 박스 2개 제거(활동 리포트 제목 옆 총계로 이동) · 리포트 전체 모드 < 2026년 > 연도 전환 · 레이아웃 적용 시 어항 규격 비율 스테이지로 소품 비율 보정 · kiabokka_my_tank layout_json/layout_slots 컬럼 동기화(컬럼 없으면 조용히 로컬 모드). 새 정적 자산 없음 → ASSETS 그대로, 캐시 이름만 v58로 올림.
// v57: UI 디테일 마무리 — 리포트 막대 건수 라벨을 막대 바로 위에 부착(트랙 안 absolute) · 검색 탭 '사진만 보기' 칩을 '전체' 바로 뒤로 이동 · PC 달력/어항별 탭 하단 여백(padding-bottom 96px) · 도감 초야우드 사진을 스튜디오풍 AI 참고 이미지로 교체 · 백운산↔구피 합사 모순 정리(서로 tankMates, 24~25℃ 겹침 설명). 새 정적 자산 없음(기존 cholla.jpg 교체) → ASSETS 그대로, 캐시 이름만 v57로 올림.
// v55: 돌·유목 32종 일러스트 투명 PNG(images/hardscape-sprites/{id}.png) 적용 + 유목 13종 나무형 벡터 폴백 개선.
//      hardscape-sprites 32장은 프리캐시하지 않고 어종 스프라이트·수초 사진·수초 스프라이트처럼 런타임 캐시(cache-first)로 받습니다(첫 설치 가볍게 유지).
// v54: 수초 105종 일러스트 투명 PNG(images/plant-sprites/{id}.png) 적용. plant-sprites 105장은 프리캐시하지 않고
//      어종 스프라이트·수초 사진처럼 런타임 캐시(cache-first)로 받습니다(첫 설치 가볍게 유지).
// v53: 돌·유목·바닥재 도감(hardscape-data.js) + 🎨 어항 레이아웃 꾸미기. hardscape-data.js만 프리캐시,
//      images/hardscape/ 사진 49장은 스프라이트·수초사진처럼 런타임 캐시(cache-first)로 받습니다.
// v52: 도감 도구(합사 체크기·용량/환수량 계산기) 추가 — index.html 안에서만 동작(새 정적 자산 없음) → ASSETS 그대로.
// v51: 수초 도감 105종(plants-data.js) 추가. 수초 사진(images/plants/)은 스프라이트처럼 런타임 캐시(cache-first).
// v50: '우리 어항'(담은 물고기) Supabase 실시간 연동은 앱 index.html 안에서만 동작(새 정적 자산 없음) → ASSETS 그대로.
//      AI 상담↔무러보까? 이름표 정중앙 정렬(CSS)도 index.html 안. 캐시 이름만 v50으로 올림.
// v48: 어종 스프라이트 261장은 절대 ASSETS(프리캐시)에 넣지 않습니다.
// 기본 어항에 들어 있는 2장(guppy·greenpuffer)만 프리캐시하고, 나머지는 아래 fetch 핸들러가
// 첫 요청 때 런타임 캐시에 저장(cache-first)합니다. → 설치 시 다운로드 가볍게 유지
const SPRITE_PATH = "/images/tank-sprites/";
const PLANT_IMG_PATH = "/images/plants/";
const HARD_IMG_PATH = "/images/hardscape/";
const PLANT_SPRITE_PATH = "/images/plant-sprites/";
const HARD_SPRITE_PATH = "/images/hardscape-sprites/";
const ASSETS = [
  "./",
  "./index.html",
  "./data.js",
  "./guide-data.js",
  "./plants-data.js",
  "./hardscape-data.js",
  "./terms-data.js",
  "./guide-en-data.js",
  "./manifest.webmanifest",
  "./lumi.png",
  "./fish.png",
  "./icon-512-r3.png",
  "./icon-192-r3.png",
  "./ai-puffer-icon.png",
  "./images/tank-sprites/guppy.png",
  "./images/tank-sprites/greenpuffer.png",
  "./images/tank-sprites/neontetra.png",
  "./images/tank-sprites/betta.png",
  "./images/plant-sprites/amazonsword.png",
  "./images/plant-sprites/montecarlo.png",
  "./images/hardscape-sprites/spiderwood.png",
  "./fonts/dongle-title.woff2",
  "./fonts/dongle-label.woff2",
  "./fonts/OFL-Dongle.txt"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) =>
      // 설치 시에는 브라우저 HTTP 캐시를 건너뛰고 새 파일을 받는다(버전 올린 직후 옛 파일이 캐시에 남는 것 방지)
      cache.addAll(ASSETS.map((u) => new Request(u, { cache: "reload" })))
    )
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME && k !== KB_META_CACHE).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  // v116: 핵심 데이터 파일(버전 쿼리 ?v=119 로 요청돼도 pathname 으로 판별) — 네트워크 우선 + 재검증
  const isCoreData = url.origin === self.location.origin && /\/(data|guide-data|guide-en-data|plants-data|hardscape-data|terms-data)\.js$/.test(url.pathname);
  const netFirst =
    req.mode === "navigate" ||
    url.pathname.endsWith("manifest.webmanifest") ||
    url.pathname.endsWith("index.html") ||
    url.pathname === "/" ||
    isCoreData;

  // v48: 어종 스프라이트 / v51: 수초 사진 / v53: 돌·유목·바닥재 사진 / v54: 수초 일러스트 PNG / v55: 돌·유목 일러스트 PNG — 캐시 우선(cache-first) + 첫 요청 시 런타임 캐시 저장
  if (url.origin === self.location.origin && (url.pathname.indexOf(SPRITE_PATH) !== -1 || url.pathname.indexOf(PLANT_IMG_PATH) !== -1 || url.pathname.indexOf(HARD_IMG_PATH) !== -1 || url.pathname.indexOf(PLANT_SPRITE_PATH) !== -1 || url.pathname.indexOf(HARD_SPRITE_PATH) !== -1)) {
    event.respondWith(
      caches.open(CACHE_NAME).then((cache) =>
        cache.match(req, { ignoreSearch: true }).then((cached) => {
          if (cached) return cached;
          return fetch(req).then((res) => {
            if (res && res.status === 200) {
              const copy = res.clone();
              cache.put(req, copy);
            }
            return res;
          });
        })
      )
    );
    return;
  }

  if (netFirst) {
    // v116: 데이터·manifest·index.html 도 HTTP 캐시에 묶이지 않도록 cache:"no-cache"로 서버에 매번 재검증한다.
    //       (navigate 요청은 브라우저 기본 fetch 그대로, 그 외 핵심 파일만 재검증 옵션을 준다)
    const isDocNav = req.mode === "navigate";
    let netFetch;
    try { netFetch = isDocNav ? fetch(req) : fetch(req, { cache: "no-cache" }); }
    catch (e) { netFetch = fetch(req); }
    event.respondWith(
      netFetch
        .then((res) => {
          if (res && res.status === 200) {
            const copy = res.clone();
            // v116: 핵심 데이터는 버전 쿼리를 뺀 같은 주소로 저장해 install 프리캐시 항목을 최신본으로 교체한다
            let key = req;
            try { if (isCoreData) key = new URL(url.pathname, url.origin).href; } catch (e) { key = req; }
            caches.open(CACHE_NAME).then((cache) => cache.put(key, copy));
          }
          return res;
        })
        .catch(() =>
          caches.match(req, { ignoreSearch: true }).then((c) =>
            c || (isDocNav || url.pathname.endsWith("index.html") || url.pathname === "/" ? caches.match("./index.html") : Response.error())
          )
        )
    );
    return;
  }

  event.respondWith(
    caches.match(req, { ignoreSearch: true }).then((cached) =>
      cached ||
      fetch(req).then((res) => {
        if (res && res.status === 200 && res.type === "basic") {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
        }
        return res;
      })
    )
  );
});

// ===== v45: Web Push 알림 =====
// push-tick 함수가 보내는 JSON: { title, body, url, tag }
self.addEventListener("push", (event) => {
  let data = {};
  try {
    data = event.data ? event.data.json() : {};
  } catch (e) {
    try { data = { body: event.data ? event.data.text() : "" }; } catch (e2) { data = {}; }
  }
  const title = data.title || "🔔 키아보까 알림";
  const options = {
    body: data.body || "돌봄 루틴 시간이에요! 다 하고 나면 키아보까에 콕 체크해 주세요 🫧",
    icon: "./icon-192-r3.png",
    badge: "./icon-192-r3.png",
    tag: data.tag || "kiabokka-alarm",
    // v62: 알림을 누르면 기록창을 알림 이름으로 프리필할 수 있게 title·tag를 함께 보관
    data: {
      url: data.url || "./#alarms",
      title: data.title || "",
      tag: data.tag || "kiabokka-alarm"
    },
    vibrate: [80, 40, 80]
  };
  event.waitUntil(self.registration.showNotification(title, options));
});

// v62: 푸시 알림 payload의 tag(kiabokka-<알림id>-<YYYY-MM-DD-HH-MM>)에서 알림 id를 꺼낸다
function alarmIdFromTag(tag) {
  const m = /^kiabokka-(.+?)-\d{4}-\d{2}-\d{2}-\d{2}-\d{2}$/.exec(String(tag || ""));
  return m ? m[1] : "";
}

// v62: 알림 제목(예: "🦎 루미 밥 주기")을 기록창 프리필에 쓸 수 있게 꺼낸다. 테스트 알림은 제외
function alarmTitleFromNotification(notification) {
  const nd = (notification && notification.data) || {};
  const tag = String((notification && notification.tag) || nd.tag || "");
  if (tag === "kiabokka-test" || tag.indexOf("kiabokka-test-") === 0) return "";
  return String(nd.title || (notification && notification.title) || "").trim();
}

// v62: 클릭 시 열 주소 — 알림이면 기존 url(#alarms 등)을 유지한 채 ?openLog=1&alarmTitle=...&alarmId=... 를 붙인다
// v63: 가족 모드면 ?family=<code> 도 함께 보존·부착한다 (familyCode 인자 또는 url 에 이미 있던 값)
function buildNotificationClickUrl(rawUrl, notification, familyCode) {
  let u;
  try {
    u = new URL(rawUrl || "./#alarms", self.registration.scope);
  } catch (e) {
    u = new URL("./#alarms", self.registration.scope);
  }
  const fam = normalizeFamilyCode(familyCode) || familyFromUrl(u.href);
  if (fam) u.searchParams.set("family", fam);
  const nd = (notification && notification.data) || {};
  const title = alarmTitleFromNotification(notification);
  if (title) {
    u.searchParams.set("openLog", "1");
    u.searchParams.set("alarmTitle", title);
    const aid = alarmIdFromTag(nd.tag || (notification && notification.tag) || "");
    if (aid) u.searchParams.set("alarmId", aid);
  }
  if (!u.hash) u.hash = "#alarms";
  return u.href;
}

// 알림을 누르면 키아보까 창을 열거나 포커스하고, 알림 탭(#alarms) + 오늘 기록창(?openLog=1)으로 이어 준다
self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  const notification = event.notification || {};
  const nd = notification.data || {};
  const rawUrl = nd.url || "./#alarms";
  const alarmTitle = alarmTitleFromNotification(notification);
  const alarmId = alarmIdFromTag(nd.tag || notification.tag || "");
  event.waitUntil((async () => {
    // v63: 앱이 기억해 둔 가족 코드(있으면)를 클릭 URL 에 붙여 가족 모드로 연다
    let storedFamily = "";
    try { storedFamily = await readStoredFamily(); } catch (e) { storedFamily = ""; }
    const targetUrl = buildNotificationClickUrl(rawUrl, notification, storedFamily);
    const wantsLog = targetUrl.indexOf("openLog=1") !== -1;
    const fam = familyFromUrl(targetUrl);
    const clientList = await clients.matchAll({ type: "window", includeUncontrolled: true });
    for (const client of clientList) {
      if (!client.url || client.url.indexOf(self.registration.scope) !== 0) continue;
      // v63: 가족 모드 창과 개인 모드 창이 섞이지 않게 같은 family 인 창만 대상으로 삼는다
      if (familyFromUrl(client.url) !== fam) continue;
      try { await client.focus(); } catch (e) {}
      // v62: 이미 열려 있으면 새로고침 대신 페이지에 기록창을 바로 열라고 알린다
      if (wantsLog) {
        try { client.postMessage({ type: "kiabokka-open-log", alarmTitle, alarmId, url: targetUrl }); return; } catch (e) {}
      }
      if (client.url === targetUrl) return;
      // 이미 알림 탭(#alarms)이 열려 있으면 새로고침하지 않고 그대로 포커스만
      if (targetUrl.indexOf("#alarms") !== -1 && client.url.indexOf("#alarms") !== -1) return;
      if ("navigate" in client) {
        try { await client.navigate(targetUrl); return; } catch (e) {}
      }
      try { client.postMessage({ type: "kiabokka-open-alarms", url: targetUrl }); } catch (e) {}
      return;
    }
    await clients.openWindow(targetUrl);
  })());
});
