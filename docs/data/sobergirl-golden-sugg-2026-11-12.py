import sys, json
sys.path.insert(0,'/Users/Apple/Desktop/YoFluent/scripts')
import dfs
from dfs import post, items, spent
dfs.CAP=8.944148+1.0
start=spent()
SEEDS=['emotional sobriety','relapse prevention','sober buddy','sobriety tattoo','sober affirmations','drink tracker','alcohol tracker',
 'sober activities','sobriety journal','standard drink','recovery quotes','tipsy','sober birthday','sobriety symbol','living sober','cold turkey']
out={}
for s in SEEDS:
    r=post('dataforseo_labs/google/keyword_suggestions/live',[{'keyword':s,'location_code':2840,'language_code':'en','limit':100,
      'filters':[['keyword_info.search_volume','>=',100]],'order_by':['keyword_info.search_volume,desc']}],est=0.025,label='sg sugg '+s)
    out[s]=[{'k':it['keyword'],'vol':(it.get('keyword_info') or {}).get('search_volume'),'kd':(it.get('keyword_properties') or {}).get('keyword_difficulty'),
             'intent':(it.get('search_intent_info') or {}).get('main_intent')} for it in items(r)]
json.dump(out,open('sobergirl-golden-suggestions-2026-11-12.json','w'),indent=0)
print('spent this run $%.4f, total today $%.4f'%(spent()-start, spent()-8.944148))
for s,rows in out.items():
    tot=sum(r['vol'] or 0 for r in rows)
    print(f"\n## {s}  ({len(rows)} kws, {tot} vol)")
    for r in rows[:12]: print('  ',r['vol'],r['kd'],(r['intent'] or '')[:4],r['k'])
