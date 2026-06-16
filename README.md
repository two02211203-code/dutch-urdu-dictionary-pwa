# Dutch Urdu Dictionary PWA

파키스탄 사용자가 네덜란드어를 배울 때 사용할 수 있는 설치형 모바일 웹 사전입니다. Dutch 단어를 검색하면 English, Urdu, Roman Urdu 뜻과 예문을 보여주며, Web Speech API로 Dutch 단어와 문장을 들을 수 있습니다.

## 주요 기능

- Android/iPhone 모바일 브라우저 지원
- 홈 화면 설치 가능한 PWA
- 최초 접속 후 오프라인 실행 가능
- 서버 없이 정적 파일로 배포 가능
- Dutch 단어 검색
- English / Urdu / Roman Urdu 뜻 표시
- Dutch / English / Urdu 예문 표시
- Dutch 단어와 예문 발음 듣기
- 즐겨찾기 저장
- 최근 검색어 저장
- 카테고리별 단어 탐색
- `dictionary.json` 기반 로컬 사전 데이터 1040개

## 기술 스택

- Vite
- React
- vite-plugin-pwa
- localStorage
- Web Speech API

## 설치 및 실행

```bash
npm install
npm run dev
```

개발 서버가 실행되면 터미널에 표시되는 로컬 주소로 접속합니다.

## 프로덕션 빌드

```bash
npm run build
npm run preview
```

`dist/` 폴더가 정적 배포 결과물입니다. Netlify, Vercel, GitHub Pages, Cloudflare Pages, Firebase Hosting 같은 정적 호스팅에 올릴 수 있습니다.

## 데이터 수정

사전 데이터는 `src/data/dictionary.json`에 있습니다. 같은 구조로 단어를 추가하면 앱에 자동 반영됩니다.

```json
{
  "id": 1,
  "dutch": "afspraak",
  "english": "appointment",
  "urdu": "ملاقات / وقت مقررہ",
  "romanUrdu": "mulaqat / waqt muqarrar",
  "level": "A1",
  "category": "daily life",
  "exampleDutch": "Ik heb morgen een afspraak.",
  "exampleEnglish": "I have an appointment tomorrow.",
  "exampleUrdu": "میری کل ملاقات ہے."
}
```

일상회화용 대량 샘플 데이터를 다시 생성하려면 다음 명령을 사용합니다.

```bash
npm run data:add-daily-words
```

이 명령은 기본 샘플 40개를 유지하고, 일상회화/문법/시간/숫자/음식/교통/주거/건강/쇼핑 등에서 1000개 항목을 추가해 총 1040개 항목으로 `dictionary.json`을 재생성합니다.

## PWA / 오프라인 동작

`vite-plugin-pwa`가 빌드 시 서비스 워커를 생성하고 앱 파일을 캐싱합니다. 사용자가 한 번 접속한 뒤에는 네트워크가 없어도 앱 화면과 내장 사전 데이터가 열립니다.

발음 듣기는 브라우저의 Web Speech API에 의존합니다. 일부 iOS/Android 브라우저에서는 기기 언어팩과 음성 지원 여부에 따라 Dutch 음성이 다르게 들릴 수 있습니다.
