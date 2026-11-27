# S&R Lab — Publications

Stress & Resilience Lab (Dong-eui University College of Korean Medicine) 논문 목록 웹앱입니다.
Google Sites `Researches` 페이지(<https://sites.google.com/view/snr-lab/researches>)에 임베드되어 있습니다.

- 라이브: <https://beanalogue-kwon.github.io/snr-publications/>
- 임베드: <https://beanalogue-kwon.github.io/snr-publications/?embed=1>

## 구조

| 파일 | 역할 |
| --- | --- |
| `index.html` | 정적 앱 전체(스타일·로직 포함). Google Apps Script 호출 없음 |
| `papers.json` | 시트 스냅샷(초기 로딩용). 시트를 읽기 전에도 즉시 렌더링 |

## 데이터 흐름

1. 페이지를 열면 같은 저장소의 `papers.json`을 먼저 읽어 즉시 목록을 그립니다.
2. 이어서 구글 시트 `SNR_Publications_DB`(`Publications` 탭)의 공개 CSV 내보내기(`/export?format=csv&gid=0`)를
   `fetch(..., { credentials: 'omit' })`로 읽어, 시트 내용이 달라졌으면 화면을 갱신합니다.
   → 매주 월요일 Apps Script 자동 수집분과 관리자가 시트에 직접 추가한 논문이 새로 배포하지 않아도 반영됩니다.

시트: `188NBAZY8oi-YnIA4gEXbbqdL1GH4oD7i4T6HU3rSa_w` (소유: beanalogue.snrlab@gmail.com, 링크가 있는 모든 사용자 읽기 가능)

## 관리자: 논문 직접 추가

앱 하단 `⚙ 관리자 논문 추가` 링크가 기존 Apps Script 웹앱의 관리자 모달을 엽니다
(비밀번호 입력 → 시트에 저장). 임베드 모드(`?embed=1`)에서는 푸터가 숨겨져 보이지 않습니다.

## 메모

- 정적 페이지로 옮긴 이유: Apps Script `/exec`를 iframe에 넣으면 구글 계정이 여러 개 로그인된
  브라우저에서 `Google Drive — 현재 파일을 열 수 없습니다` 오류가 나는 다중 로그인 쿠키 충돌 때문입니다.
- `papers.json`은 시트 전체를 그대로 미러링합니다. 시트를 직접 수정한 뒤 즉시 반영하고 싶으면
  이 파일을 다시 덤프해 커밋하면 됩니다(선택 사항).
