import os, sys, html, datetime, zoneinfo, pathlib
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

text = path.read_text(encoding="utf-8").strip()
text = html.escape(text, quote=False)
for tag in ["b", "i", "u", "code", "blockquote", "tg-spoiler"]:
    text = text.replace(f"&lt;{tag}&gt;", f"<{tag}>")
    text = text.replace(f"&lt;/{tag}&gt;", f"</{tag}>")

data = urllib.parse.urlencode({
    "chat_id": CHAT,
    "text": text,
    "parse_mode": "HTML",
    "disable_web_page_preview": "true",
}).encode()

req = urllib.request.Request(
    f"https://api.telegram.org/bot{TOKEN}/sendMessage", data=data
)
try:
    with urllib.request.urlopen(req) as r:
        print("Yuborildi:", r.status, name)
except urllib.error.HTTPError as e:
    print("Xato:", e.read().decode())
    sys.exit(1)
