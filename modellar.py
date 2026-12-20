import os
import json
import urllib.request

KALIT = os.environ["GEMINI_API_KEY"]
url = "https://generativelanguage.googleapis.com/v1beta/models?pageSize=200"
so_rov = urllib.request.Request(url, headers={"x-goog-api-key": KALIT})
with urllib.request.urlopen(so_rov, timeout=60) as javob:
    malumot = json.load(javob)

print("generateContent qo'llaydigan modellar:")
for m in malumot.get("models", []):
    if "generateContent" in m.get("supportedGenerationMethods", []):
        print(" ", m["name"].replace("models/", ""))
