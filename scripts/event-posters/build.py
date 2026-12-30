"""Builds the 1920x1080 event posters in public/images/events/.

Run from the project root:  python scripts/event-posters/build.py
Needs Pillow and Google Chrome. Edit EVENTS below to change a date or a line of text.

Photo: scripts/event-posters/mount-abu.jpg is "Mount Abu - Scenery 3 - on the way to Guru Shikhar"
by Veera.sj, CC0, from Wikimedia Commons.
"""
import os, pathlib, shutil, subprocess, tempfile
from PIL import Image, ImageChops, ImageDraw, ImageFilter, ImageOps

ROOT = pathlib.Path(__file__).resolve().parents[2]
P = ROOT / "public"
E = P / "images/events"
S = pathlib.Path(tempfile.mkdtemp())
CHROME = os.environ.get("CHROME") or shutil.which("chrome") or r"C:\Program Files\Google\Chrome\Application\chrome.exe"
ny = Image.open(E / "nav-varsh-mahotsav-2027.jpg").convert("RGB")

def cut(box,name,thresh):
    """Lift the logo / emblem off the poster's cream background (flood fill from the edges)."""
    im=ny.crop(box); w,h=im.size; work=im.copy()
    seeds=[(x,y) for x in range(0,w,6) for y in (0,h-1)]+[(x,y) for y in range(0,h,6) for x in (0,w-1)]
    for s in seeds:
        if work.getpixel(s)!=(0,255,0): ImageDraw.floodfill(work,s,(0,255,0),thresh=thresh)
    r,g,b=work.split()
    bg=ImageChops.multiply(ImageChops.multiply(r.point(lambda v:255 if v==0 else 0),g.point(lambda v:255 if v==255 else 0)),b.point(lambda v:255 if v==0 else 0))
    out=im.convert('RGBA'); out.putalpha(ImageChops.invert(bg).filter(ImageFilter.GaussianBlur(0.6))); out.save(S/name)
cut((52,30,248,202),'emblem.png',22)
cut((1650,40,1872,175),'logo.png',30)

cut((52,30,248,202),'emblem.png',22)
cut((1650,40,1872,175),'logo.png',30)

# New Year poster to 16:9 without touching it: only its outermost pixel rows are extended.
card=Image.new('RGB',(1920,1080)); top=20
card.paste(ny.crop((0,0,1920,1)).resize((1920,top)),(0,0)); card.paste(ny,(0,top))
card.paste(ny.crop((0,1038,1920,1039)).resize((1920,1080-1039-top)),(0,1039+top))
card.save(E/'nav-varsh-mahotsav-2027-card.jpg',quality=95)

# Mount Abu photograph, tinted to the retreat's teal.
abu = Image.open(pathlib.Path(__file__).with_name("mount-abu.jpg")).convert("L")
abu = abu.crop((0, 0, int(abu.width * 0.98), abu.height))
ImageOps.colorize(ImageOps.autocontrast(abu, 1), "#0e4a4c", "#f6f3e8").save(S / "abu.jpg", quality=92)

ICON={'cal':'<path d="M7 3v4M17 3v4M4 9h16M5 5h14a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1z"/>',
 'clock':'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
 'pin':'<path d="M12 21s7-6 7-12a7 7 0 1 0-14 0c0 6 7 12 7 12z"/><circle cx="12" cy="9" r="2.5"/>',
 'tel':'<path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2z"/>'}
svg=lambda n:f'<svg viewBox="0 0 24 24">{ICON[n]}</svg>'
DHAM='सिद्ध सुदर्शन साक्षी धाम, 9 अवंतिका, चिरंजीव विहार, गाज़ियाबाद, 201002'
TEL='9811847375, 9350813125'
# colours: background, soft tint, title line 1, title line 2, bar
vasant=('#fdf8ea','#f4dc95','#5c3310','#a86a06','#5c3310')
hari=('#fdf4f2','#f2c9cd','#6d1027','#a32a47','#6d1027')
rashtra=('#fdf5ee','#f5cbb0','#8a2f17','#b4542a','#8a2f17')
retreat=('#f9f6ee','#b9d6d1','#14504f','#8a6a1f','#14504f')
burgundy=('#fdf8ee','#ecd6a4','#6e1423','#8a4b12','#6e1423')


