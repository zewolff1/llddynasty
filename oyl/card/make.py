# Builds the share-card images + stub pages. Put the league logo at oyl/card/logo.png (square) and re-run: python3 oyl/card/make.py
import os
from PIL import Image, ImageDraw, ImageFont
D=os.path.dirname(os.path.abspath(__file__)); O=os.path.dirname(D)
P='/usr/share/fonts/truetype/google-fonts/Poppins-Bold.ttf'
STAGES=[('race','Playoff Race'),('r1','Playoffs · Round 1'),('r2','Playoffs · Round 2'),('r3','Championship Game')]
W,H=1200,630; S=360
logo=None
lp=os.path.join(D,'logo.png')
if os.path.exists(lp): logo=Image.open(lp).convert('RGBA').resize((S,S),Image.LANCZOS)
else:
    logo=Image.new('RGBA',(S,S),(30,45,90,255)); d=ImageDraw.Draw(logo)
    f=ImageFont.truetype(P,140); w=d.textlength('OYL',font=f); d.text(((S-w)/2,S/2-100),'OYL',font=f,fill=(255,255,255,255))
mask=Image.new('L',(S*2,S*2),0); ImageDraw.Draw(mask).ellipse((0,0,S*2-1,S*2-1),fill=255); mask=mask.resize((S,S),Image.LANCZOS)
for k,t in STAGES:
    im=Image.new('RGB',(W,H),(10,16,38)); d=ImageDraw.Draw(im)
    for y in range(H):
        c=int(10+22*y/H); d.line([(0,y),(W,y)],fill=(c,c+8,38+int(40*y/H)))
    ring=Image.new('RGBA',(S+20,S+20),(0,0,0,0)); ImageDraw.Draw(ring).ellipse((0,0,S+19,S+19),fill=(240,180,40,255))
    im.paste(ring,((W-S-20)//2,28),ring); im.paste(logo,((W-S)//2,38),mask)
    f=ImageFont.truetype(P,92 if len(t)<20 else 80); w=d.textlength(t,font=f)
    d.text(((W-w)/2,455),t,font=f,fill=(255,255,255))
    im.save(os.path.join(D,'og-%s.png'%k),optimize=True)
    open(os.path.join(D,'%s.html'%k),'w').write('<!doctype html><html><head><meta charset="utf-8"><title>%s</title><meta name="robots" content="noindex"><meta property="og:type" content="website"><meta property="og:title" content="%s"><meta property="og:description" content="Out of Your League"><meta property="og:image" content="https://zewolff1.github.io/llddynasty/oyl/card/og-%s.png"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="%s"><meta name="twitter:image" content="https://zewolff1.github.io/llddynasty/oyl/card/og-%s.png"><script>location.replace("../index.html"+location.search+location.hash)</script></head><body><a href="../index.html">Open</a></body></html>'%(t,t,k,t,k))
