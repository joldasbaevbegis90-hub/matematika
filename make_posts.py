import os
import re
import sys
import json
import time
import glob
import socket
import datetime
import urllib.request
import urllib.error

KALIT = os.environ["GEMINI_API_KEY"]
MODELLAR = [
    m.strip()
    for m in (
        os.environ.get("GEMINI_MODELLAR")
        or "gemini-3.8-flash,gemini-3.5-flash-lite,gemini-3.5-flash,gemini-4-hydrogen"
    ).split(",")
    if m.strip()
]
SAYT = "https://joldasbaevbegis90-hub.github.io/matematika"

ULGI = """<b>🔢 Matematikalıq fakt</b>

Birinshi n dana taq sannıń qosındısı hámme waqıt n² ge teń:

1 = 1²
1 + 3 = 4 = 2²
1 + 3 + 5 = 9 = 3²

Nege solay? Taq sanlardı juplap qossaq, hár jup birdey nátiyje beredi.

🧠 Sınap kór: 1 + 3 + 5 + … + 39 = ?
Juwabı: <tg-spoiler>400 (20 dana taq san, 20² = 400)</tg-spoiler>

📐 Sayt: """ + SAYT

TALAP = f"""Sen matematika o'qituvchisi Begis uchun Telegram kanaliga post yozadigan yordamchisan.
Post tili: QORAQALPOQ TILI. Faqat shu tilda yoz.

QOIDALAR:
1. Format: Telegram HTML. Faqat <b>, <i>, <code>, <tg-spoiler> teglarini ishlat. Markdown (**, #, `) ISHLATMA.
2. "<", ">" va "&" belgilarini yozma. Taqqoslash uchun so'z bilan yoz (kishi, úlken) yoki &lt; &gt; &amp; ishlat.
3. Formulalar oddiy matn bilan: x², √x, a/b, π. LaTeX yo'q.
4. Aniq bilmagan qoraqalpoq so'zlaring yoniga [?] qo'y.
5. Hech qanday shaxs ismini yozma. Fakt to'qima: faqat to'liq ishonchli, tekshirib bo'ladigan narsa yoz. Bo'sh, ma'nosiz gap yozma.
6. Hamma hisob-kitobni ikki marta tekshir. Noto'g'ri javob bo'lishi mumkin emas.
7. Post o'quvchiga tushunarli bo'lsin: misol, qadamlar, formulalar aniq ko'rinsin.
8. Post oxirida alohida qatorda: 📐 Sayt: {SAYT}

FORMAT ULGISI (faqat tuzilishi uchun, mazmunini ko'chirma):
{ULGI}
"""

KUNLAR = [
    ("Dushanba fakt",
     "Yangi, qiziqarli va tekshirib bo'ladigan matematik fakt haqida post yoz. "
     "Sarlavha: <b>🔢 Matematikalıq fakt</b>. 3-4 ta aniq hisob-kitob misoli bo'lsin. "
     "Oxirida '🧠 Sınap kór' savoli va javobi <tg-spoiler> ichida."),
    ("Seshanba lifehack",
     "Hisoblashni tezlashtiradigan bitta usul (lifehack) haqida post yoz "
     "(masalan tez ko'paytirish, foiz yoki kvadrat hisoblash). Sarlavha: <b>💡 Matematika lifehack</b>. "
     "Usul matematik jihatdan to'g'ri ishlashi shart. 2 ta misol bilan ko'rsat. Oxirida mashq va javobi <tg-spoiler> ichida."),
    ("Chorshanba sertifikat masalasi",
     "Milliy sertifikat imtihoni darajasidagi YANGI ORIGINAL masala yoz. Oddiy emas: yechish uchun 2-3 qadam kerak bo'lsin. "
     "Mavzu: algebra, tenglama/tengsizlik, progressiya, geometriya yoki foiz masalalaridan biri. "
     "Sarlavha: <b>🎯 Sertifikat masalasi</b>. Shart aniq bo'lsin va 4 ta javob varianti A) B) C) D) bo'lsin. "
     "Javobni va yechimni YOZMA, ertaga alohida post bo'ladi. Oxirida: 'Juwabın komentariyada jazıń' qatori."),
    ("Payshanba yechim",
     "Quyidagi kechagi masalaning to'liq, qadamma-qadam yechimini yoz. Sarlavha: <b>✅ Masala yechimi</b>. "
     "Avval masala shartini qisqa qayt, keyin yechim qadamlari, oxirida to'g'ri javob varianti <tg-spoiler> ichida. "
     "Yechimni ikki marta tekshir.\n\nKECHAGI POST:\n{oldingi}"),
    ("Juma mini test",
     "5 ta savoldan iborat mini test yoz. Sarlavha: <b>📝 Mini test</b>. Savollar o'rta darajada, har biri qisqa, "
     "mavzulari har xil bo'lsin. Oxirida 5 ta javobni bitta <tg-spoiler> ichida yoz (1-..., 2-... ko'rinishida). Javoblarni ikki marta tekshir."),
]


def oldingi_postlar():
    fayllar = sorted(f for f in glob.glob("posts/*.txt") if "2099" not in f)[-14:]
    natija = []
    for f in fayllar:
        with open(f, encoding="utf-8") as x:
            matn = re.sub(r"<[^>]+>", "", x.read())
        natija.append(" ".join(matn.split())[:160])
    return natija


