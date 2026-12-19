# AI 채점 도우미 — VM 설치 안내

주관식(영→한)에서 아이가 단어장 뜻과 다르게 쓴 한글 답을, 구글 클라우드 무료 VM에 올린 작은 중간 서버가 Gemini에게 "같은 뜻인지" 물어봐요.
문법 영작이 모범답안과 다를 때도 같은 서버가 Gemini에게 "맞는 문장인지" 채점을 부탁하고, 한국어 한 줄 의견을 받아 와요 (U5, `docs/09_WRITING_AI_GRADING.md`).

> **이미 설치해서 쓰고 있다면** 처음부터 다시 할 필요 없어요. 맨 아래 **9. 업데이트하기**만 하면 돼요.

- **키:** Gemini 키는 VM의 환경 변수 파일(`/etc/word-quiz-ai.env`)에만 있어요. 앱, 아이 PC, 깃허브에는 없어요.
- **서버 주소:** VM은 바깥에 HTTPS 주소 하나만 열어요(Tailscale Funnel). 구글 클라우드 방화벽은 건드리지 않아요.
- **비밀번호:** 비밀번호가 맞는 요청만 받아요. 비밀번호는 아이 PC 앱의 [설정]에서 한 번만 입력하면 돼요.
- **가볍게:** 파이썬 기본 기능만 써서 따로 설치할 것이 없어요. 메모리는 64MB까지만 써요.
- **Gemini에 보내는 것:** 단어는 영어 단어, 단어장 뜻, 아이가 쓴 답만 보내요. 영작은 우리말 문제, 주어진 말, 모범답안, 해설, 아이가 쓴 문장만 보내요. 이름 같은 정보는 보내지 않아요.
- **횟수 제한:** 1분에 10번, 하루에 300번까지만 Gemini에 물어요. 같은 질문은 기억해 두었다가 다시 묻지 않아요.

아래 명령은 VM에 SSH로 접속해서 한 줄씩 붙여 넣으면 돼요. 구글 클라우드 콘솔의 VM 목록에서 [SSH] 버튼을 누르면 접속할 수 있어요.

---

## 1. Gemini 키 확인하고 Gemini API에만 쓰게 제한하기

