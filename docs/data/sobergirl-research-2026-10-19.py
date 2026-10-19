import sys, json
sys.path.insert(0,'/Users/Apple/Desktop/YoFluent/scripts')
import os; os.environ['DFS_CAP_USD']='8'
from dfs import post, items, spent
US,EN=2840,'en'
start=spent()
SEEDS=['sober','sobriety','quit drinking','stop drinking','alcohol free','sober tracker','days without alcohol','alcohol withdrawal',
 'quitting alcohol','alcoholic','drinking problem','alcohol cravings','sober curious','sober life','non alcoholic drinks','mocktail',
 'alcohol and anxiety','alcohol and sleep','alcohol and skin','alcohol effects on women','wine every night','binge drinking','dry january','relapse','aa meeting','sober friends','sober dating']
rows={}
for s in SEEDS:
    r=post('dataforseo_labs/google/keyword_suggestions/live',[{'keyword':s,'location_code':US,'language_code':EN,'limit':150,
        'order_by':['keyword_info.search_volume,desc'],
        'filters':[['keyword_info.search_volume','>=',100],'and',['keyword_properties.keyword_difficulty','<=',40]]}],est=0.04,label=f'sg sugg {s}')
    for it in items(r):
        k=it['keyword']; rows.setdefault(k,{'keyword':k,'volume':(it.get('keyword_info') or {}).get('search_volume') or 0,
          'kd':(it.get('keyword_properties') or {}).get('keyword_difficulty'),'intent':(it.get('search_intent_info') or {}).get('main_intent'),
          'cpc':(it.get('keyword_info') or {}).get('cpc'),'src':set()})['src'].add('seed:'+s)
COMP=['sunnyside.co','joinreframeapp.com','iamsober.com','soberish.co','alcoholchange.org.uk','thesobergirlsociety.com','oneyearnoBeer.com'.lower(),'tempest.withhold.com','soberistas.com','loveyourselfsober.com']
COMP=['sunnyside.co','joinreframeapp.com','iamsober.com','soberish.co','alcoholchange.org.uk','thesobergirlsociety.com','oneyearnobeer.com','soberistas.com','thisnakedmind.com','soberpeak.com']
for d in COMP:
    r=post('dataforseo_labs/google/ranked_keywords/live',[{'target':d,'location_code':US,'language_code':EN,'limit':400,
        'order_by':['keyword_data.keyword_info.search_volume,desc'],
        'filters':[['keyword_data.keyword_info.search_volume','>=',100],'and',['ranked_serp_element.serp_item.rank_group','<=',20]]}],est=0.06,label=f'sg ranked {d}')
    for it in items(r):
        kd_=it['keyword_data']; k=kd_['keyword']
        rows.setdefault(k,{'keyword':k,'volume':(kd_.get('keyword_info') or {}).get('search_volume') or 0,
          'kd':(kd_.get('keyword_properties') or {}).get('keyword_difficulty'),'intent':(kd_.get('search_intent_info') or {}).get('main_intent'),
          'cpc':(kd_.get('keyword_info') or {}).get('cpc'),'src':set()})['src'].add(f"{d}#{it['ranked_serp_element']['serp_item'].get('rank_group')}:{it['ranked_serp_element']['serp_item'].get('relative_url') or ''}")
for v in rows.values(): v['src']=sorted(v['src'])
json.dump(list(rows.values()),open('sg_raw.json','w'),indent=0)
print(len(rows),'keywords; spent this run $%.3f'%(spent()-start))
