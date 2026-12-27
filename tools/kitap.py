#!/usr/bin/env python3
"""Private booklets on netideas.studio, reachable only with their link.

  python3 tools/kitap.py ekle <book> "<title>"              new book, prints its link
  python3 tools/kitap.py ekle <book> "<title>" --link <link>  new content, the same link
  python3 tools/kitap.py sil <link or id>                    closes a link

<book> is a folder with index.html and its files (the book keeps its own viewer, keys and page change),
a PDF, or a folder of page pictures (these get the plain Net Ideas viewer).
Everything is encrypted (AES-GCM). The key is only in the link, after #. This repo is public:
never write a link, a key or a client's name into a file, a file name or a commit message here."""
import sys,os,re,json,glob,math,base64,secrets,shutil,mimetypes,subprocess,tempfile,io
from cryptography.hazmat.primitives.ciphers.aead import AESGCM
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__))); T=R+'/tools/kitap'; rd=lambda p:open(p,encoding='utf8').read()
b64=lambda f:base64.b64encode(open(f,'rb').read()).decode()
IMG=('.webp','.png','.jpg','.jpeg','.gif','.avif','.svg')
def own(src):
    """a folder with index.html: css, scripts and fonts go into the page, pictures stay files of their own"""
    s=rd(src+'/index.html'); has=lambda p:os.path.isfile(os.path.join(src,p))
    def css(c,base):
        def u(m):
            p=os.path.normpath(os.path.join(base,m[1].strip('"\' ').split('?')[0].split('#')[0]))
            return 'url(data:%s;base64,%s)'%(mimetypes.guess_type(p)[0] or 'font/woff2',b64(os.path.join(src,p))) if has(p) else m[0]
        return re.sub(r'url\(([^)]+)\)',lambda m:m[0] if re.match(r'["\' ]*(data:|https?:|#)',m[1]) else u(m),c)
    s=re.sub(r'<style([^>]*)>(.*?)</style>',lambda m:f'<style{m[1]}>{css(m[2],"")}</style>',s,flags=re.S)
    s=re.sub(r'<link\b[^>]*rel="?stylesheet"?[^>]*>',lambda m:(lambda h:f'<style>{css(rd(os.path.join(src,h)),os.path.dirname(h))}</style>' if has(h) else m[0])(re.search(r'href="([^"]+)"',m[0])[1]),s)
    s=re.sub(r'<script([^>]*)\ssrc="([^"]+)"([^>]*)></script>',lambda m:f'<script{re.sub(" (defer|async)","",m[1]+m[3])}>'+rd(os.path.join(src,m[2])).replace('</script','<\\/script')+'</script>' if has(m[2]) else m[0],s)
    s=re.sub(r'style="([^"]*url\([^"]*)"',lambda m:'style="'+css(m[1],'')+'"',s)
    s=re.sub(r'<meta name="(?:claude:search|description)"[^>]*>','',s)
    s=re.sub(r'<link\b[^>]*rel="?preload"?[^>]*>',lambda m:'' if has((re.search(r'href="([^"]+)"',m[0]) or [0,''])[1]) else m[0],s)
    F={os.path.relpath(f,src):open(f,'rb').read() for f in glob.glob(src+'/**/*',recursive=True) if os.path.isfile(f) and f.lower().endswith(IMG+('.mp4','.webm'))}
    for d in sorted({p.split('/')[0] for p in F if '/' in p}): s=re.sub(r'(\s)src="('+re.escape(d)+'/)',r'\1data-k="\2',s)
    s=s.replace(".getAttribute('src')",".dataset.k").replace('.getAttribute("src")','.dataset.k')
    return s,F