import random
W=(P/'images/guru/sakshi-shree-white-shawl.png').as_uri(); K=(P/'images/guru/sakshi-shree-peach-kurta.png').as_uri()
ICON.update({'med':'<circle cx="12" cy="5" r="2.4"/><path d="M12 8c-2.6 0-3.4 2-4 4.5L5 16m7-8c2.6 0 3.4 2 4 4.5L19 16M9 12v4m6-4v4M4 19c3-2.5 5-2.5 8-1 3-1.500 5-1.500 8 1-4 2-12 2-16 0z"/>',
 'diya':'<path d="M3 13h18c-1 5-4.5 7-9 7s-8-2-9-7zM12 11c-2.200-1.500-2-4 0-7 2 3 2.200 5.500 0 7z"/>'})

A=('med','ध्यान एवं<br>प्रवचन'),('diya','दिव्य आशीर्वाद<br>एवं सत्संग')
R=('med','ध्यान एवं<br>साधना'),('diya','सत्संग एवं<br>आशीर्वाद')
INV='अपने परिवार एवं प्रियजनों सहित सादर आमंत्रित हैं।'
photos={'w':(W,'left:-60px;top:345px;width:850px'),'k':(K,'left:-40px;top:345px;width:850px')}
ICON.update({'med':'<circle cx="12" cy="5" r="2.4"/><path d="M12 8c-2.6 0-3.4 2-4 4.5L5 16m7-8c2.6 0 3.4 2 4 4.5L19 16M9 12v4m6-4v4M4 19c3-2.5 5-2.5 8-1 3-1.500 5-1.500 8 1-4 2-12 2-16 0z"/>',
 'diya':'<path d="M3 13h18c-1 5-4.5 7-9 7s-8-2-9-7zM12 11c-2.200-1.500-2-4 0-7 2 3 2.200 5.500 0 7z"/>'})

def flower(x,y,r,c,core):
    pet=''.join(f'<ellipse cx="0" cy="{-r*.62}" rx="{r*.42}" ry="{r*.6}" transform="rotate({a})"/>' for a in range(0,360,72))
    return f'<g transform="translate({x} {y})" fill="{c}">{pet}<circle r="{r*.3}" fill="{core}"/></g>'
def leaf(x, y, r, a, c):
    return f'<path transform="translate({x} {y}) rotate({a}) scale({r / 40})" d="M0 0C14-14 34-14 46 0 34 14 14 14 0 0z" fill="{c}"/>'

def bilva(x, y, k, a):
    """The three-leafed bel leaf, a quiet nod to the Shivratri season."""
    return f'<g transform="translate({x} {y}) rotate({a}) scale({k})" opacity=".55">' + "".join(leaf(0, 0, 40, d, "#6f8f4e") for d in (-90, -35, -145)) + '<path d="M0 0v34" stroke="#6f8f4e" stroke-width="4"/></g>'

def lotus(x, y, k, c, op):
    petals = "".join(f'<path transform="rotate({a})" d="M0 0C-26-30-22-72 0-104 22-72 26-30 0 0z"/>' for a in (-78, -52, -26, 0, 26, 52, 78))
    return f'<g transform="translate({x} {y}) scale({k})" fill="{c}" opacity="{op}">{petals}</g>'

