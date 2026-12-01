import os, sys, html, json, datetime, zoneinfo, pathlib
import urllib.request, urllib.parse, urllib.error

TOKEN = os.environ["TELEGRAM_BOT_TOKEN"]
CHAT = os.environ["TELEGRAM_CHANNEL"]

tz = zoneinfo.ZoneInfo("Asia/Tashkent")
today = datetime.datetime.now(tz).date().isoformat()
name = os.environ.get("POST_DATE", "").strip() or today

path = pathlib.Path("posts") / f"{name}.txt"
if not path.exists():
    print(f"{path} fayli yo'q. Bu kun uchun post yo'q.")
    sys.exit(0)

raw = path.read_text(encoding="utf-8").strip()


def fail(msg):
    print("Xato:", msg)
    sys.exit(1)


# 1. Faylni bo'laklarga ajratish
body_lines = []
buttons = []
quiz_lines = None

for line in raw.split("\n"):
    s = line.strip()
    if s == "---VIKTORINA---":
        quiz_lines = []
        continue
    if quiz_lines is not None:
        if s:
            quiz_lines.append(s)
        continue
    if s.upper().startswith("TUGMA:"):
        rest = s[6:].strip()
        if "|" not in rest:
            fail(f"TUGMA qatori noto'g'ri (| belgisi yo'q): {s}")
        label, url = rest.rsplit("|", 1)
        label, url = label.strip(), url.strip()
        if not label or not url.startswith(("http://", "https://")):
            fail(f"TUGMA matni yoki havolasi noto'g'ri: {s}")
        buttons.append({"text": label, "url": url})
        continue
    body_lines.append(line)

text = "\n".join(body_lines).strip()

# 2. Viktorinani tekshirish (hech narsa yuborishdan oldin)
poll = None
if quiz_lines is not None:
    question = ""
    explanation = ""
    options = []
    correct = None
    for s in quiz_lines:
        low = s.lower()
        if low.startswith("savol:"):
            question = s[6:].strip()
        elif low.startswith("izoh:"):
            explanation = s[5:].strip()
        else:
            star = s.startswith("*")
            t = s[1:] if star else s
            if len(t) >= 2 and t[0].upper() in "ABCDEFGHIJ" and t[1] == ":":
                options.append(t[2:].strip())
                if star:
                    correct = len(options) - 1
    if not question or len(question) > 300:
        fail("Viktorina savoli yo'q yoki 300 belgidan uzun.")
    if not 2 <= len(options) <= 10:
        fail("Viktorinada 2 dan 10 gacha variant bo'lishi kerak.")
    if any((not o) or len(o) > 100 for o in options):
        fail("Variant bo'sh yoki 100 belgidan uzun.")
    if correct is None:
        fail("To'g'ri javob belgilanmagan (* qo'ying).")
    if len(explanation) > 200:
        fail("Izoh 200 belgidan uzun.")
    poll = {
        "chat_id": CHAT,
        "question": question,
        "options": json.dumps(options, ensure_ascii=False),
        "type": "quiz",
        "correct_option_id": str(correct),
        "is_anonymous": "true",
    }
    if explanation:
        poll["explanation"] = explanation

if not text and not poll:
    fail("Faylda yuboriladigan narsa yo'q.")


def api(method, payload):
    data = urllib.parse.urlencode(payload).encode()
    req = urllib.request.Request(
        f"https://api.telegram.org/bot{TOKEN}/{method}", data=data
    )
    try:
        with urllib.request.urlopen(req) as r:
            print(f"{method} yuborildi:", r.status, name)
    except urllib.error.HTTPError as e:
        print("Xato:", e.read().decode())
        sys.exit(1)


# 3. Asosiy post
if text:
    text = html.escape(text, quote=False)
    for tag in ["b", "i", "u", "code", "blockquote", "tg-spoiler"]:
        text = text.replace(f"&lt;{tag}&gt;", f"<{tag}>")
        text = text.replace(f"&lt;/{tag}&gt;", f"</{tag}>")
    payload = {
        "chat_id": CHAT,
        "text": text,
        "parse_mode": "HTML",
        "disable_web_page_preview": "true",
    }
    if buttons:
        payload["reply_markup"] = json.dumps(
            {"inline_keyboard": [[b] for b in buttons]}, ensure_ascii=False
        )
    api("sendMessage", payload)

# 4. Viktorina
if poll:
    api("sendPoll", poll)