def soraw_ber(model, soraw):
    url = f"https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent"
    dene = {
        "system_instruction": {"parts": [{"text": TALAP}]},
        "contents": [{"parts": [{"text": soraw}]}],
        "generationConfig": {"temperature": 0.7},
    }
    for n in range(1, 3):
        so_rov = urllib.request.Request(
            url,
            data=json.dumps(dene).encode("utf-8"),
            headers={"Content-Type": "application/json", "x-goog-api-key": KALIT},
        )
        try:
            with urllib.request.urlopen(so_rov, timeout=180) as javob:
                natija = json.load(javob)
            qismlar = natija["candidates"][0]["content"]["parts"]
            matn = "".join(q.get("text", "") for q in qismlar).strip()
            if matn:
                return matn
            print(f"  {model}: bo'sh javob")
        except urllib.error.HTTPError as xato:
            print(f"  {model}: xato kodi {xato.code}")
            if xato.code not in (429, 500, 503, 504):
                return None
        except (TimeoutError, socket.timeout, urllib.error.URLError) as xato:
            print(f"  {model}: javob kelmadi ({xato})")
        except (KeyError, IndexError):
            print(f"  {model}: kutilmagan javob shakli")
        if n < 2:
            time.sleep(20)
    return None


def tozala(matn):
    matn = matn.strip()
    matn = re.sub(r"^```[a-zA-Z]*\n", "", matn)
    matn = re.sub(r"\n```$", "", matn)
    matn = re.sub(r"\*\*(.+?)\*\*", r"<b>\1</b>", matn, flags=re.S)
    return matn.strip()


def togri_mi(matn):
    for t in ("b", "i", "code", "tg-spoiler"):
        if matn.count(f"<{t}>") != matn.count(f"</{t}>"):
            return False
    if re.search(r"<(?!/?(?:b|i|code|tg-spoiler)>)", matn):
        return False
    if re.search(r"&(?!(?:amp|lt|gt|quot);)", matn):
        return False
    return 80 < len(matn) < 3800


def post_yoz(soraw):
    for model in MODELLAR:
        print(f" Model: {model}")
        xom = soraw_ber(model, soraw)
        if xom is None:
            continue
        matn = tozala(xom)
        if togri_mi(matn):
            return matn, model
        print(f"  {model}: javob formati noto'g'ri, keyingi model")
    return None, None


def main():
    tash = datetime.timezone(datetime.timedelta(hours=5))
    bugun = datetime.datetime.now(tash).date()
    bosh = os.environ.get("BOSH_SANA")
    if bosh:
        dushanba = datetime.date.fromisoformat(bosh)
    else:
        dushanba = bugun + datetime.timedelta(days=(7 - bugun.weekday()) % 7 or 7)

    os.makedirs("posts", exist_ok=True)
    oldingi = oldingi_postlar()
    hisobot = [f"Gemini yozgan haftalik postlar ({dushanba} dan boshlab).", "",
               "**Merge qilishdan oldin tekshiring:** matematik savol/javoblar, Qoraqalpoq tili, [?] belgilari.", ""]
    yozildi = 0
    chor_matni = ""

    for i, (nom, topshiriq) in enumerate(KUNLAR):
        sana = dushanba + datetime.timedelta(days=i)
        yol = f"posts/{sana.isoformat()}.txt"
        print(f"{sana} {nom}")
        if os.path.exists(yol):
            print(" fayl bor, o'tkazib yuboraman")
            hisobot.append(f"- {yol}: allaqachon bor edi, tegmadim")
            if i == 2:
                with open(yol, encoding="utf-8") as x:
                    chor_matni = x.read()
            continue

        soraw = topshiriq.replace("{oldingi}", chor_matni)
        if i == 3 and not chor_matni:
            hisobot.append(f"- {yol}: Chorshanba posti yo'q, yechim yozilmadi")
            continue
        if oldingi:
            soraw += "\n\nOLDINGI POSTLAR (mavzuni takrorlama):\n- " + "\n- ".join(oldingi[-10:])

        matn, model = post_yoz(soraw)
        if matn is None:
            hisobot.append(f"- {yol}: YOZIB BO'LMADI (hamma model muvaffaqiyatsiz)")
            continue

        with open(yol, "w", encoding="utf-8") as x:
            x.write(matn + "\n")
        yozildi += 1
        oldingi.append(" ".join(re.sub(r"<[^>]+>", "", matn).split())[:160])
        if i == 2:
            chor_matni = matn
        shubha = matn.count("[?]")
        belgi = f" ⚠️ [?] belgisi: {shubha} ta, tuzating" if shubha else ""
        hisobot.append(f"- {yol} ({nom}, model: {model}){belgi}")

    hisobot += ["", "Shanba (natijalar) va Yakshanba (xulosa) postlarini agent yozmaydi, ularni o'zingiz qo'shasiz."]
    with open("hisobot.md", "w", encoding="utf-8") as x:
        x.write("\n".join(hisobot) + "\n")
    print("\n".join(hisobot))
    if yozildi == 0:
        sys.exit(1)


main()
