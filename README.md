# S&R Lab — Publications

Stress & Resilience Lab (Dong-eui University College of Korean Medicine) 논문 목록 웹앱입니다.
Google Sites `Researches` 페이지(<https://sites.google.com/view/snr-lab/researches>)에 임베드되어 있습니다.

- 라이브: <https://beanalogue-kwon.github.io/snr-publications/>
- 임베드: <https://beanalogue-kwon.github.io/snr-publications/?embed=1>

## 구조

| 파일 | 역할 |
| --- | --- |
| `index.html` | 정적 앱 전체(스타일·로직 포함). 관리자 기능만 Apps Script JSON API 호출 |
| `papers.json` | 시트 스냅샷(초기 로딩용). 시트를 읽기 전에도 즉시 렌더링 |

## 기능

- **주제(`tags`)·연구 형식(`study_type`) 필터**: 접기/펼치기 패널. `?embed=1`에서도 접힌 상태로 사용 가능
- **색인·역할 필터**, 연도 칩, 검색(초록 본문 포함), 정렬
- **초록 보기**: 카드의 `초록 보기 ▾` / 리스트 행 클릭으로 펼침 (초록 보유 218편)
- **카드 / 리스트 보기 전환**: 선택은 브라우저에 기억됨 (리스트는 연도·제목·저널·DOI 1~2줄)
- **▶ 1분 해설**: `youtube_ko`·`youtube_en`이 있는 논문에 표시. 9:16 세로 플레이어 모달 + 한/영 탭
- **🎬 영상 있음** 토글: 영상이 있는 논문만 모아보기

## 데이터 흐름

1. 페이지를 열면 같은 저장소의 `papers.json`을 먼저 읽어 즉시 목록을 그립니다.
2. 이어서 구글 시트 `SNR_Publications_DB`(`Publications` 탭)의 공개 CSV 내보내기(`/export?format=csv&gid=0`)를
   `fetch(..., { credentials: 'omit' })`로 읽어, 시트 내용이 달라졌으면 화면을 갱신합니다.
   → 매주 월요일 Apps Script 자동 수집분과 관리자가 시트에 직접 추가한 논문이 새로 배포하지 않아도 반영됩니다.

시트: `188NBAZY8oi-YnIA4gEXbbqdL1GH4oD7i4T6HU3rSa_w` (소유: beanalogue.snrlab@gmail.com, 링크가 있는 모든 사용자 읽기 가능)

시트 컬럼: `id, year, title, authors, journal, citation, doi, url, index_type, tags, role, source,
created_at, volume, issue, pages, abstract, study_type, youtube_ko, youtube_en, shorts_status`

## 관리자 (단독 URL 전용)

앱 하단 `⚙ 관리자` → 모달에서 관리자 키(`ADMIN_KEY`)를 통과하면 **관리자 모드**가 켜집니다(탭 세션 유지).

- **논문 추가**: 제목·저자·저널·색인·역할·DOI·권/호/쪽·태그·초록 → 시트에 추가 후 화면 갱신
- **🎬 쇼츠 요청**: 각 논문 카드/리스트에서 요청 상태(`shorts_status`)를 `요청`/빈 값으로 토글
  (이미 `youtube_ko`·`youtube_en` 영상이 있는 논문에는 표시되지 않음)
- 공개 방문자와 임베드 화면(`?embed=1`)에는 관리자 요소가 전혀 보이지 않습니다.

호출 엔드포인트(Apps Script `SNR_Publications` 웹앱, 버전 8 · 배포 ID 유지):

| action | 파라미터 | 동작 |
| --- | --- | --- |
| `addPaper` | `key, year, title, authors, journal, doi, index_type, role, tags, volume, issue, pages, abstract, study_type` | 시트에 논문 1편 추가 |
| `checkKey` | `key` | 관리자 키 검증 |
| `requestShorts` | `key, id, value` | `shorts_status`를 `요청`/빈 값으로 전환 |

응답은 JSON(`?callback=`을 붙이면 JSONP). CORS가 막히는 환경에서는 앱이 자동으로 JSONP로 재시도합니다.

## 메모

- 정적 페이지로 옮긴 이유: Apps Script `/exec`를 iframe에 넣으면 구글 계정이 여러 개 로그인된
  브라우저에서 `Google Drive — 현재 파일을 열 수 없습니다` 오류가 나는 다중 로그인 쿠키 충돌 때문입니다.
- `papers.json`은 시트 전체를 그대로 미러링합니다. 시트를 직접 수정한 뒤 즉시 반영하고 싶으면
  이 파일을 다시 덤프해 커밋하면 됩니다(선택 사항).
