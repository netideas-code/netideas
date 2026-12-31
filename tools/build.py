#!/usr/bin/env python3
"""Net Ideas site build. Run from anywhere before every push:  python3 tools/build.py
The .html files in the root are the source (both languages inside, data-l="tr" / data-l="en").
This script refreshes the block between <!--seo--> and <!--/seo--> in each page, then writes
en/ (English only), sitemap.xml and robots.txt. Never edit en/ by hand."""
import re,os,json,html,glob
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));U='https://netideas.studio/'
# page: (TR title, TR description, EN title, EN description)
M={
'index':("Net Ideas | Yaratıcı ve teknik pazarlama ajansı, İstanbul","Marka stratejisi, marka kimliği, web sitesi ve SEO, sosyal medya, AI görünürlüğü ve müşteri kazanımı. Doğru fikir, net sonuç.","Net Ideas | Creative and technical marketing agency","Brand strategy, identity, websites and SEO, social media, AI visibility and lead generation. Right ideas, net results."),
'brand-strategy':("Marka stratejisi | Net Ideas","Markanızı farklı kılan şeyi bulur, tek ve net bir cümleyle anlatırız.","Brand strategy | Net Ideas","We find what makes you different and say it in one clear sentence."),
'identity':("Marka kimliği ve logo tasarımı | Net Ideas","Favicondan tabelaya kadar her yerde çalışan logo ve görsel sistem.","Brand identity and logo design | Net Ideas","A logo and visual system that works everywhere, from favicon to billboard."),
'websites':("Web sitesi tasarımı ve SEO | Net Ideas","Tasarladığımız, kodladığımız ve Google'da bulunur hâle getirdiğimiz hızlı, sade siteler.","Website design and SEO | Net Ideas","Fast, clean websites we design, build and get found on Google."),
'social-media':("Sosyal medya yönetimi | Net Ideas","Instagram ve LinkedIn için içerik fikri, plan ve tasarım.","Social media management | Net Ideas","Content ideas, plans and designs for Instagram and LinkedIn."),
'ai-visibility':("AI görünürlüğü (GEO) | Net Ideas","Markanız ChatGPT, Gemini ve Google AI cevaplarında geçsin.","AI visibility (GEO) | Net Ideas","Get your brand named in answers from ChatGPT, Gemini and Google AI Overviews."),
'lead-generation':("Müşteri kazanımı (lead generation) ve reklam yönetimi | Net Ideas","Google, Meta, LinkedIn ve ChatGPT reklamlarını gerçek müşteri görüşmelerine çeviririz.","Lead generation and ads | Net Ideas","Turn Google, Meta, LinkedIn and ChatGPT ads into real conversations with buyers."),
'work':("Portfolyo | Net Ideas","Tasarladığımız ve kodladığımız markalar: Kompas Watches, GMT Food, Sufizade, Palivor Çiftliği, Nitt Studio.","Portfolio | Net Ideas","Brands we designed and built: Kompas Watches, GMT Food, Sufizade, Palivor Çiftliği, Nitt Studio."),
'case-kompas-watches':("Kompas Watches vaka analizi | Net Ideas","Bir İngiliz saat markasını sıfırdan nasıl kurduk: konumlandırma, kimlik, mağaza ve içerik.","Kompas Watches case study | Net Ideas","How we built a British watch brand from zero: positioning, identity, shop and content."),
'case-gmt-food':("GMT Food vaka analizi | Net Ideas","Bir gıda bileşeni tedarikçisinin sitesini ürün listesinden çözüm rehberine nasıl çevirdik.","GMT Food case study | Net Ideas","How we turned a food ingredient supplier's site from a product list into a problem solver."),
'case-sufizade':("Sufizade vaka analizi | Net Ideas","Osmanlı desenlerinden modern bir mum ve ev kokusu markası: kimlik, koleksiyon ve yeni site.","Sufizade case study | Net Ideas","A modern candle and home scent brand from Ottoman patterns: identity, collection and a new site."),
'case-palivor':("Palivor Çiftliği vaka analizi | Net Ideas","Gıda, konaklama, ev kokuları ve satılık evleri tek dilde anlatan bir çiftlik markası.","Palivor Çiftliği case study | Net Ideas","A farm brand that tells food, stays, home scents and houses for sale in one language."),
'references':("Referanslar | Net Ideas","Net Ideas ile çalışan markalar ve vaka analizleri.","References | Net Ideas","Brands that work with Net Ideas, and our case studies."),
'about':("Hakkımızda | Net Ideas","Net Ideas, Aslan Oral'ın İstanbul'da kurduğu yaratıcı ve teknik pazarlama ajansı. Doğru fikir, net sonuç.","About | Net Ideas","Net Ideas is a creative and technical marketing agency founded by Aslan Oral in Istanbul. Right ideas, net results."),
'contact':("İletişim ve teklif | Net Ideas","Ne lazım olduğunu yazın, size teklif gönderelim. hello@netideas.studio","Contact and quotes | Net Ideas","Tell us what you need and we will send you a quote. hello@netideas.studio"),
'free-audit':("Ücretsiz mini site analizi | Net Ideas","Site adresinizi yazın. Google'da, AI cevaplarında ve telefonda nasıl göründüğünü kısa bir notla gönderelim.","Free mini website audit | Net Ideas","Send us your website. We will reply with a short note on how it looks on Google, in AI answers and on a phone."),
'privacy':("Gizlilik | Net Ideas","Net Ideas hangi bilgiyi neden saklar: form, ziyaret sayacı ve silme isteği.","Privacy | Net Ideas","What Net Ideas keeps and why: forms, the visit counter and deletion requests."),
'resources':("Kaynaklar: rehberler ve kontrol listeleri | Net Ideas","SEO, AI görünürlüğü ve içerik için ücretsiz rehberler, kontrol listesi ve yazılar.","Resources: guides and checklists | Net Ideas","Free guides, a checklist and articles on SEO, AI visibility and content."),
'ai-visibility-checklist':("AI görünürlüğü kontrol listesi: 15 madde | Net Ideas","Siteniz ChatGPT, Gemini ve Google AI cevaplarına hazır mı? 15 maddeyi işaretleyin, eksiklerinizi görün.","AI visibility checklist: 15 points | Net Ideas","Is your site ready for ChatGPT, Gemini and Google AI answers? Tick 15 points and see what is missing."),
'ai-blog':("AI Blog: SEO ve AI araması üzerine notlar | Net Ideas","AI araması, GEO ve SEO üzerine kısa, uygulanabilir yazılar.","AI Blog: notes on SEO and AI search | Net Ideas","Short, practical posts on AI search, GEO and SEO."),
'human-social-media-guide':("Platform platform insan gibi içerik | Net Ideas","Instagram, TikTok, LinkedIn, X, YouTube ve siteniz için kısa içerik rehberi.","Human content, platform by platform | Net Ideas","A short guide to human content on Instagram, TikTok, LinkedIn, X, YouTube and your website."),
'how-to-have-better-geo':("GEO'nu nasıl iyileştirirsin? | Net Ideas","Markanın ChatGPT, Gemini, Perplexity ve Google AI cevaplarında geçmesi için altı pratik adım.","How to have better GEO? | Net Ideas","Six practical steps to get your brand named in ChatGPT, Gemini, Perplexity and Google AI answers."),
'how-to-find-keywords-people-actually-use':("Müşterilerin kullandığı kelimeler nasıl bulunur? | Net Ideas","Gelen kutun, Google önerileri ve Search Console: müşterilerinin gerçekten aradığı kelimeler nerede?","How to find the words your customers use? | Net Ideas","Where to find the real words your customers search with: your inbox, Google autocomplete and Search Console."),
'how-to-make-your-website-fast':("Siteni nasıl hızlandırırsın? | Net Ideas","Telefonda ölç, görselleri küçült, gereksiz kodu sil: siteni hızlandıran adımlar.","How to make your website fast? | Net Ideas","Measure on a phone, shrink images, cut scripts and cache close to your visitors."),
'how-to-win-local-search':("Yerel aramada nasıl kazanırsın? | Net Ideas","Harita sonuçlarında çıkmak için: eksiksiz Google İşletme Profili, cevaplanan yorumlar ve her yerde aynı bilgiler.","How to win local search? | Net Ideas","Show up in map results: a complete Google Business Profile, reviews you answer and the same details everywhere."),
'how-to-write-titles-people-click':("Tıklanan başlık nasıl yazılır? | Net Ideas","Önce konu, kısa ve somut: Google'da tıklanan sayfa başlıkları ve açıklamaları nasıl yazılır?","How to write titles people click? | Net Ideas","How to write page titles and descriptions that get clicked: the thing first, short and specific."),
}
SVC={'brand-strategy':('Marka stratejisi','Brand strategy'),'identity':('Marka kimliği','Brand identity'),'websites':('Web sitesi ve SEO','Websites and SEO'),'social-media':('Sosyal medya yönetimi','Social media'),'ai-visibility':('AI görünürlüğü (GEO)','AI visibility (GEO)'),'lead-generation':('Müşteri kazanımı','Lead generation')}
ORG={"@type":"ProfessionalService","@id":U+"#org","name":"Net Ideas","url":U,"logo":U+"logo-full.svg","image":U+"posts/geo-cover.jpg","email":"hello@netideas.studio","telephone":"+905302325643","slogan":"Right ideas, net results.","address":{"@type":"PostalAddress","addressLocality":"Istanbul","addressCountry":"TR"},"areaServed":"Worldwide","knowsLanguage":["tr","en"],"founder":{"@type":"Person","name":"Aslan Oral","jobTitle":"Founder"},"sameAs":["https://www.linkedin.com/company/netideas","https://www.instagram.com/net__ideas/"]}
if not os.path.exists(R+'/posts/geo-cover.jpg'): ORG.pop('image')
path=lambda p:'' if p=='index' else p
plain=lambda x:re.sub(r'\s+',' ',html.unescape(re.sub(r'<[^>]+>','',x))).strip()
def faq(p,l):
    """the questions of a page (<section class="faq">), read from the page itself"""
    f=f'{R}/{p}.html'
    if not os.path.exists(f): return None
    m=re.search(r'<section class="faq.*?</section>',open(f,encoding='utf8').read(),re.S)
    if not m: return None
    g=lambda x:plain(re.search(r'<span data-l="'+l+r'">(.*?)</span>',x,re.S)[1])
    return {"@type":"FAQPage","mainEntity":[{"@type":"Question","name":g(q),"acceptedAnswer":{"@type":"Answer","text":g(a)}} for q,a in re.findall(r'<summary>(.*?)</summary>(.*?)</details>',m[0],re.S)]}