def plain(src,title):
    """a PDF or page pictures: the plain viewer"""
    from PIL import Image
    if src.lower().endswith('.pdf'):
        t=tempfile.mkdtemp(); subprocess.run(['pdftoppm','-scale-to-x','1500','-scale-to-y','-1','-png',src,t+'/p'],check=True); L=sorted(glob.glob(t+'/*.png'))
    else: L=sorted(f for f in glob.glob(src+'/*') if f.lower().endswith(IMG))
    F={}; th=[]; tw=220; cols=6
    def webp(i,q): b=io.BytesIO(); i.save(b,'WEBP',quality=q,method=5); return b.getvalue()
    for n,f in enumerate(L,1):
        i=Image.open(f).convert('RGB')
        if n==1: W,H=i.size
        F[f'p/{n}.webp']=open(f,'rb').read() if f.endswith('.webp') else webp(i,84); th.append(i.resize((tw,round(tw*H/W)),Image.LANCZOS))
    h=th[0].height; S=Image.new('RGB',(tw*cols,h*math.ceil(len(L)/cols)),'white')
    for k,i in enumerate(th): S.paste(i,(k%cols*tw,k//cols*h))
    F['t.webp']=webp(S,72); c=re.sub(r'url\(F/([\w.]+)\)',lambda m:'url(data:font/woff2;base64,'+b64(R+'/f/'+m[1])+')',rd(T+'/sade.css'))
    B='{title:%s,n:%d,w:%d,h:%d,cols:%d,sheet:"t.webp",pages:n=>"p/"+n+".webp"}'%(json.dumps(title,ensure_ascii=False).replace('<','\\u003c'),len(L),W,H,cols)
    s=rd(T+'/sade.html').replace('/*CSS*/',c).replace('<!--LOGO-->',rd(R+'/logo.svg')).replace('/*BOOK*/',B).replace('/*JS*/',rd(T+'/sade.js'))
    return s,F
def link_parts(l): m=re.search(r'/k/([a-z0-9]+)/?#([\w-]{22})',l); return (m[1],base64.urlsafe_b64decode(m[2]+'==')) if m else sys.exit('this is not a booklet link')
def ekle(src,title,link=None):
    id,K=link_parts(link) if link else (''.join(secrets.choice('abcdefghjkmnpqrstuvwxyz23456789') for _ in range(12)),secrets.token_bytes(16))
    O=f'{R}/k/{id}'
    if link and os.path.exists(O+'/m.bin'):
        b=open(O+'/m.bin','rb').read(); AESGCM(K).decrypt(b[:12],b[12:],None)   # stops here if the key is not this book's
    s,F=own(src) if os.path.isdir(src) and os.path.exists(src+'/index.html') else plain(src,title)
    s=re.sub(r'<head[^>]*>',lambda m:m[0]+'<base target="_blank"><script>'+rd(T+'/kanca.js')+'</script>',s,count=1)
    shutil.rmtree(O,ignore_errors=True); os.makedirs(O); A=AESGCM(K); used=set()
    def put(b,n=None):
        while not n or n in used: n=secrets.token_hex(5)
        used.add(n); iv=secrets.token_bytes(12); open(f'{O}/{n}.bin','wb').write(iv+A.encrypt(iv,b,None)); return n
    M={p:[put(b),mimetypes.guess_type(p)[0] or 'image/webp'] for p,b in F.items()}
    lang=(re.search(r'<html[^>]*lang="(\w\w)',s) or [0,'tr'])[1]
    put(json.dumps({'title':title,'lang':lang,'page':put(s.encode()),'files':M},ensure_ascii=False).encode(),'m')
    shutil.copy(T+'/kapi.html',O+'/index.html')
    print(f'{len(F)} files, {sum(os.path.getsize(f) for f in glob.glob(O+"/*"))/1e6:.1f} MB'); print(f'https://netideas.studio/k/{id}/#'+base64.urlsafe_b64encode(K).decode().rstrip('='))
def sil(l):
    id=re.search(r'(?:/k/)?([a-z0-9]{8,})/?(?:#.*)?$',l)[1]; O=f'{R}/k/{id}'
    if not os.path.isdir(O): sys.exit('no such book')
    shutil.rmtree(O); print('closed')
if __name__=='__main__':
    a=sys.argv[1:]; mimetypes.add_type('image/webp','.webp'); mimetypes.add_type('font/woff2','.woff2')
    if a[:1]==['ekle'] and len(a) in (3,5): ekle(a[1].rstrip('/'),a[2],a[4] if len(a)==5 and a[3]=='--link' else None)
    elif a[:1]==['sil'] and len(a)==2: sil(a[1])
    else: sys.exit(__doc__)
