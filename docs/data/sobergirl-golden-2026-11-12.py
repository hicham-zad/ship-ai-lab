import sys, json, os
sys.path.insert(0,'/Users/Apple/Desktop/YoFluent/scripts')
from dfs import post, items, spent, _ledger
os.environ['DFS_CAP_USD']=str(round(spent()+1.0,4))
import dfs; dfs.CAP=spent()+1.0
start=spent()
SEEDS=['emotional sobriety','relapse prevention plan','sober buddy','sobriety journal','sober affirmations','sobriety tattoo',
 'sober activities','sober hobbies','sober birthday','sober wedding','sober vacation','drink tracker','alcohol tracker',
 'habit tracker quit drinking','quit drinking motivation','cold turkey alcohol','alcohol cravings at night','sober streak',
 'recovery journal','accountability partner sobriety']
r=post('dataforseo_labs/google/keyword_ideas/live',[{'keywords':SEEDS,'location_code':2840,'language_code':'en','limit':1000,
  'include_serp_info':False,'filters':[['keyword_info.search_volume','>=',200]],'order_by':['keyword_info.search_volume,desc']}],est=0.12,label='sg golden ideas')
out=[]
for it in items(r):
    ki=it.get('keyword_info') or {}; kp=it.get('keyword_properties') or {}; si=it.get('search_intent_info') or {}
    out.append({'k':it['keyword'],'vol':ki.get('search_volume'),'cpc':ki.get('cpc'),'kd':kp.get('keyword_difficulty'),'intent':si.get('main_intent')})
json.dump(out,open('sobergirl-golden-ideas-2026-11-12.json','w'),indent=0)
print(len(out),'kws; spent this run $%.4f'%(spent()-start))