def seo(p,l):
    tt,td,et,ed=M[p];t,d=(tt,td) if l=='tr' else (et,ed);me=U+('' if l=='tr' else 'en/')+path(p);e=lambda x:html.escape(x,quote=True)
    g=[]
    if p in('index','contact','about'): g.append(dict(ORG,description=M['index'][1 if l=='tr' else 3]))
    if p=='index': g.append({"@type":"WebSite","@id":U+"#site","url":U,"name":"Net Ideas","inLanguage":["tr","en"],"publisher":{"@id":U+"#org"}})
    if p in SVC: g.append({"@type":"Service","name":SVC[p][l=='en'],"description":d,"url":me,"areaServed":"Worldwide","provider":{"@type":"ProfessionalService","@id":U+"#org","name":"Net Ideas","url":U}})
    q=faq(p,l)
    if q: g.append(q)
    if p!='index':
        g.append({"@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"Net Ideas","item":U+('' if l=='tr' else 'en/')},{"@type":"ListItem","position":2,"name":t.split(' | ')[0],"item":me}]})
    o=['<!--seo-->','<!-- edited this page? run: python3 tools/build.py (updates /en and the sitemap) -->']
    if l=='tr':
        # visitors who read English go to /en; crawlers stay on the address they asked for
        o.append("<script>try{var s=localStorage.getItem('ni-lang');if((s==='en'||(!s&&!/^tr/i.test(navigator.language||'tr')))&&!/bot|crawl|spider|google|lighthouse|facebook|whatsapp|preview|slurp/i.test(navigator.userAgent))location.replace('/en'+location.pathname.replace(/(index)?\\.html$/,'')+location.search+location.hash)}catch(e){}</script>")
    o+=[f'<title>{e(t)}</title>',f'<meta name="description" content="{e(d)}">',f'<link rel="canonical" href="{me}">',
        f'<link rel="alternate" hreflang="tr" href="{U+path(p)}">',f'<link rel="alternate" hreflang="en" href="{U}en/{path(p)}">',f'<link rel="alternate" hreflang="x-default" href="{U}en/{path(p)}">',
        f'<meta property="og:title" content="{e(t)}">',f'<meta property="og:description" content="{e(d)}">',f'<meta property="og:url" content="{me}">','<meta property="og:site_name" content="Net Ideas">','<meta property="og:type" content="website">',f'<meta property="og:locale" content="{"tr_TR" if l=="tr" else "en_US"}">',
        *([f'<meta property="og:image" content="{U}og/{p}-{l}.jpg?v={2 if p in("about","lead-generation","case-palivor","work") else 1}">','<meta property="og:image:width" content="1200">','<meta property="og:image:height" content="630">',f'<meta property="og:image:alt" content="{e(t.split(" | ")[0])}">','<meta name="twitter:card" content="summary_large_image">'] if os.path.exists(f'{R}/og/{p}-{l}.jpg') else []),
        '<script type="application/ld+json">'+json.dumps({"@context":"https://schema.org","@graph":g},ensure_ascii=False)+'</script>','<script src="/s.js" defer></script>','<!--/seo-->']
    return '\n'.join(o)
def put(s,p,l):
    b=seo(p,l)
    if '<!--seo-->' in s: return re.sub(r'<!--seo-->.*?<!--/seo-->',lambda m:b,s,count=1,flags=re.S)
    i=s.index('</head>');h=s[:i]
    for r in(r'<title>.*?</title>\n?',r'<meta name="description"[^>]*>\n?',r'<link rel="canonical"[^>]*>\n?',r'<meta property="og:(title|description|url|type|locale|site_name)"[^>]*>\n?'): h=re.sub(r,'',h,flags=re.S)
    m=re.search(r'<meta name="viewport"[^>]*>\n?',h);return h[:m.end()]+b+'\n'+h[m.end():]+s[i:]
def strip(s,l):
    """drop every element marked data-l=l from the markup (scripts and styles are left alone)"""
    out=[];i=0;pat=re.compile(r'<(script|style)\b.*?</\1>|<(\w+)\b[^>]*\bdata-l="'+l+r'"[^>]*>',re.S)
    while True:
        m=pat.search(s,i)
        if not m: out.append(s[i:]);return ''.join(out)
        if m[1]: out.append(s[i:m.end()]);i=m.end();continue
        out.append(s[i:m.start()]);d=1;j=m.end()
        for k in re.finditer(r'<(/?)'+m[2]+r'\b[^>]*>',s[m.end():]):
            d+=-1 if k[1] else 1
            if d==0: j=m.end()+k.end();break
        i=j
def en(s,p):
    s=put(s,p,'en');s=strip(s,'tr')
    s=re.sub(r'<html[^>]*>',lambda m:re.sub(r'lang="tr"','lang="en"',re.sub(r'(class="[^"]*)\btr\b',r'\1en',m[0])),s,count=1)
    s=re.sub(r"""(["'(])((?:work|posts|stage)/|(?:favicon|logo|logo-full)\.svg|eyes-|ideas-(?:720|1440))""",r'\1/\2',s)
    s=s.replace('loading="lazy" data-en','fetchpriority="high"')      # pictures of the English words
    return re.sub(r'(<button[^>]*id="lang"[^>]*>)EN(</button>)',r'\1TR\2',s)
os.makedirs(R+'/en',exist_ok=True)
for f in glob.glob(R+'/en/*.html'): os.remove(f)
have=[f[:-5] for f in sorted(os.listdir(R)) if f.endswith('.html') and not f.startswith('google') and f!='404.html']      # (404.html holds both languages itself)
for p in have:
    if p not in M: print('!! no title/description in tools/build.py for',p,'(page skipped)');continue
    f=f'{R}/{p}.html';s=put(open(f).read(),p,'tr');open(f,'w').write(s);open(f'{R}/en/{p}.html','w').write(en(s,p))
x=['<?xml version="1.0" encoding="UTF-8"?>','<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">']
for p in M:
    if p in have:
        a,b=U+path(p),U+'en/'+path(p)
        for u in(a,b): x.append(f'<url><loc>{u}</loc><xhtml:link rel="alternate" hreflang="tr" href="{a}"/><xhtml:link rel="alternate" hreflang="en" href="{b}"/></url>')
open(R+'/sitemap.xml','w').write('\n'.join(x+['</urlset>'])+'\n')
open(R+'/robots.txt','w').write('User-agent: *\nAllow: /\n\nSitemap: '+U+'sitemap.xml\n')
print('ok',len(have),'pages, tr + en')
