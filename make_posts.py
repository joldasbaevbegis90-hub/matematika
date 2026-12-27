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

ULGI = """<b>🔢 SARLAVHA</b>

Qısqa kirispe jumla.

Birinshi mısal: ...
Ekinshi mısal: ...

Nege solay? Bir-eki jumla menen túsindirme.

🧠 Sınap kór: SAVOL
Juwabı: <tg-spoiler>JAVOB</tg-spoiler>

📐 Sayt: """ + SAYT

TALAP = f"""Sen matematika o'qituvchisi Begis uchun Telegram kanaliga post yozadigan yordamchisan.
Post tili: QORAQALPOQ TILI. Faqat shu tilda yoz.

QOIDALAR:
1. Format: Telegram HTML. Faqat <b>, <i>, <code>, <tg-spoiler> teglarini ishlat. Markdown (**, #, `) ISHLATMA.
2. "<", ">" va "&" belgilarini yozma. Taqqoslash uchun so'z bilan yoz (kishi, úlken) yoki &lt; &gt; &amp; ishlat.
3. Formulalar oddiy matn bilan: x², √x, a/b, π. LaTeX yo'q.
4. [?] belgisini HECH QACHON yozma. Aniq bilmagan so'z o'rniga oddiy, ishonchli, qisqa so'z ishlat. Murakkab so'zlardan qoch.
5. Hech qanday shaxs ismini yozma. Fakt to'qima: faqat to'liq ishonchli, tekshirib bo'ladigan narsa yoz. Bo'sh, ma'nosiz gap yozma.
6. Hamma hisob-kitobni ikki marta tekshir. Noto'g'ri javob bo'lishi mumkin emas.
7. Post o'quvchiga tushunarli bo'lsin: misol, qadamlar, formulalar aniq ko'rinsin.
8. Post oxirida alohida qatorda: 📐 Sayt: {SAYT}
9. Quyida OLDIN KANALGA YUBORILGAN postlar ro'yxati beriladi. Ularning mavzusi, misoli, sonlari va g'oyasini TAKRORLAMA. Mutlaqo yangi mavzu tanla.
10. Bu mavzular kanalda ALLAQACHON chiqqan, ularni va ularga o'xshash g'oyalarni qayta tanlama: toq sonlar yig'indisi = n²; 5 bilan tugaydigan sonni kvadratga ko'tarish; 1 dan 100 gacha sonlar yig'indisi (Gauss usuli); 11 ga, 5 ga va 9 ga tez ko'paytirish; 0,999... = 1; 2520 va eng kichik umumiy karrali; tolıq sanlar (6, 28, 496); a sonining b% i = b sonining a% i; 15² va shunga o'xshash kvadrat hisoblash usullari.

FORMAT ULGISI (faqat tuzilishi uchun):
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
     "Milliy sertifikat imtihonining QIYIN darajasidagi YANGI ORIGINAL masala yoz. Oddiy emas: yechish uchun 3-4 qadam kerak bo'lsin, "
     "bir nechta tushunchani birlashtirsin (masalan progressiya + tenglama, logarifm + tengsizlik, parametrli tenglama, "
     "geometriya + algebra, murakkab foiz masalasi). Javob variantlari ishonarli bo'lsin: xato yechimlardan chiqadigan javoblar ham ichida bo'lsin. "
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


def toza(matn):
    return " ".join(re.sub(r"<[^>]+>", " ", matn).split())


def oldingi_postlar():
    fayllar = sorted(f for f in glob.glob("posts/*.txt") if "2099" not in f)[-30:]
    natija = []
    for f in fayllar:
        with open(f, encoding="utf-8") as x:
            natija.append(toza(x.read()))
    return natija


def sozlar(matn):
    return set(re.findall(r"[^\W\d_]{4,}|\d+", toza(matn).lower()))


def oxshash_mi(yangi, oldingilar):
    a = sozlar(yangi)
    if not a:
        return False
    for eski in oldingilar:
        b = sozlar(eski)
        if not b:
            continue
        ulush = len(a & b) / len(a | b)
        if ulush > 0.45:
            return True
    return False


def soraw_ber(model, soraw):
    url = f"https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent"
    dene = {
        "system_instruction": {"parts": [{"text": TALAP}]},
        "contents": [{"parts": [{"text": soraw}]}],
        "generationConfig": {"temperature": 0.8},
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


def post_yoz(soraw, taqiqlangan, takror_tekshir=True):
    for model in MODELLAR:
        print(f" Model: {model}")
        for urinish in range(2):
            xom = soraw_ber(model, soraw)
            if xom is None:
                break
            matn = tozala(xom)
            if not togri_mi(matn):
                print(f"  {model}: javob formati noto'g'ri")
                break
            if takror_tekshir and oxshash_mi(matn, taqiqlangan):
                print(f"  {model}: oldingi post bilan o'xshash, qaytadan yozdiraman")
                soraw += "\n\nDIQQAT: oldingi javobing oldingi postlarga juda o'xshash edi. Butunlay BOSHQA mavzu va boshqa sonlar tanla."
                continue
            return matn, model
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
               "**Merge qilishdan oldin tekshiring:** matematik savol/javoblar, Qoraqalpoq tili, [?] belgilari, takrorlanish.", ""]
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

        if i == 3 and not chor_matni:
            hisobot.append(f"- {yol}: Chorshanba posti yo'q, yechim yozilmadi")
            continue
        soraw = topshiriq.replace("{oldingi}", chor_matni)
        if oldingi:
            soraw += "\n\nOLDIN YUBORILGAN POSTLAR (TAKRORLAMA):\n" + "\n".join(
                f"[{k + 1}] {m[:350]}" for k, m in enumerate(oldingi[-20:])
            )

        matn, model = post_yoz(soraw, oldingi, takror_tekshir=(i != 3))
        if matn is None:
            hisobot.append(f"- {yol}: YOZIB BO'LMADI (hamma model muvaffaqiyatsiz)")
            continue

        with open(yol, "w", encoding="utf-8") as x:
            x.write(matn + "\n")
        yozildi += 1
        oldingi.append(toza(matn))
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
