import sys, json
sys.path.insert(0,'/Users/Apple/Desktop/YoFluent/scripts')
import dfs
from dfs import post, items, spent
dfs.CAP=8.944148+1.0
s0=spent()
out={}
for d in ['sober.com','sobertime.app','loosidapp.com','joinclubsoda.com','hellosundaymorning.org']:
    r=post('dataforseo_labs/google/ranked_keywords/live',[{'target':d,'location_code':2840,'language_code':'en','limit':300,
      'filters':[['ranked_serp_element.serp_item.rank_group','<=',20],'and',['keyword_data.keyword_info.search_volume','>=',100]],
      'order_by':['ranked_serp_element.serp_item.etv,desc']}],est=0.045,label='sg ranked '+d)
    rows=[]
    for it in items(r):
        kd=it['keyword_data']; se=it['ranked_serp_element']['serp_item']
        rows.append({'k':kd['keyword'],'vol':kd['keyword_info'].get('search_volume'),'kd':(kd.get('keyword_properties') or {}).get('keyword_difficulty'),
                     'pos':se.get('rank_group'),'url':(se.get('url') or '').split(d,1)[-1][:60]})
    out[d]=rows
json.dump(out,open('sobergirl-app-ranked-2026-11-12.json','w'),indent=0)
print('spent $%.4f, today $%.4f'%(spent()-s0,spent()-8.944148))
for d,rows in out.items():
    print(f"\n## {d} ({len(rows)} kws top20)")
    seen=set()
    for r in rows:
        if r['url'] in seen and len(seen)>25: continue
        seen.add(r['url']); print('  ',r['vol'],'kd',r['kd'],'#',r['pos'],r['k'],'|',r['url'])
        if len(seen)>30: break
