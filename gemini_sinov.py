import os
import json
import time
import urllib.request
import urllib.error

KALIT = os.environ["GEMINI_API_KEY"]
MODEL = os.environ.get("GEMINI_MODEL", "gemini-4-hydrogen")

TALAP = (
    "Sen matematika oqıtıwshısı Begis ushın Telegram kanalına post jazatuģın "
    "járdemshisan. Post tili: qaraqalpaq tili. Formulalar oddiy matn bilan "
    "(x², √x, a/b), LaTeX ishlatma. Aniq bilmagan sózlerińniń janına [?] qoy. "
    "Hesh qanday shaxs atın jazba. Fakt oylap tabma."
)
SORAW = (
    "Matematika haqqında qızıqlı bir fakt haqqında 5-6 qatarlıq qısqa post jaz. "
    "Basında sarlavha, aqırında bir qısqa sorawlı jumla bolsın."
)

url = f"https://generativelanguage.googleapis.com/v1beta/models/{MODEL}:generateContent"
dene = {
    "system_instruction": {"parts": [{"text": TALAP}]},
    "contents": [{"parts": [{"text": SORAW}]}],
}

URINISH = 5
natija = None
for n in range(1, URINISH + 1):
    so_rov = urllib.request.Request(
        url,
        data=json.dumps(dene).encode("utf-8"),
        headers={"Content-Type": "application/json", "x-goog-api-key": KALIT},
    )
    try:
        with urllib.request.urlopen(so_rov, timeout=120) as javob:
            natija = json.load(javob)
        break
    except urllib.error.HTTPError as xato:
        print(f"Urinish {n}/{URINISH}: xato kodi {xato.code}")
        print(xato.read().decode("utf-8"))
        if xato.code in (429, 500, 503, 504) and n < URINISH:
            kutish = 20 * n
            print(f"{kutish} soniya kutaman...")
            time.sleep(kutish)
        else:
            raise SystemExit(1)

qismlar = natija["candidates"][0]["content"]["parts"]
print("MODEL:", MODEL)
print("-----")
print("".join(q.get("text", "") for q in qismlar))
