# Builds public/site/data/maladies-fiches.js from .lovable/fiches-work.jsonl (generated disease texts).
import json
from pathlib import Path
F={}
for l in open('/dev-server/.lovable/fiches-work.jsonl'):
  d=json.loads(l); k=d.pop('key'); F[k]=d
for d in F.values():
  image=d.get('im')
  if not image:
    continue
  pointer=Path('/dev-server/public/site/assets/img/maladies')/(image+'.asset.json')
  if pointer.exists():
    d['im']=json.loads(pointer.read_text())['url']
with open('/dev-server/public/site/data/maladies-fiches.js','w') as f:
  f.write('/* Fiches détaillées par maladie, clé « espèce|nom » : d présentation, sy symptômes, ca causes, pg premiers gestes, pr prévention, im photo (assets/img/maladies). */\nconst FICHES='+json.dumps(F,ensure_ascii=False,separators=(',',':'))+';\n')
print(len(F))