def deco(kind):
    random.seed(kind)
    o = ""
    if kind == "vasant":
        for bx, by, d in ((1880, 920, -1), (1780, 930, -1), (690, 930, 1)):
            for i in range(5):
                x = bx + d * random.randint(-10, 120); y = by - random.randint(70, 250)
                o += f'<path d="M{bx} {by+40}Q{bx} {y+80} {x} {y}" stroke="#7d8f2a" stroke-width="4" fill="none"/>'
                for k in range(6):
                    o += flower(x + random.randint(-28, 28), y + random.randint(-22, 22), random.randint(12, 19), "#f5b800", "#c97800")
        for i in range(22):
            x = random.choice([random.randint(640, 800), random.randint(1760, 1880)])
            o += f'<circle cx="{x}" cy="{random.randint(220, 700)}" r="{random.randint(4, 9)}" fill="#f2b705" opacity=".6"/>'
    if kind == "hari":
        for cx, cy, k in ((1810, 870, 1.0), (690, 900, .75), (1860, 330, .6)):
            o += leaf(cx, cy, 90, 160, "#7f9b63") + leaf(cx, cy, 80, 20, "#8fab72") + leaf(cx, cy, 76, 100, "#7f9b63")
            o += flower(cx, cy, 58 * k, "#e58a9b", "#b8354f") + flower(cx - 70 * k, cy + 34 * k, 36 * k, "#f3b6c1", "#c4566c") + flower(cx + 62 * k, cy - 46 * k, 30 * k, "#c9486a", "#ffe0b0")
        o += bilva(1800, 690, 1.3, 25) + bilva(700, 150, 1.0, -30) + bilva(1560, 905, .9, 70)
        for i in range(20):
            x = random.choice([random.randint(640, 790), random.randint(1740, 1880)])
            o += f'<ellipse cx="{x}" cy="{random.randint(220, 760)}" rx="7" ry="13" fill="#e58a9b" opacity=".45" transform="rotate({random.randint(-60, 60)} {x} 400)"/>'
    if kind == "rashtra":
        o += '<circle cx="1800" cy="700" r="150" fill="#f4a259" opacity=".35" filter="url(#b)"/>'
        o += lotus(1780, 915, 1.7, "#c4643a", .55) + lotus(1780, 915, 1.1, "#e0a15a", .7) + lotus(700, 915, .9, "#c4643a", .4)
        for i in range(26):
            x = random.choice([random.randint(640, 800), random.randint(1700, 1880)])
            o += f'<circle cx="{x}" cy="{random.randint(200, 760)}" r="{random.randint(3, 6)}" fill="#c8a45d" opacity=".55"/>'
    if kind=='diya':
        for x,y,k in ((1810,870,1.3),(1690,900,1.0)):
            o+=f'<g transform="translate({x} {y}) scale({k})"><circle cy="-34" r="55" fill="#ffc04d" opacity=".4" filter="url(#b)"/><path d="M-46 0h92c-6 26-24 36-46 36s-40-10-46-36z" fill="#a2461b"/><path d="M-46 0h92" stroke="#e8b24a" stroke-width="7"/><path d="M0 -6c-18-12-14-32 0-54 14 22 18 42 0 54z" fill="#f59a00"/></g>'
    return f'<svg class="deco" viewBox="0 0 1920 1080"><defs><filter id="b" x="-1" y="-1" width="3" height="3"><feGaussianBlur stdDeviation="34"/></filter></defs>{o}</svg>'