1. [Google AI Studio](https://aistudio.google.com)에서 **API 키** 메뉴를 열어요.
   - 다른 앱(예: 특가 알림)에 쓰는 키 말고, **이 앱만 쓸 키를 새 프로젝트에 하나 만들어** 주세요. [API 키 만들기]에서 프로젝트를 새로 만들면 돼요(이름 예: word-quiz).
   - 무료 한도는 프로젝트마다 따로 세요. 같은 프로젝트를 쓰면 다른 앱과 한도를 나눠 쓰게 되고, 키가 새어 나가 지울 때 다른 앱도 같이 멈춰요.
2. 쓸 키의 요금제(Plan) 칸이 **무료(Free)**인지 확인해요. 그 키가 속한 **프로젝트 이름**도 기억해 두세요.
3. [구글 클라우드 콘솔](https://console.cloud.google.com) 맨 위에서 그 프로젝트를 골라요.
4. **결제(Billing)** 메뉴를 열어 "이 프로젝트에는 결제 계정이 없습니다"처럼 나오는지 확인해요. 그렇게 나오면 결제가 연결되지 않은 거예요.
   - 결제 계정이 연결돼 있으면 [계정 관리]에서 **결제 사용 중지**를 눌러요.
5. **API 및 서비스 → 사용자 인증 정보(Credentials)**에서 그 API 키 이름을 눌러요.
6. **API 제한사항 → 키 제한**을 고르고, 목록에서 **Generative Language API**만 체크한 뒤 **저장**해요.
   - 이미 Generative Language API 하나로 제한돼 있으면 그대로 두면 돼요.
7. (선택) **애플리케이션 제한사항 → IP 주소**에 VM의 외부 IP를 넣으면, 다른 곳에서는 키가 아예 안 돼요.
   - 단, VM을 껐다 켜서 외부 IP가 바뀌면 키도 안 되니 그때는 IP를 다시 적어야 해요.

## 2. 구글 클라우드 예산 알림 확인하기

무료 VM이 들어 있는 프로젝트(결제 계정)가 대상이에요.

1. 콘솔에서 **결제 → 예산 및 알림(Budgets & alerts)**을 열어요.
2. 예산이 이미 있으면 금액과 알림 기준(%)을 확인해요.
3. 없으면 **예산 만들기**를 눌러요.
   - **범위:** 모든 프로젝트 또는 VM 프로젝트
   - **금액:** 지정 금액, 예: 1,000원
   - **알림 기준:** 50%·90%·100%
   - **이메일:** "결제 관리자 및 사용자에게 이메일 알림"을 체크하고 **완료**
4. **결제 → 보고서**에서 이번 달 비용이 0원인지 가끔 확인해요.

> 예산 알림은 메일로 알려 주기만 해요. 사용을 자동으로 멈추지는 않아요. Gemini 키 프로젝트에는 결제가 연결돼 있지 않아서, Gemini 쪽은 무료 한도를 넘으면 요금이 나가는 대신 잠시 막혀요.

## 3. VM에 서버 파일 놓기

```bash
python3 --version
```
3.8 이상이면 돼요.

```bash
sudo mkdir -p /opt/word-quiz-ai
```

```bash
sudo curl -fsSL -o /opt/word-quiz-ai/word_quiz_ai.py https://raw.githubusercontent.com/vferty-sys/word-quiz/834b8172e824c4eab47b7b7d232cce0d35041407/server/word_quiz_ai.py
```

```bash
sudo curl -fsSL -o /etc/systemd/system/word-quiz-ai.service https://raw.githubusercontent.com/vferty-sys/word-quiz/834b8172e824c4eab47b7b7d232cce0d35041407/server/word-quiz-ai.service
```

주소 가운데의 긴 숫자·글자는 이 안내서와 함께 검토한 코드 버전이에요. 나중에 코드가 바뀌어도 이 주소로 받으면 같은 파일이 내려와요.

## 4. 키와 비밀번호를 환경 변수 파일에 넣기

먼저 비밀번호를 하나 정해요. 아래 명령은 16글자짜리를 만들어 줘요. 직접 정해도 되지만 8글자 이상이어야 해요.

```bash
python3 -c "import secrets; print(secrets.token_urlsafe(12))"
```

root만 읽을 수 있는 빈 파일을 만들고 편집기로 열어요.

```bash
sudo install -m 600 -o root -g root /dev/null /etc/word-quiz-ai.env
```

```bash
sudo nano /etc/word-quiz-ai.env
```

아래 세 줄을 넣고, `=` 뒤를 내 키와 비밀번호로 바꿔요. 다 넣었으면 Ctrl+O, Enter로 저장하고 Ctrl+X로 나와요.

```
GEMINI_API_KEY=AI_Studio에서_복사한_키
QUIZ_PASSWORD=정한_비밀번호
GEMINI_MODEL=gemini-3.5-flash-lite
```

- `GEMINI_MODEL`은 AI Studio에서 무료로 쓸 수 있는 모델 이름이어야 해요.
- AI Studio의 요금·사용 한도 화면에서 `gemini-3.5-flash-lite`가 무료가 아니면, 무료로 표시된 Flash-Lite 모델 이름(예: `gemini-3.1-flash-lite`)으로 바꿔 주세요.
- 키는 이 파일에만 넣고, 채팅·메모·깃허브에는 붙여 넣지 마세요.

## 5. 서비스 켜고 VM 안에서 시험하기

```bash
sudo systemctl daemon-reload
```

```bash
sudo systemctl enable --now word-quiz-ai
```

```bash
systemctl status word-quiz-ai --no-pager
```

`active (running)`이 보이면 켜진 거예요. 이어서 확인해요.

```bash
curl -s http://127.0.0.1:8787/health
```

`{"ok": true}`가 나오면 돼요. 이제 Gemini까지 실제로 물어봐요. 비밀번호가 명령 기록에 남지 않게 먼저 입력받아요.

```bash
read -rs -p "비밀번호: " PW; echo
```

```bash
curl -s -X POST http://127.0.0.1:8787/check -H "Authorization: Bearer $PW" -H "Content-Type: application/json" -d '{"en":"lend","meanings":["빌려주다"],"answer":"대여하다"}'; echo; unset PW
```

`{"verdict": "yes"}`가 나오면 성공이에요. 영작 채점도 물어봐요 (같은 창에서 이어서, 비밀번호를 다시 입력받아요).

```bash
read -rs -p "비밀번호: " PW; echo
```

```bash
curl -s -X POST http://127.0.0.1:8787/grade-writing -H "Authorization: Bearer $PW" -H "Content-Type: application/json" -d '{"korean":"나는 어제 도서관에 갔다.","hint":"go, library","modelAnswers":["I went to the library yesterday."],"grammarPoint":"어제 일이라서 go의 과거형 went를 써요.","studentAnswer":"Yesterday I went to the library."}'; echo; unset PW
```

`{"correct": true, "feedback": "…"}`처럼 나오면 성공이에요. feedback 글은 그때그때 달라요.

- `{"error": "upstream"}`이 나오면 아래 명령으로 기록을 보세요. 보통 모델 이름(404)이나 키·키 제한(400/403) 문제예요.
  ```bash
  journalctl -u word-quiz-ai -n 30 --no-pager
  ```
- `Address already in use`가 보이면 다른 프로그램이 8787을 쓰고 있는 거예요. 환경 변수 파일에 `PORT=8788`을 더하고 `sudo systemctl restart word-quiz-ai`를 실행해요. 아래 6단계의 숫자도 8788로 바꿔요.

## 6. HTTPS 주소 하나 열기 (Tailscale Funnel)

Tailscale은 무료 개인 요금제로 쓸 수 있어요. VM에서 밖으로 연결을 만들어 `https://VM이름.xxxx.ts.net` 주소를 줘요. 그래서 구글 클라우드 방화벽에 새 포트를 열지 않아요.

1. [tailscale.com](https://tailscale.com)에서 가입해요. 구글 계정으로 로그인할 수 있어요.
2. VM에 설치해요.
   ```bash
   curl -fsSL https://tailscale.com/install.sh | sh
   ```
3. 로그인해요.
   ```bash
   sudo tailscale up
   ```
   화면에 나온 `https://login.tailscale.com/...` 주소를 PC 브라우저에서 열어 승인해요.
4. 중간 서버를 HTTPS로 열어요.
   ```bash
   sudo tailscale funnel --bg 8787
   ```
   처음에는 Funnel을 켜라는 주소가 나와요. PC 브라우저에서 열어 승인한 뒤, 같은 명령을 한 번 더 실행해요.
5. 주소를 확인해요.
   ```bash
   tailscale funnel status
   ```
   `https://….ts.net` 주소가 나와요. 이 주소를 적어 두세요.
6. PC 브라우저에서 `https://….ts.net/health`를 열어 `{"ok": true}`가 보이면 끝이에요.

`--bg`로 켰기 때문에 VM을 다시 켜도 자동으로 다시 열려요. 끌 때는 켤 때 쓴 명령 끝에 `off`를 붙여요.

```bash
sudo tailscale funnel --bg 8787 off
```

## 7. 아이 PC 앱에서 한 번 입력하기

1. 앱 홈에서 **[설정]**을 눌러요.
2. **서버 주소**에 6단계의 `https://….ts.net` 주소를, **비밀번호**에 4단계 비밀번호를 넣어요.
3. **[저장]**을 누르면 바로 연결을 확인해요. "연결됐어요. AI가 "대여하다"를 lend의 뜻으로 인정했어요"가 나오면 돼요.
4. 같은 화면 아래 **설정 잠금**에서 부모님 비밀번호(4글자 이상)를 만들어 두세요. 그다음부터 [설정]에 들어갈 때마다 이 비밀번호를 물어요.
   - 5번 틀리면 1분 동안 기다려야 해요.
   - 잊으면 잠금 화면의 [비밀번호를 잊었어요]로 풀 수 있어요. 대신 AI 채점 설정(주소·비밀번호)도 함께 지워져서 다시 넣어야 해요.

- 웹 주소(vferty-sys.github.io)로 연 앱과 PC 파일로 연 앱은 저장 공간이 따로예요. 둘 다 쓰면 양쪽에서 한 번씩 입력해요.
- 비밀번호는 다시 화면에 보이지 않고 백업 파일에도 들어가지 않아요. 다만 그 PC의 브라우저 저장 공간에는 남아요. 비밀번호가 새어 나갔다 싶으면 8번처럼 바꾸면 돼요.

## 8. 그 밖에

- **비밀번호 바꾸기:** `sudo nano /etc/word-quiz-ai.env`에서 고치고 `sudo systemctl restart word-quiz-ai`를 실행해요. 앱 [설정]에도 새 비밀번호를 넣어요.
- **잠시 끄기:** `sudo systemctl stop word-quiz-ai`. 꺼져 있는 동안 앱은 단어 답을 오답으로 치고 "부모님 확인 필요"로 표시해요. 영작은 "채점 보류"로 두고 부모님이 [맞음] [틀림]으로 판정해요.
- **기록 보기:** `journalctl -u word-quiz-ai -n 50 --no-pager`. 기록에는 판정(단어 yes/no, 영작 맞음/틀림)과 오류만 남고, 키·비밀번호·아이 답·아이 문장은 남지 않아요.
- **틀린 비밀번호:** 10분 안에 10번 틀리면 10분 동안 막혀요.
- **무료 구간 조건:** Gemini 무료 구간은 보낸 내용을 Google이 서비스 개선에 쓸 수 있다는 조건이 붙어 있을 수 있어요. 이 서버는 영어 단어, 단어장 뜻, 아이 답과 영작 문제·모범답안·해설·아이 문장만 보내고 이름 같은 정보는 보내지 않아요.

## 9. 업데이트하기

서버 코드가 바뀌면 VM에서 파일만 새것으로 바꾸고 서비스를 다시 켜요. 환경 변수 파일(키·비밀번호)과 Tailscale 주소는 그대로 둬요.

### 2026-12-19 · U5 영작 AI 채점 (`/grade-writing` 추가)

VM 목록에서 [SSH]를 눌러 검은 창을 열고 한 줄씩 붙여 넣어요.

1. 새 서버 파일로 바꿔요.
   ```bash
   sudo curl -fsSL -o /opt/word-quiz-ai/word_quiz_ai.py https://raw.githubusercontent.com/vferty-sys/word-quiz/834b8172e824c4eab47b7b7d232cce0d35041407/server/word_quiz_ai.py
   ```
2. 크기가 **25055**인지 확인해요.
   ```bash
   ls -l /opt/word-quiz-ai/word_quiz_ai.py
   ```
3. 서버를 다시 켜요. 아무 글자도 안 나오면 정상이에요.
   ```bash
   sudo systemctl restart word-quiz-ai
   ```
4. 켜졌는지 봐요. `{"ok": true}`가 나오면 돼요.
   ```bash
   curl -s http://127.0.0.1:8787/health
   ```
5. 영작 채점을 시험해요. 먼저 비밀번호를 입력받아요.
   ```bash
   read -rs -p "비밀번호: " PW; echo
   ```
   ```bash
   curl -s -X POST http://127.0.0.1:8787/grade-writing -H "Authorization: Bearer $PW" -H "Content-Type: application/json" -d '{"korean":"나는 어제 도서관에 갔다.","hint":"go, library","modelAnswers":["I went to the library yesterday."],"grammarPoint":"어제 일이라서 go의 과거형 went를 써요.","studentAnswer":"Yesterday I went to the library."}'; echo; unset PW
   ```
   `{"correct": true, "feedback": "…"}`처럼 나오면 성공이에요.
6. 아이 PC 앱 [설정]에서 **[연결 확인]**을 눌러요. 두 줄이 초록색으로 나오면 끝이에요.
   > 연결됐어요. AI가 "대여하다"를 lend의 뜻으로 인정했어요
   > 영작 채점도 돼요. AI가 예시 영작을 맞다고 했어요

   둘째 줄이 "영작 채점은 아직 안 돼요. VM 서버를 새 버전으로 바꿔 주세요"이면 1~3번이 안 된 거예요. 2번 크기부터 다시 봐 주세요.

**잘 안 될 때**
- 3번 뒤에 4번이 안 되면 기록을 봐요: `journalctl -u word-quiz-ai -n 30 --no-pager`
- 예전 파일로 되돌리려면 1번 주소의 긴 숫자·글자를 `9c7113ba43234d854700aa4cc578c844130921c2`로 바꿔 받고 3번을 해요. 단어 AI 채점은 그대로 되고, 영작은 "채점 보류"로 돌아가요.
