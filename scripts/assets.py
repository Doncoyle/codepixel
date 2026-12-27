import segno
from playwright.sync_api import sync_playwright

vcard = "\r\n".join(["BEGIN:VCARD", "VERSION:3.0", "N:;CodePixel by Don;;;", "FN:CodePixel by Don",
    "ORG:CodePixel by Don", "TEL;TYPE=CELL:+254702311838", "EMAIL:codepixelbydon@gmail.com", "END:VCARD", ""])
open("public/codepixel.vcf", "w", newline="").write(vcard)
segno.make(vcard, error="m").save("public/contact-qr.svg", border=4, dark="#061526", light="#ffffff", omitsize=True)

def mark(x=0, y=0):
    q = lambda a,b,w,c: f'<rect x="{a}" y="{b}" width="{w}" height="{w}" fill="{c}"/>'
    s = q(190,60,56,"#d3d6da")+q(262,60,56,"#dde0e3")+q(383,44,56,"#0b93dc")
    s += q(190,131,56,"#b4b8bd")+q(262,131,56,"#0b8ad0")+q(334,131,56,"#0b8ad0")
    s += "".join(q(a,200,56,"#989da4") for a in (190,262,334)) + q(403,223,30,"#a7acb2")+q(582,215,30,"#a7acb2")
    s += '<g fill="url(#steel)"><path d="M409 146 528 74v31l-78 50 65 43v30l-106-64z"/><path d="M563 44h32l-47 210h-31z"/><path d="M616 71l142 75v18l-133 72v-32l95-49-104-52z"/></g>'
    k = 174/570
    defs = '<defs><linearGradient id="steel" gradientUnits="userSpaceOnUse" x1="0" y1="44" x2="0" y2="256"><stop offset="0" stop-color="#f2f4f6"/><stop offset="1" stop-color="#9aa1a9"/></linearGradient></defs>'
    return defs + f'<g transform="translate({x} {y}) scale({k}) translate(-189 -44)">{s}</g>'

open("public/favicon.svg","w").write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><rect width="200" height="200" rx="40" fill="#061526"/>{mark(13,68)}</svg>')
open("src/logo-mark.svg","w").write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 174 65">{mark()}</svg>')

with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page()
    for name, size, k in [("icon-192",192,.92),("icon-512",512,.92),("apple-touch-icon",180,.92),("icon-maskable",512,.72)]:
        s = 200; inner = f'<g transform="translate({100-87*k} {100-32*k}) scale({k})">{mark()}</g>'
        pg.set_viewport_size({"width":size,"height":size})
        pg.set_content(f'<style>body{{margin:0}}</style><svg width="{size}" height="{size}" viewBox="0 0 200 200"><rect width="200" height="200" fill="#061526"/>{inner}</svg>')
        pg.screenshot(path=f"public/{name}.png")
    b.close()
