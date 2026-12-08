# S&R Lab — Publications (이전 주소 · 리다이렉트)

Stress & Resilience Lab (동의대학교 한의과대학) 논문 목록 웹앱은 **<https://papers.beanalogue.com/>** 으로 이전했습니다.

- **새 주소(현재 운영)**: <https://papers.beanalogue.com/> — 241편, 2026-12-07 갱신
- **이 저장소(이전 주소)**: <https://beanalogue-kwon.github.io/snr-publications/>
  → 접속하면 새 주소로 **자동 리다이렉트**합니다(`?embed=1` 같은 쿼리와 `#해시`도 그대로 넘깁니다).

## 지금 이 저장소에 있는 것

| 파일 | 역할 |
| --- | --- |
| `index.html` | 새 주소로 즉시 이동하는 안내·리다이렉트 페이지 (`meta refresh` + `location.replace` + `canonical` + 안내 링크) |
| `sw.js` | 이전 PWA가 남긴 서비스 워커·캐시를 지우는 **킬 스위치** (설치 즉시 캐시 삭제·등록 해제) |
| `papers.json` | 구 앱이 쓰던 데이터 스냅샷(236편, `updatedAt` 2026-12-01 02:40). 기록 보존용 |
| `icon-*.png`, `manifest.webmanifest` | 구 PWA 자산(설치해 둔 기기 호환용, 그대로 보존) |

## 구 앱을 되살려야 할 때

구 앱 원본(`index.html`, 236편)은 **커밋 `6ada63d`(2026-12-01)** 에 그대로 남아 있습니다.

```bash
git checkout 6ada63d -- index.html sw.js   # 구 앱·서비스 워커 복원
```

데이터 원천은 그대로 살아 있습니다 — 구글 시트 `SNR_Publications_DB`(`188NBAZY8oi-YnIA4gEXbbqdL1GH4oD7i4T6HU3rSa_w`).
다만 새 앱(<https://papers.beanalogue.com/>)이 같은 시트를 읽으므로, 평소에는 이 주소를 쓸 이유가 없습니다.

## 외부 임베드

- 옛 구글 사이트 `https://sites.google.com/view/snr-lab/researches` 가 아직 살아 있고 이 주소를 `?embed=1`로 iframe 임베드하고 있습니다.
  리다이렉트가 쿼리를 그대로 넘기므로, 그 페이지를 열면 iframe 안에서 새 앱의 `?embed=1` 화면이 뜹니다.
- 랩 공식 사이트(<https://beanalogue.com/>)는 이미 `papers.beanalogue.com`을 직접 링크합니다.
