# Vẽ lại public/og-cover.png (ảnh xem trước 1200×630 khi chia sẻ link). Cần Python 3 và Pillow có libraqm.
# Chạy: python3 scripts/og-cover.py .
import sys
from PIL import Image, ImageDraw, ImageFont
root=sys.argv[1]
W,H=1200,630
img=Image.new("RGB",(W,H),"#e7e0d2")
d=ImageDraw.Draw(img)
d.rounded_rectangle((40,40,W-40,H-40),radius=36,fill="#f7f3ea",outline="#ddd2c0",width=3)
icon=Image.open(f"{root}/public/icon-512.png").convert("RGBA").resize((300,300),Image.LANCZOS)
img.paste(icon,(90,150),icon)
b=f"{root}/public/fonts/be-vietnam-pro-600.woff2"; r=f"{root}/public/fonts/be-vietnam-pro-400.woff2"
L=lambda w: f"{root}/public/fonts/be-vietnam-pro-latin-{w}.woff2"
def F(p,s):
    w="600" if p.endswith("600.woff2") else "400"
    return (ImageFont.truetype(p,s), ImageFont.truetype(L(w),s))
def has(font,c):
    return c==" " or font.getmask(c).getbbox() is not None
def text(xy,t,font,fill):
    vi,la=font
    x,y=xy
    run="";cur=None
    def flush():
        nonlocal x,run
        if run:
            d.text((x,y),run,font=cur,fill=fill); x+=cur.getlength(run); run=""
    for c in t:
        f=la if has(la,c) else vi
        if c==" " and cur is not None: f=cur
        if f is not cur: flush(); cur=f
        run+=c
    flush()
x=450
text((x,150),"Bàn Toán",font=F(b,96),fill="#1c1915")
text((x,282),"Không chỉ giải được bài toán,",font=F(b,40),fill="#8d3d32")
text((x,334),"mà còn hiểu được Toán học.",font=F(b,40),fill="#0e6b5e")
text((x,420),"Toán lớp 1–12: bài học có ví dụ,",font=F(r,32),fill="#4e493f")
text((x,462),"hình kéo thả và lời giải từng bước.",font=F(r,32),fill="#4e493f")
img.quantize(colors=96,method=Image.Quantize.MEDIANCUT).save(f"{root}/public/og-cover.png",optimize=True)