A=('med','ध्यान एवं<br>प्रवचन'),('diya','दिव्य आशीर्वाद<br>एवं सत्संग')
R=('med','ध्यान एवं<br>साधना'),('diya','सत्संग एवं<br>आशीर्वाद')
INV='अपने परिवार एवं प्रियजनों सहित सादर आमंत्रित हैं।'
# A different portrait on every poster: (cut-out in public/images/guru/, left edge in px).
VERSIONS={'hari-milan-samaroh-2027':'v5'}  # bump when a poster changes, so caches refresh
PHOTOS={
 'vasant-mahotsav-2027':('park',-105),
 'hari-milan-samaroh-2027':('peach-kurta',-42),
 'rashtrayog-dhyan-karyakram-2027':('seated',-50),
 'sakshi-sadhana-retreat-april-2027':('sunset',-105),
 'sakshi-sadhana-retreat-december-2026':('white-shawl',-90),
}
EVENTS=[
 ('sakshi-sadhana-retreat-april-2027',retreat,'साक्षी साधना','रिट्रीट',140,'23 – 25','अप्रैल 2027',False,'माउंट आबू','abu','माउंट आबू की प्राकृतिक शांति में गुरुदेव के<br>सान्निध्य में तीन दिवसीय साधना।',INV,R),
 ('sakshi-sadhana-retreat-december-2026',burgundy,'साक्षी साधना','रिट्रीट',140,'23 – 25','दिसंबर 2026',False,None,'diya','गुरुदेव के सान्निध्य में आयोजित<br>तीन दिवसीय साधना।','सफलतापूर्वक सम्पन्न',R),
]
for slug,(bg,tint,c1,c2,bar),t1,t2,size,d1,d2,timed,venue,kind,sub,note,feats in EVENTS:
    name,left=PHOTOS[slug]
    photo=P/f'images/guru/sakshi-shree-{name}.png'
    top=950-int(Image.open(photo).height*1.12)
    info=f'<div class="item"><i>{svg("cal")}</i><span>{d1}<br>{d2}</span></div>'
    if timed: info+=f'<hr><div class="item"><i>{svg("clock")}</i><span>समय – प्रात:<br>10:00 बजे से</span></div>'
    elif venue: info+=f'<hr><div class="item"><i>{svg("pin")}</i><span>स्थान<br>{venue}</span></div>'
    foot=(f'{svg("pin")}<span><b>कार्यक्रम स्थल:</b> {venue}</span><em></em>{svg("tel")}<span><b>संपर्क:</b> {TEL}</span>' if venue
          else '<span><b>साइंस डिवाइन फाउंडेशन</b></span><em></em><span>जागें और जगाएँ!</span>')
    fx='<hr>'.join(f'<div class="feat"><i>{svg(k)}</i><span>{t}</span></div>' for k,t in feats)
    scene='<img class="scene" src="abu.jpg">' if kind=='abu' else ''
    (S/f'{slug}.html').write_text(f"""<!doctype html><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Rozha+One&family=Mukta:wght@500;600;700;800&display=swap" rel="stylesheet">
<style>
*{{margin:0;padding:0;box-sizing:border-box}}
body{{width:1920px;height:1080px;overflow:hidden;position:relative;font-family:Mukta,'Nirmala UI',sans-serif;color:{c1};
 background:radial-gradient(ellipse 900px 800px at 18% 62%,{tint},transparent 72%),radial-gradient(ellipse 700px 500px at 100% 100%,{tint}aa,transparent 70%),linear-gradient(115deg,{bg} 40%,#fffdf8 70%,{bg})}}
.emblem{{position:absolute;left:58px;top:46px;width:196px}}
.logo{{position:absolute;right:56px;top:54px;width:222px}}
.photo{{position:absolute;left:{left}px;top:{top}px;width:866px;filter:drop-shadow(0 10px 24px rgba(70,35,10,.2))}}
.scene{{position:absolute;inset:0;width:1920px;height:1080px;object-fit:cover;opacity:.55;-webkit-mask-image:linear-gradient(90deg,transparent 18%,#000 62%),linear-gradient(transparent 4%,#000 55%);-webkit-mask-composite:source-in}}
main{{position:absolute;left:700px;width:1130px;top:30px;height:890px;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center}}
h1,h2{{font-family:'Rozha One','Nirmala UI',serif;font-weight:400;white-space:nowrap;line-height:1.2;font-size:{size}px;text-shadow:4px 5px 0 rgba(60,30,10,.2)}}
h1{{color:{c1}}} h2{{color:{c2}}}
.sub{{margin-top:16px;font-size:40px;font-weight:700;line-height:1.42}}
.info{{display:flex;align-items:center;gap:56px;margin-top:26px;padding:18px 58px;border:4px solid #c8a45d;border-radius:99px;background:#fffdf8;box-shadow:0 14px 34px rgba(90,50,10,.14)}}
.item{{display:flex;align-items:center;gap:22px;font-size:46px;font-weight:800;line-height:1.24;text-align:left}}
i{{display:grid;place-items:center;width:94px;height:94px;border-radius:50%;background:{bar};box-shadow:0 0 0 4px #c8a45d;flex:none}}
i svg,.bar svg{{width:52px;height:52px;fill:none;stroke:#fff;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}}
hr{{width:2px;height:84px;border:0;background:#c8a45d}}
.note{{margin-top:22px;padding-bottom:14px;border-bottom:2px solid #c8a45d88;width:900px;font-size:33px;font-weight:700}}
.feats{{display:flex;align-items:center;gap:52px;margin-top:22px}}
.feat{{display:flex;align-items:center;gap:20px;font-size:36px;font-weight:800;line-height:1.25;text-align:left}}
.feat i{{width:88px;height:88px}}
.bar{{position:absolute;left:40px;right:40px;bottom:40px;height:112px;border-radius:99px;background:{bar};border:4px solid #c8a45d;color:#fff;display:flex;align-items:center;justify-content:center;gap:16px;font-size:36px;font-weight:600;white-space:nowrap}}
.bar svg{{width:42px;height:42px;stroke:#f6d98e}} .bar b{{color:#f6d98e;font-weight:800}} .bar em{{width:2px;height:58px;background:#c8a45d;margin:0 24px}}
</style>
{scene}<img class="photo" src="{photo.as_uri()}">
<img class="emblem" src="emblem.png"><img class="logo" src="logo.png">
<main><h1>{t1}</h1><h2>{t2}</h2><p class="sub">{sub}</p><div class="info">{info}</div><p class="note">{note}</p><div class="feats">{fx}</div></main>
<div class="bar">{foot}</div>""",encoding='utf-8')
    png = S / f"{slug}.png"
    # Headless Chrome's viewport is shorter than the window it is given, so shoot tall and crop.
    subprocess.run([CHROME, "--headless=new", "--disable-gpu", "--hide-scrollbars", "--allow-file-access-from-files",
                    f"--user-data-dir={S / 'profile'}", "--window-size=1920,1300", "--virtual-time-budget=15000",
                    f"--screenshot={png}", (S / f"{slug}.html").as_uri()], check=True, capture_output=True, timeout=120)
    Image.open(png).convert("RGB").crop((0, 0, 1920, 1080)).save(E / f"{slug}-{VERSIONS.get(slug, 'v3')}.jpg", quality=93)
    print("built", slug)
