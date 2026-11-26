import sys, json
sys.path.insert(0,'/Users/Apple/Desktop/YoFluent/scripts')
import dfs
from dfs import post, items, spent
dfs.CAP=8.944148+1.0
s0=spent()
r=post('dataforseo_labs/google/competitors_domain/live',[{'target':'iamsober.com','location_code':2840,'language_code':'en','limit':150,
  'exclude_top_domains':True,'order_by':['intersections,desc']}],est=0.03,label='sg iamsober competitors')
rows=[]
for it in items(r):
    m=(it.get('metrics') or {}).get('organic') or {}
    rows.append((it['domain'],it.get('intersections'),m.get('count'),round(m.get('etv') or 0)))
json.dump(rows,open('sobergirl-iamsober-competitors-2026-11-12.json','w'))
print('spent $%.4f, today $%.4f'%(spent()-s0,spent()-8.944148))
for d in rows[:150]: print(d)
