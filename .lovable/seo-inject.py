# Adds JSON-LD (Organization, WebSite, BreadcrumbList, page type) and a visible breadcrumb to static pages. Idempotent.
import json,re,pathlib
B="https://vetocare.space"
P={"a-propos":("À propos","AboutPage"),"animaux":("Animaux","CollectionPage"),"conditions":("Conditions d’utilisation","WebPage"),
"conseils":("Conseils","CollectionPage"),"maladies":("Maladies","MedicalWebPage"),"mentions-legales":("Mentions légales","WebPage"),
"politique-confidentialite":("Politique de confidentialité","WebPage"),"quiz":("Quiz","WebPage")}
org={"@type":"Organization","@id":B+"/#org","name":"VetoCare","url":B+"/","logo":B+"/icon-512.png"}
site={"@type":"WebSite","@id":B+"/#site","name":"VetoCare","url":B+"/","inLanguage":"fr","publisher":{"@id":B+"/#org"}}
for f in pathlib.Path("public/site").glob("*.html"):
  s=f.read_text(); s=re.sub(r'<script type="application/ld\+json" data-vc>.*?</script>','',s,flags=re.S); s=re.sub(r'<nav class="vc-bc".*?</nav>','',s,flags=re.S)
  k=f.stem; g=[org,site]
  if k in P:
    name,typ=P[k]; url=f"{B}/site/{k}"
    t=re.search(r'<title>([^<]*)',s).group(1); d=(re.search(r'name="description" content="([^"]*)',s) or [None,""])[1]
    pg={"@type":typ,"url":url,"name":t,"description":d,"inLanguage":"fr","isPartOf":{"@id":B+"/#site"},"publisher":{"@id":B+"/#org"},"dateModified":"2026-12-09"}
    if typ=="MedicalWebPage": pg["audience"]={"@type":"Audience","audienceType":"Éleveurs, étudiants et propriétaires d’animaux"}
    g+=[pg,{"@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"Accueil","item":B+"/"},{"@type":"ListItem","position":2,"name":name,"item":url}]}]
    bc=f'<nav class="vc-bc" aria-label="Fil d’Ariane" style="max-width:1180px;margin:12px auto 0;padding:0 20px;font-size:.9rem"><a href="/" style="color:inherit">Accueil</a> <span aria-hidden="true">›</span> <span aria-current="page">{name}</span></nav>'
    s=s.replace("<main",bc+"<main",1) if "<main>" in s or "<main " in s else s
  ld='<script type="application/ld+json" data-vc>'+json.dumps({"@context":"https://schema.org","@graph":g},ensure_ascii=False)+'</script>'
  s=s.replace("</head>",ld+"</head>",1); f.write_text(s)
