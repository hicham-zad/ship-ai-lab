import sys, json
sys.path.insert(0,'/Users/Apple/Desktop/YoFluent/scripts')
import dfs
from dfs import post, items, spent
dfs.CAP=8.944148+1.0
start=spent()
Q=['recovery quotes','sobriety quotes','emotional sobriety','sobriety tattoo','sobriety symbol','standard drink calculator',
   'relapse prevention plan template','sober buddy','sobriety prayer','tipsy vs drunk','sober activities','sobriety fatigue','quitting alcohol cold turkey']
out={}
for q in Q:
    r=post('serp/google/organic/live/advanced',[{'keyword':q,'location_code':2840,'language_code':'en','depth':10,'device':'mobile'}],est=0.004,label='sg serp '+q)
    res=r['tasks'][0]['result'][0]
    org=[];feat=[]
    for it in res['items']:
        t=it['type']
        if t=='organic': org.append((it['rank_group'],it['domain'],it.get('title','')[:70]))
        elif t not in feat: feat.append(t)
        if t=='people_also_ask': feat.append('PAA:'+' / '.join(x.get('title','') for x in it.get('items',[])[:4]))
    out[q]={'organic':org,'features':feat}
json.dump(out,open('sobergirl-golden-serps-2026-11-12.json','w'),indent=1)
print('spent this run $%.4f, total today $%.4f'%(spent()-start, spent()-8.944148))
for q,v in out.items():
    print(f"\n## {q}\n  features: {', '.join(v['features'])[:300]}")
    for o in v['organic'][:10]: print('  ',o[0],o[1],'|',o[2])
