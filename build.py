from pathlib import Path
from html import escape
import os
import shutil
from urllib.parse import urlsplit

out = Path('dist')
host = (os.getenv('SITE_URL') or os.getenv('URL') or 'http://localhost:8000').rstrip('/')
origin = urlsplit(host)
if (origin.scheme not in ('http', 'https') or not origin.hostname or origin.username
    or origin.path or origin.query or origin.fragment or any(c in host for c in '"<> &')):
    raise ValueError('Use an absolute site origin without a path')
if os.getenv('CONTEXT') == 'production' and origin.scheme != 'https':
    raise ValueError('Set SITE_URL to the production HTTPS origin')
if out.is_dir():
    shutil.rmtree(out)
shutil.copytree('assets', out)
name='Bohdan Moskovchenko'
git='https://github.com/BogdanMosok'
branch=git+'/portfolio/tree/'
linkedin='https://www.linkedin.com/in/bohdan-moskovchenko-733b60428/'
email='bogdanmosok@gmail.com'
mark='<svg width="48" height="32" viewBox="0 0 48 32" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="M1 3h10q10 0 10 7 0 4-4 5 5 1 5 6 0 8-11 8H1zm6 5v5h4q4 0 4-2.6T11 8zm0 10v6h5q4 0 4-3t-4-3z"/><path d="M21 3h6l7 12 7-12h6v26h-6V13l-7 12-7-12v16h-5V3Z"/></svg>'
def icon(d):return f'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">{d}</svg>'
down=icon('<path d="M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5"/>')
moon=icon('<path d="M20.7 14A9 9 0 0 1 10 3.3 9 9 0 1 0 20.7 14Z"/>')
sun=icon('<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1"/>')
globe=icon('<circle cx="12" cy="12" r="9.5"/><ellipse cx="12" cy="12" rx="4" ry="9.5"/><path d="M3 12h18"/>')
def url(k,l):return ('/pl/' if l=='pl' else '/')+(k+'/' if k else '')
for lang in ['en','pl']:
 def t(a,b):return a if lang=='en' else b
 def u(k):return url(k,lang)
 nav=dict(zip(['','about','projects','skills','education','resume','contact'],t(['Home','About me','Projects','Skills','Education','Resume','Contact'],['Start','O mnie','Projekty','Umiejętności','Edukacja','CV','Kontakt'])))
 def a(h,label,cls='',attrs=''):return f'<a href="{h}" class="{cls}" {attrs}>{label}</a>'
 def link(k,label='',cls=''):return a(u(k),label or nav[k],cls)
 def cv(l):return '/CV_'+l.upper()+'_v2.pdf'
 def dl(l):return a(cv(l),down+t('Download CV','Pobierz CV')+(' ('+l.upper()+')' if l!=lang else ''),'btn secondary',f'download="Bohdan_Moskovchenko_{l.upper()}.pdf"')
 def buttons(*items):return '<div class="actions">'+''.join(items)+'</div>'
 def rows(items):return '<dl>'+''.join(f'<div><dt>{h}</dt><dd>{v}</dd></div>' for h,v in items)+'</dl>'
 def section(title,body):return f'<section><h2>{title}</h2>{body}</section>'
 def start(title,desc,extra=''):return f'<div class="intro"><h1>{title}</h1><p>{desc}</p>{extra}</div>'
 other=t('pl','en')
 city=t('Gdańsk, Poland','Gdańsk, Polska')
 about=t('I study Computer Science at WSB Merito University in Gdańsk. I’m looking for my first commercial role as a frontend developer.','Studiuję informatykę na Uniwersytecie WSB Merito w Gdańsku. Szukam pierwszej pracy komercyjnej jako frontend developer.')
 projects=[
 ('fofood','Fofood','fofoodproject',branch+'Fofood','React 19 · TypeScript · React Router · SCSS · GSAP',t('Bakery storefront','Sklep z wypiekami'),t('A bakery shop where you can filter products by category and save favorites for later.','Sklep z wypiekami, w którym można filtrować produkty według kategorii i dodawać je do ulubionych.'),t('I used React Router to give products, the blog, favorites and the cart their own pages. I stored the cart and favorites in localStorage so they survive a page refresh.','W React Router przygotowałem osobne strony produktów, bloga, ulubionych i koszyka. Koszyk i ulubione zapisuję w localStorage, więc odświeżenie strony nie usuwa wyboru.'),t('I added GSAP transitions that respect the reduced motion setting on the visitor’s device.','Animacje GSAP uwzględniają ustawienie ograniczenia ruchu na urządzeniu użytkownika.')),
 ('quickqr','QuickQR Tools','quickqr-tools',git+'/qr-code-studio','React · TypeScript · Vite · SCSS',t('QR code generator','Generator kodów QR'),t('A browser tool for turning links, plain text and Wi-Fi credentials into QR codes.','Narzędzie do tworzenia kodów QR z linków, tekstu i danych sieci Wi-Fi.'),t('I built a live preview that updates as you change the size, foreground or background. You can save the result as a PNG.','Przygotowałem podgląd, który aktualizuje się po zmianie rozmiaru, koloru kodu lub tła. Gotowy kod można zapisać jako PNG.'),t('The browser generates the code locally, so the text and Wi-Fi password stay on the device.','Przeglądarka generuje kod lokalnie, więc tekst i hasło do sieci Wi-Fi pozostają na urządzeniu.')),
 ('cheffest','ChefFest','cheffproject',branch+'cheffest-project','React 19 · Vite · SCSS · React Icons',t('Restaurant website','Strona restauracji'),t('A restaurant website with a menu, customer reviews and location information.','Strona restauracji z menu, opiniami gości i informacjami o lokalizacji.'),t('I split the menu into category tabs and built reusable React components for dish cards, reviews and restaurant details.','Podzieliłem menu na zakładki według kategorii. Przygotowałem komponenty React dla kart dań, opinii i informacji o restauracji.'),t('The order and newsletter buttons are visual examples. They do not submit orders or signups.','Przyciski zamówień i newslettera pokazują wygląd interfejsu. Nie wysyłają zamówień ani zgłoszeń.')),
 ('recidiviz','Recidiviz','recidiviz',branch+'Recidiviz-project','React 19 · JavaScript · Vite · SCSS',t('Nonprofit landing page','Strona organizacji non profit'),t('A single-page React demo showing how Recidiviz uses data to support criminal justice reform.','Jednostronicowe demo w React pokazujące, jak Recidiviz wykorzystuje dane do wspierania reformy wymiaru sprawiedliwości.'),t('I split the page into React components for the introduction, partners, press coverage and locations. Each section has its own SCSS styles.','Podzieliłem stronę na komponenty React dla wprowadzenia, partnerów, publikacji prasowych i lokalizacji. Każda sekcja ma własne style SCSS.'),t('The demo focuses on layout and typography. The navigation and login links are placeholders.','Demo prezentuje układ strony i typografię. Linki w menu i przycisk logowania są elementami pokazowymi.')),
 ('greenshop','GreenShop','',branch+'full-stack-greenshop-project','React 19 · TypeScript · Django REST Framework',t('Plant shop in development','Sklep z roślinami w budowie'),t('An online plant shop with a filterable catalog. The project is still in development.','Sklep internetowy z katalogiem roślin. Projekt jest w trakcie rozwoju.'),t('I built a responsive catalog with filters for category, size and price. Shoppers can narrow the product list without leaving the catalog.','Stworzyłem responsywny katalog z filtrami kategorii, rozmiaru i ceny. Można zawęzić listę produktów bez opuszczania katalogu.'),t('I connected the product and category views to existing Django REST endpoints.','Połączyłem widoki produktów i kategorii z istniejącymi endpointami Django REST.')),
 ('weatherapp','WeatherApp','',git+'/WeatherApp','JavaScript · HTML5 · CSS3 · Git · Trello',t('Team weather dashboard','Panel pogodowy zespołu'),t('A five-person university project for looking up weather conditions by city using sample data.','Projekt uczelniany pięcioosobowego zespołu do sprawdzania pogody w wybranym mieście z użyciem danych testowych.'),t('I wrote UIUpdater, the module that updates the date, temperature, humidity, wind and pressure on screen.','Napisałem moduł UIUpdater, który aktualizuje datę, temperaturę, wilgotność, wiatr i ciśnienie na ekranie.'),t('I also handled city search and sidebar navigation. The team merged my changes in pull request #4.','Odpowiadałem też za wyszukiwanie miast i nawigację boczną. Zespół przyjął moje zmiany w pull requeście nr 4.'))]
 def shot(k,n,full=False):
  return f'<div class="shot {k}"><img width="{1363 if k=='recidiviz' else 1348 if k in ['greenshop','weatherapp'] else 1332}" height="{866 if k=='recidiviz' else 753 if k=='greenshop' else 926 if k=='weatherapp' else 846}" src="/{k}.jpg" alt="{n} {t("interface","– widok strony")}" loading="{"eager" if full else "lazy"}"></div>'
 def cards(ps,level=3):return '<div class="cards">'+''.join(link('projects/'+k,shot(k,n)+f'<h{level}>{n}</h{level}><span>{cat}</span>','story') for k,n,_,_,_,cat,*rest in ps)+'</div>'
 def band():return '<section class="band"><h2>'+t('Get in touch','Porozmawiajmy')+'</h2>'+link('contact',t('Contact me','Napisz do mnie'),'btn')+'</section>'
 roles=t('Junior Frontend Developer','Junior Frontend Developer')
 hero=t('I’m a frontend developer based in Gdańsk, Poland. I build responsive web apps with React and TypeScript.','Jestem frontend developerem z Gdańska. Tworzę responsywne aplikacje internetowe w React i TypeScript.')
 langlist=t('Ukrainian (native), English (B2), Polish (B1)','Ukraiński (ojczysty), angielski (B2), polski (B1)')
 degree=t('Computer Science, Bachelor of Engineering','Informatyka, studia inżynierskie')
 uni=t('WSB Merito University in Gdańsk','Uniwersytet WSB Merito w Gdańsku')
 dates=t('October 2024 – present','Październik 2024 – obecnie')
 grad=t('Expected graduation in March 2028','Planowane ukończenie w marcu 2028 r.')
 pages={}
 pages['']=(roles,hero,f'<div class="hero"><div><h1>{name}</h1><p>{hero}</p>'+buttons(link('projects',t('View projects','Zobacz projekty'),'btn'),dl(lang))+'</div><canvas id="art" width="1200" height="800" aria-hidden="true"></canvas></div><section><div class="spread"><h2>'+t('Selected projects','Wybrane projekty')+'</h2>'+link('projects',t('View all','Zobacz wszystkie'),'more')+'</div>'+cards(projects[:3])+'</section>'+band())
 pages['projects']=(nav['projects'],t('Stores, a nonprofit website, a QR generator and a team weather app.','Sklepy, strona organizacji non profit, generator kodów QR i zespołowa aplikacja pogodowa.'),start(nav['projects'],t('Personal projects and university coursework. Open a project to see what I built and explore the code.','Projekty własne i uczelniane. Wybierz projekt, aby poznać mój wkład i zobaczyć kod.'))+cards(projects,2)+band())
 for k,n,d,g,stack,cat,desc,p,q in projects:
  actions=[a('https://'+d+'.netlify.app/',t('Live demo','Zobacz demo'),'btn')] if d else []
  actions.append(a(g,'GitHub','btn secondary' if d else 'btn'))
  if k=='weatherapp':actions.append(a('https://github.com/Will-be-fine1/WeatherApp/pull/4','Pull request #4','btn secondary'))
  pages['projects/'+k]=(n,desc,'<div class="detail"><div>'+link('projects',nav['projects'],'more')+f'<h1>{n}</h1><p>{desc}</p>'+buttons(*actions)+'</div>'+shot(k,n,True)+'</div>'+section(t('My contribution','Mój wkład'),f'<p>{p}</p><p>{q}</p>'+rows([(t('Technologies','Technologie'),stack)]))+section(t('More projects','Inne projekty'),cards([v for v in projects if v[0]!=k][:3])))
 skills=[('Frontend','React, TypeScript, JavaScript (ES6+), React Router, HTML5, CSS3'),(t('Styling and motion','Style i animacje'),'Sass / SCSS, Tailwind CSS, Bootstrap, GSAP, ScrollTrigger'),(t('Backend and data','Backend i dane'),'Python, Django, Django REST Framework, REST API, SQL, PostgreSQL'),(t('Tools','Narzędzia'),'Git, GitHub, VS Code, Figma, Vite, Netlify, OpenAI Codex')]
 pages['about']=(nav['about'],about,start(t('Hi, I’m Bohdan','Cześć, jestem Bohdan'),about)+section(t('How I work','Jak pracuję'),'<p>'+t('I like working on the small decisions that make an interface useful. In Fofood, that meant keeping the cart intact after a refresh. In QuickQR Tools, it meant letting someone create a Wi-Fi code without sending their password to a server.','Lubię pracować nad szczegółami, które ułatwiają korzystanie z aplikacji. W Fofood zadbałem o zachowanie koszyka po odświeżeniu strony. W QuickQR Tools można wygenerować kod Wi-Fi bez wysyłania hasła na serwer.')+'</p>'+rows([(t('Location','Lokalizacja'),city),(t('Languages','Języki'),langlist)])+buttons(link('skills',cls='btn secondary'),link('education',cls='btn secondary')))+band())
 pages['skills']=(nav['skills'],hero,start(nav['skills'],t('I work mainly in React and TypeScript. In GreenShop I also connect the interface to a Django REST API.','Pracuję głównie w React i TypeScript. W GreenShop łączę też interfejs z API opartym na Django REST Framework.'))+rows(skills)+section(t('Skills in practice','Umiejętności w praktyce'),cards(projects[3:])))
 pages['education']=(nav['education'],uni+' · '+degree,start(nav['education'],uni)+rows([(t('Degree program','Kierunek'),degree),(t('Study period','Okres studiów'),dates),(t('Graduation','Ukończenie studiów'),grad)])+section(t('Team coursework','Projekt zespołowy'),'<p>'+projects[-1][6]+' '+projects[-1][7]+'</p>'+link('projects/weatherapp','WeatherApp','btn secondary')))
 pages['resume']=(nav['resume'],about,start(nav['resume'],name+' · '+roles,buttons(dl(lang),dl(other)))+rows([(nav['education'],uni+'<br>'+degree+'<br>'+dates+' · '+grad),(t('Languages','Języki'),langlist)]+skills)+section(nav['projects'],rows([(link('projects/'+k,n,'more'),desc) for k,n,_,_,_,_,desc,*z in projects])))
 pages['contact']=(nav['contact'],about,start(t('Get in touch','Kontakt'),t('I’m looking for a junior frontend role or an internship. If your team works with React or TypeScript, I’d love to hear about the project.','Szukam stażu lub pracy jako junior frontend developer. Jeśli Twój zespół pracuje z React lub TypeScript, chętnie poznam Wasz projekt.'),buttons(a('mailto:'+email,email,'btn','id="email"'),f'<button id="copy" class="btn secondary" aria-live="polite" data-ok="{t("Copied","Skopiowano")}" data-manual="{t("Select and copy","Zaznacz i skopiuj")}">{t("Copy email","Kopiuj e-mail")}</button>'))+rows([('GitHub',a(git,'BogdanMosok','more')),('LinkedIn',a(linkedin,name,'more')),(t('Location','Lokalizacja'),city)]))
 for k,(title,desc,body) in pages.items():
  mainnav=''.join(a(u(key),v,'','aria-current="page"' if key==k.split('/')[0] else '') for key,v in nav.items())
  brand=a(u(''),mark,'brand',f'aria-label="{name} – {nav[""]}"')
  langlink=a(url(k,other),globe+other.upper(),'language',f'hreflang="{other}" aria-label="{t("Polski","English")}"')
  menu=icon('<path d="M3 8h18M3 16h18"/>')
  close=icon('<path d="m5 5 14 14m0-14L5 19"/>')
  head=f'<header>{brand}<nav>{mainnav}</nav><div class="tools">{langlink}<button id="theme" aria-label="{t("Dark theme","Ciemny motyw")}">{moon}{sun}</button><button id="menu" aria-label="Menu" aria-haspopup="dialog">{menu}</button></div></header><dialog aria-label="Menu"><button aria-label="{t("Close","Zamknij")}">{close}</button><nav>{mainnav}</nav></dialog>'
  foot='<footer><div class="columns">'+''.join(f'<details open><summary>{h}</summary>{ls}</details>' for h,ls in [(t('Profile','Profil'),link('about')+link('skills')+link('education')),(nav['projects'],link('projects')+a(git+'/portfolio','GitHub')),(nav['resume'],a(cv('en'),'English PDF')+a(cv('pl'),'Polski PDF')),(nav['contact'],a('mailto:'+email,'E-mail')+a(linkedin,'LinkedIn')),(t('Language','Język'),a(url(k,'en'),'English')+a(url(k,'pl'),'Polski'))])+f'</div><div class="spread">{brand}<small>© 2026 {name}</small></div></footer>'
  path=out/u(k).strip('/')
  path.mkdir(exist_ok=True,parents=True)
  full=escape(title+' · '+name)
  (path/'index.html').write_text(f'''<!doctype html><html lang="{lang}"><head><meta charset="utf-8"><meta property="og:locale" content="{t('en_US','pl_PL')}"><meta name="viewport" content="width=device-width, initial-scale=1"><title>{full}</title>
<meta name="description" content="{escape(desc)}"><meta property="og:title" content="{full}"><meta property="og:description" content="{escape(desc)}"><meta property="og:url" content="{host+u(k)}"><meta property="og:type" content="website"><meta property="og:image" content="{host}/{k.split('/')[-1] if '/' in k else 'fofood'}.jpg">
<link rel="canonical" href="{host+u(k)}"><link rel="alternate" hreflang="pl" href="{host+url(k,'pl')}"><link rel="alternate" hreflang="en" href="{host+url(k,'en')}"><link rel="icon" href="/bm.svg"><link rel="preload" href="/Inter.woff2" as="font" type="font/woff2" crossorigin><script>try{{document.documentElement.dataset.theme=localStorage.appearance||'light'}}catch{{}}</script><link rel="stylesheet" href="/style.css"><script defer src="/app.js"></script></head><body><a class="skip" href="#main">{t("Skip to content","Przejdź do treści")}</a>{head}<main id="main">{body}</main>{foot}</body></html>''', encoding='utf-8')
(out/'404.html').write_text("""<!doctype html><html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex">
<title>404 · Bohdan Moskovchenko</title><link rel="icon" href="/bm.svg"><link rel="stylesheet" href="/style.css">
<script>try{document.documentElement.dataset.theme=localStorage.appearance||'light'}catch{}</script></head>
<body><main class="intro"><h1>404</h1><p>Page not found. <span lang="pl">Nie znaleziono strony.</span></p>
<div class="actions"><a class="btn" href="/">Home</a><a class="btn secondary" lang="pl" href="/pl/">Strona główna</a></div>
</main></body></html>""", encoding="utf-8")
(out/'sitemap.xml').write_text('<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+''.join('<url><loc>'+host+url(k,l)+'</loc></url>' for k in pages for l in ['en','pl'])+'</urlset>', encoding="utf-8")
(out/'robots.txt').write_text('User-agent: *\nAllow: /\nSitemap: '+host+'/sitemap.xml\n', encoding="utf-8")
