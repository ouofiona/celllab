'use strict';
const $=id=>document.getElementById(id), rng=(a,b)=>a+Math.random()*(b-a),clamp=(x,a,b)=>Math.max(a,Math.min(b,x)),TAU=Math.PI*2;
const base=[
{id:'mem',name:'膜質細胞',en:'MEMBRANE',desc:'柔軟、有彈性，對觸碰很敏感。',color:[81,153,177],type:0,shape:0},
{id:'cry',name:'結晶細胞',en:'CRYSTAL',desc:'堅硬而安靜，外殼具有稜角。',color:[113,136,151],type:1,shape:1},
{id:'neu',name:'神經細胞',en:'NEURAL',desc:'活躍又敏感，可能主動追隨手指。',color:[107,170,162],type:2,shape:2},
{id:'spo',name:'孢質細胞',en:'SPORE',desc:'喜歡安靜，具有異常繁衍潛力。',color:[167,137,113],type:3,shape:5},
{id:'lum',name:'光質細胞',en:'LUMEN',desc:'對光線特別敏感，夜間發光。',color:[146,163,198],type:4,shape:4}
];
const chosen={id:'gold',name:'天選細胞',en:'CHOSEN',desc:'',type:5,shape:4,color:[239,184,56]};
const allFinals=[['plain','普通細胞','庸庸碌碌的一生，好像什麼都沒得到'],['stone','石頭','嘎邦硬'],['mochi','麻糬','不要再捏了'],['runner','跑路中','跟不上我的速度吧 阿嘎'],['genius','天才','智商250'],['bulb','電燈泡','好亮喔'],['vamp','吸血鬼','牠不吃大蒜'],['solar','太陽能板','節能減碳從我做起'],['winner','人生勝利組','從出生起就已經是別人的終點']].map(([id,name,desc],i)=>({id,name,desc,en:id.toUpperCase(),type:[0,1,0,2,2,4,0,4,5][i],shape:[0,7,0,6,8,4,1,9,4][i],color:[[145,172,181],[116,124,139],[239,178,192],[83,191,161],[149,141,201],[240,207,82],[146,57,87],[67,112,162],[241,179,41]][i]}));
allFinals.push({id:'crisp',name:'脆皮捏捏',desc:'九塊五一個',en:'CRISPY',type:1,shape:5,color:[231,156,183]});
allFinals.push({id:'boulder',name:'巨石強森',desc:' ',en:'BOULDER',type:1,shape:7,color:[103,122,151]});
const special=[
{id:'otaku',name:'宅宅',en:'OTAKU CELL',rarity:'EX',desc:'大部分時間處於休眠與進食之間，受到打擾時會短暫伸出觸鬚抗議。',type:0,shape:5,color:[200,162,82]},
{id:'hotpot',name:'火鍋人',en:'HOT POT CELL',rarity:'EX',desc:'核心持續維持接近沸騰的狀態，細胞膜會排出微量熱氣。它喜歡與其他細胞擠在一起，至今沒有任何研究員能說服它停止聚餐。',type:2,shape:8,color:[213,123,88]},
{id:'ramen',name:'拉麵宅',en:'RAMEN CELL',rarity:'EX',desc:'大量麵條狀神經纖維從外膜延伸。每次嘗試移動都會打成一團，研究員只能等待它自行解開。',type:2,shape:6,color:[220,186,111]},
{id:'muscle',name:'魔鬼筋肉人',en:'MUSCLE CELL',rarity:'EX',desc:'細胞膜宛如鍛鍊過度的肌肉。即使沒有骨骼，它仍堅持每天展示自己的肱二頭肌。',type:1,shape:9,color:[192,119,132]}
];
special.push(
{id:'dog',name:'乖狗狗',en:'GOOD DOG',desc:'乖狗狗欠摸',type:0,shape:0,color:[179,143,104]},
{id:'cookie',name:'烤餅乾',en:'BAKED COOKIE',desc:'外酥內軟，散發淡淡的香氣。不能吃。',type:0,shape:1,color:[214,165,90]},
{id:'blackcat',name:'黑貓',en:'BLACK CAT',desc:'關燈之後只看得見兩顆眼睛。',type:0,shape:0,color:[47,53,65]},
{id:'rich',name:'富豪',en:'BILLIONAIRE',desc:'馬斯克未必有你有錢',type:1,shape:7,color:[207,173,76]},
{id:'skeleton',name:'骷髏人',en:'SKELETON',desc:'歐買尬差點餓死',type:0,shape:0,color:[183,191,187]},
{id:'blind',name:'盲人',en:'LIGHT SENSITIVE',desc:'眼睛快瞎了 不要一直玩燈',type:0,shape:3,color:[125,162,178]},
{id:'eight',name:'八加九',en:'LONE CELL',desc:'眼淚給疼你的人，微笑留給傷你的人',type:0,shape:0,color:[80,115,127]},
{id:'kelp',name:'海帶',en:'KELP',desc:'看起來很健康，但沒有任何精神。',type:2,shape:6,color:[76,143,106]},
{id:'foodie',name:'吃貨',en:'FOODIE',desc:'什麼都想吃，連培養箱也不放過。',type:0,shape:5,color:[219,141,142]},
{id:'rainbow',name:'彩虹',en:'RAINBOW',desc:'顏色多到研究員不知道該怎麼分類。',type:4,shape:4,color:[167,138,210]},
{id:'angel',name:'小天使',en:'LITTLE ANGEL',desc:'看起來很善良。實際上也是。',type:0,shape:0,color:[186,207,218]},
{id:'addict',name:'毒蟲',en:'TOXIC CELL',desc:'研究員建議牠少打一點。',type:2,shape:8,color:[149,167,81]},
{id:'wolf',name:'孤狼',en:'LONE WOLF',desc:'倫敦未必有我憂鬱',type:0,shape:1,color:[112,132,155]}
);
special.forEach(x=>delete x.rarity);
const fusionForms=[
 ['mold','發霉麻糬','賞味期限是昨天',[147,175,133],5],
 ['mushroom','香菇','請勿採食',[185,121,91],0],
 ['knot','腦袋打結','想太多了',[197,143,178],6],
 ['omni','全知全能','但還是要上班',[136,156,211],4],
 ['fusion','核融合','再也不缺電',[255,183,64],4],
 ['heir','富二代','努力投胎的成果',[233,187,93],7],
 ['dynasty','財閥家族','家產不知道要分給誰',[211,169,86],5],
 ['flex','凡爾賽','我其實沒有很有錢',[201,155,109],6],
 ['crowd','人口過剩','這裡已經住不下了',[150,185,178],5]
];
for(const [id,name,desc,color,shape] of fusionForms)allFinals.push({id,name,desc,color,shape,type:0,en:id.toUpperCase()});
const species=[...base,chosen,...allFinals,...special],byId=Object.fromEntries(species.map(s=>[s.id,s]));
const foods=[
['chips','洋芋片','S','🥔','心情↑↑'],['cake','蛋糕','S','🍰','心情↑↑'],['hotpot','火鍋','S','🍲','可餵兩隻'],['bento','便當','S','🍱','健康↑↑'],['pill','神秘藥丸','S','💊','變異↑↑'],['ramen','拉麵','S','🍜','成長↑↑'],
['va','維生素 A','A','A','外殼↑'],['vb','維生素 B','A','B','活動↑'],['vc','維生素 C','A','C','健康↑'],['vd','維生素 D','A','D','成長↑'],
['cell','小細胞','B','◉','基本養分'],['algae','微藻','B','●','光感養分'],['fungus','菌球','B','✤','基本養分'],['egg','微生物卵','B','◌','基本養分'],['protein','蛋白質','B','◆','成長養分'],['mineral','礦物質','B','◇','外殼↑'],['syringe','神秘針筒','B','💉','心情↑↑↑']
].map(([id,name,grade,icon,desc])=>({id,name,grade,icon,desc}));
const foodBy=Object.fromEntries(foods.map(f=>[f.id,f])), price={A:15,B:5};
const DAY=60,stageNames=['寶寶','幼年','成年','完全體'];
const env={volt:20},canvas=$('dish'),ctx=canvas.getContext('2d'),view=canvas.parentElement;
let W=1,H=1,dpr=1,cells=[],selected=null,seq=0,drag=null,particles=[],ripples=[],toastTimer;
let run=null,screen='intro',modalMode=null,paused=false,last=performance.now(),storyIndex=0;
const story=['「很熟的學長說推薦的工作就是這個嗎」','「他說啥也不做二十天就有十萬⋯」','「但我真的什麼也不會」','工作說明\n照顧一隻細胞20天！每天發放食物、撫摸、餵食和切換光線。'];
function showScreen(s){screen=s;document.body.classList.toggle('game-active',s==='game');$('intro').hidden=s!=='intro';$('selection').hidden=s!=='selection';$('game').hidden=s!=='game';if(s==='game'){requestAnimationFrame(()=>resize());refresh()}if(s==='selection'){requestAnimationFrame(renderStarters)}if(s==='intro'){storyIndex=0;showStory();requestAnimationFrame(drawIntro)}}
function showStory(){$('storyLine').textContent=story[storyIndex];$('introNext').textContent=storyIndex===story.length-1?'查看生命週期':'繼續'}
$('introNext').onclick=()=>{if(storyIndex<story.length-1){storyIndex++;showStory()}else showLifeCycle()};$('backIntro').onclick=()=>showScreen('intro');
function notify(msg){$('toast').textContent=msg;$('toast').classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('toast').classList.remove('show'),2600)}
function showLifeCycle(){
 const days=Array.from({length:20},(_,i)=>i+1);
 const rows=stageNames.map((name,i)=>{
  const range=days.filter(d=>phaseOf(d)===i);
  return '<li><span class="lifeCell" aria-hidden="true" style="--size:'+(16+i*5)+'px"></span><b>'+name+'</b><span>第 '+range[0]+'～'+range[range.length-1]+' 天</span></li>'
 }).join('');
 showModal('LIFE CYCLE','細胞生命週期','<ol class="cycleList">'+rows+'</ol><p>進入完全體後，細胞就不能再融合了。</p><button class="solid" id="chooseStarter">選擇細胞</button>','cycle');
 $('chooseStarter').onclick=()=>{closeModal();showScreen('selection')};
}
function phaseOf(day){return day<=2?0:day<=7?1:day<=13?2:3}
function radius(c){const z=clamp(Math.min(W,H)*.14,36,90),p=phaseOf(run?.day||1);return z*[.68,.85,1,1.17][p]*(c.born>1?.7:1)}
function newCell(s,x=.5,y=.5,born=1){const c={id:++seq,track:{},baseId:s.id,s,x:W*x,y:H*y,r:40,phase:rng(0,TAU),vx:rng(-.3,.3),vy:rng(-.3,.3),squash:0,pulse:0,stretch:0,angle:0,growth:0,food:{},hunger:0,touch:0,touchToday:0,untouchedDays:0,neglect:null,excitedStreak:0,sadStreak:0,everExcited15:false,everSad15:false,mood:50,health:100,growthStat:0,activity:0,armor:0,mutation:0,daylight:0,nighttime:0,fed:false,dragCount:0,dragTotal:0,fedDays:0,happyDays:0,nearDeath:false,born};c.r=radius(c);return c}
function start(id){run={daySeconds:DAY,day:1,time:DAY,money:0,petRemainder:0,light:'day',lightSwitches:0,dayLight:0,dayDark:0,brightDays:0,darkDays:0,inventory:{},dailyOptions:[],dailyPicked:null,orders:[],fridge:0,event:'培養設備正常。',events:[],ended:false};cells=[];seq=0;selected=null;particles=[];ripples=[];paused=false;showScreen('game');resize();const c=newCell(byId[id]);cells.push(c);selected=c;applyLight();dailySupply();refresh();showDayNotice()}
function resize(){let rect=view.getBoundingClientRect();if(rect.width<5||rect.height<5)return;let ow=W,oh=H;W=rect.width;H=rect.height;dpr=Math.min(devicePixelRatio||1,2);canvas.width=Math.round(W*dpr);canvas.height=Math.round(H*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);cells.forEach(c=>{if(ow>1&&oh>1){c.x=c.x/ow*W;c.y=c.y/oh*H}c.r=radius(c)})}
new ResizeObserver(resize).observe(view);
function refresh(){if(!run)return;selected=cells.includes(selected)?selected:cells[0]||null;$('money').textContent='¥ '+run.money;$('day').textContent=String(run.day).padStart(2,'0');$('stageName').textContent=stageNames[phaseOf(run.day)];$('hunger').textContent=selected?selected.hunger+' 天':'—';$('mood').textContent=selected?moodLabel(selected):'—';$('mood').dataset.state=selected?moodState(selected):'';$('subject').textContent=selected?(selected.s.name):'培養箱空置';$('subjectMeta').textContent=selected?selected.s.en+' / '+stageNames[phaseOf(run.day)]:'—';$('eventNote').textContent=run.event;$('mergeHelp').textContent=phaseOf(run.day)===3?'完全體 · 無法融合':'重疊 2 秒融合';$('lifeStatus').textContent=run.ended?'工作結束':'培養中';updateClock();renderFood()}
function updateClock(){if(!run)return;let n=Math.max(0,Math.ceil(run.time));$('clock').textContent=String(Math.floor(n/60)).padStart(2,'0')+':'+String(n%60).padStart(2,'0');$('timeFill').style.width=clamp(run.time/DAY*100,0,100)+'%'}
function drawFood(grade){return foods.filter(f=>f.grade===grade)[Math.floor(Math.random()*foods.filter(f=>f.grade===grade).length)]}
function addFood(f,n=1){run.inventory[f.id]=(run.inventory[f.id]||0)+n}
function randomFood(){let r=Math.random();return drawFood(r<.05?'S':r<.25?'A':'B')}
function dailySupply(){
  run.dailyOptions=[];run.dailyPicked=null;
  const arrived=run.orders.filter(o=>o.day<=run.day);
  run.delivery={};arrived.forEach(o=>{const f=drawFood(o.grade);addFood(f);run.delivery[f.id]=(run.delivery[f.id]||0)+1});run.choice=null;
  run.orders=run.orders.filter(o=>o.day>run.day);
  if(run.fridge>0&&run.day%5!==0){run.fridge--;run.event='冰箱故障：今日沒有免費食物。'}
  else{
    if(run.fridge>0)run.fridge--;
    for(let i=0;i<3;i++){
      const r=Math.random(),grade=run.day%5===0&&i===0?'S':r<.05?'S':r<.25?'A':'B';
      const remaining=foods.filter(f=>f.grade===grade&&!run.dailyOptions.includes(f.id));
      const f=remaining[Math.floor(Math.random()*remaining.length)];
      run.dailyOptions.push(f.id);
    }
    if(run.day%5===0)run.event='五日補給：今日保證一份 S 級食物可選。';
  }
  
  renderFood();
}
function renderFood(){
  if(!run||modalMode!=='day')return;
  const entries=Object.entries(run.inventory).filter(([id,n])=>foodBy[id]&&n>0).sort(([a],[b])=>'SAB'.indexOf(foodBy[a].grade)-'SAB'.indexOf(foodBy[b].grade));
  $('foodCount').textContent=run.choice==='skip'?'今日不餵配給':run.choice?foodBy[run.choice].name:'三選一';
  $('stockCount').textContent=entries.reduce((a,[,n])=>a+n,0)+' 份';
  function card(id,n,source){
    const f=foodBy[id],b=document.createElement('button'),picked=source==='daily'&&run.choice===id;
    b.className='food-item grade-'+f.grade+(picked?' picked':'');
    b.disabled=source==='daily'&&!!run.dailyPicked;
    b.innerHTML='<span class="food-icon">'+f.icon+'</span><span><b>'+f.name+'</b><small>'+f.grade+' 級 · '+f.desc+'</small></span><span class="qty">'+(source==='daily'?(picked?'✓':'選'):'×'+n)+'</span>';
    b.onclick=()=>{if(source==='daily'){run.choice=id;renderFood();}else feed(id,source)};return b;
  }
  function empty(list,msg){let e=document.createElement('div');e.className='food-empty';e.textContent=msg;list.append(e)}
  const daily=$('foodList'),stock=$('stockList'),ds=daily.scrollLeft,ss=stock.scrollLeft;daily.replaceChildren();stock.replaceChildren();
  if(!run.dailyOptions?.length)empty(daily,'今日無免費配給。');
  else for(const id of run.dailyOptions)daily.append(card(id,1,'daily'));
  if(run.dailyOptions.length){
 const skip=document.createElement('button');skip.className='food-item skip'+(run.choice==='skip'?' picked':'');skip.setAttribute('aria-label','略過今日配給');skip.textContent=run.choice==='skip'?'✓':'';
 skip.onclick=()=>{run.choice='skip';renderFood();};daily.append(skip)
 }
 $('startDay').disabled=!!run.dailyOptions.length&&!run.choice;
 $('stockHead').hidden=stock.hidden=!entries.length;
 const delivery=run.delivery||{};
 $('stockTitle').textContent=Object.values(delivery).some(Boolean)?'昨日訂購與庫存':'額外庫存';
 for(const [id,n] of entries){const b=card(id,n,'stock');if(delivery[id])b.querySelector('small').textContent='新到 ×'+delivery[id];stock.append(b)}
 $('targets').replaceChildren();
 for(const [i,c] of cells.entries()){
 const btn=document.createElement('button');btn.className='target'+(selected===c?' active':'');btn.textContent=(i+1)+' · '+c.s.name+' / '+(c.fed?'已餵':c.hunger+' 天未食');btn.onclick=()=>{selected=c;refresh();};$('targets').append(btn)
 }
 $('mealLight').textContent=run.light==='day'?'☀ 白天':'☾ 黑夜';
  daily.scrollLeft=ds;stock.scrollLeft=ss;
}
function eat(c,f){const t=c.track;t[f.id]=true;t[run.light]=true;if(f.id==='algae'&&run.light==='day')t.sunAlgae=true;c.food[f.id]=(c.food[f.id]||0)+1;c.fed=true;c.hunger=0;c.mood=clamp(c.mood+(f.id==='syringe'?40:f.grade==='S'?15:f.grade==='A'?7:3),0,100);c.health=clamp(c.health+(f.grade==='S'?8:f.grade==='A'?4:1),0,100);c.growthStat+=f.grade==='S'?3:f.grade==='A'?2:1;c.growth=clamp(c.growthStat/90,0,1);if(f.id==="mineral")c.armor+=2;if(f.id==="va")c.armor+=3;if(f.id==='vb')c.activity+=3;if(f.id==='vc')c.health=clamp(c.health+10,0,100);if(f.id==='vd'||f.id==='protein'||f.id==='ramen')c.growthStat+=2;if(f.id==='pill')c.mutation+=8;if(f.id==='chips'||f.id==='cake')c.mood=clamp(c.mood+10,0,100);limitNeglectMood(c);burst(c,[83,184,194],22)}
function feed(id,source='stock'){if(!run||run.ended||(paused&&modalMode!=='day')||!selected||!foodBy[id])return;if(source==='daily'){if(run.dailyPicked||!run.dailyOptions.includes(id))return;run.dailyPicked=id}else{if(!run.inventory[id])return;run.inventory[id]--;if(run.delivery?.[id])run.delivery[id]--}const f=foodBy[id];eat(selected,f);if(id==='hotpot'&&cells.length>1){const second=cells.filter(c=>c!==selected).sort((a,b)=>Math.hypot(a.x-selected.x,a.y-selected.y)-Math.hypot(b.x-selected.x,b.y-selected.y))[0];if(second)eat(second,f)}refresh();view.classList.remove('feeding');void view.offsetWidth;view.classList.add('feeding');notify(id==='syringe'?selected.s.name+' 使用了'+f.name:selected.s.name+' 吃了'+f.name)}
const moodNames={excited:'興奮',good:'好心情',neutral:'平淡',sad:'難過',angry:'生氣'};
const recycleModifier={excited:-10,good:5,neutral:0,sad:-2,angry:-3};
function moodState(c){return c.neglect==='angry'?'angry':c.neglect==='sad'?'sad':c.mood>=95?'excited':c.mood>=75?'good':c.mood>=40?'neutral':c.mood>=15?'sad':'angry'}
function moodLabel(c){return moodNames[moodState(c)]}
function recycleValue(c,day){const v=phaseOf(day)===0?2:10,m=recycleModifier[moodState(c)];return c.baseId==='gold'?v*10+Math.max(0,m):v+m}
function settleMood(c){
 const state=moodState(c);
 c.excitedStreak=state==='excited'?(c.excitedStreak||0)+1:0;
 c.sadStreak=state==='sad'?(c.sadStreak||0)+1:0;
 if(c.excitedStreak>=10)c.everExcited15=true;
 if(c.sadStreak>=10)c.everSad15=true;
}
function dailyMoodDecay(c){c.mood=clamp(c.mood-10,0,100);limitNeglectMood(c)}
function limitNeglectMood(c){if(c.neglect)c.mood=Math.min(c.mood,c.neglect==='angry'?10:30)}
function applyTouch(c){
 c.touch++;c.touchToday=(c.touchToday||0)+1;c.untouchedDays=0;
 if(c.touchToday>=10&&c.neglect){c.neglect=null;c.mood=85;return}
 c.mood=clamp(c.mood+1.5,0,100);limitNeglectMood(c)
}
function endTouchDay(c){
 if(c.touchToday===0){c.untouchedDays=(c.untouchedDays||0)+1;
  if(c.untouchedDays>=10)c.neglect='angry';
  else if(c.untouchedDays>=7&&c.neglect!=='angry')c.neglect='sad';
 }else c.untouchedDays=0;
 c.touchToday=0;limitNeglectMood(c)
}
function pet(c){if(!run||run.ended||!c)return;applyTouch(c);run.petRemainder++;let earn=run.petRemainder>=10;if(earn){run.petRemainder-=10;run.money++;coinFlash(c);burst(c,[204,166,55],18)}else {c.pulse=.85;c.squash=.4;burst(c,c.s.color,4)}refresh();}
const pantry=$('foodPanel');
function applyLight(){$('lightToggle').classList.toggle('night',run.light==='night');$('lightToggle').textContent=run.light==='night'?'☾ 黑夜':'☀ 白天';view.classList.toggle('night',run.light==='night');view.classList.remove('light-flash');void view.offsetWidth;view.classList.add('light-flash')}
$('lightToggle').onclick=()=>{if(!run||run.ended)return;run.light=run.light==='day'?'night':'day';run.lightSwitches++;applyLight();};
function showModal(kicker,title,html,mode='notice',canClose=true){modalMode=mode;paused=true;$('modalKicker').textContent=kicker;$('modalTitle').textContent=title;$('modalBody').innerHTML=html;$('closeModal').hidden=!canClose;$('modal').classList.add('open');document.body.style.overflow='hidden';requestAnimationFrame(()=>$('modal').querySelector('button:not([hidden])')?.focus())}
function closeModal(){if(modalMode==='day'){if(run.pendingDay)return;$('game').append(pantry)}if(modalMode==='result')return;$('modal').classList.remove('open');document.body.style.overflow='';paused=false;modalMode=null;last=performance.now()}
$('closeModal').onclick=closeModal;document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('modal').classList.contains('open'))closeModal()});
function shop(){if(!run||run.ended)return;showModal('ORDER STATION','食物訂購站','<p>只能選擇食物等級，品項隨機，隔天送達。</p><div id="shopContents"></div>','shop');renderShop()}
function renderShop(){const box=$('shopContents');if(!box)return;box.innerHTML='<div class="event-card">目前餘額：<strong>'+run.money+' 元</strong></div><div class="order-summary"><b>待送達訂單</b><strong>'+run.orders.length+' 份</strong></div>'+(run.orders.length?'<div class="order-grades">'+['A','B'].map(g=>g+' 級 × '+run.orders.filter(o=>o.grade===g).length).join('　／　')+'<small>第 '+(run.day+1)+' 天送達</small></div>':'<div class="order-grades">目前沒有訂單</div>');for(const g of ['A','B']){let row=document.createElement('div');row.className='shop-line';row.innerHTML='<span class="grade-label">'+g+'</span><div><b>'+g+' 級隨機食物</b><br><small>'+price[g]+' 元</small></div><button '+(run.money<price[g]||run.day===20?'disabled':'')+'>訂購</button>';row.querySelector('button').onclick=()=>{if(run.money<price[g]||run.day===20)return;run.money-=price[g];run.orders.push({grade:g,day:run.day+1});refresh();renderShop();};box.append(row)}if(run.day===20)box.insertAdjacentHTML('beforeend','<p>今天是最後一天，已停止接受新訂單。</p>')}
$('shopQuick').onclick=shop;$('endDay').onclick=()=>{
 if(!run||run.ended||paused||drag||run.pendingDay)return;
 run.time=0;nextDay()
};
function baseRadius(){return selected?radius(selected):50}
function rgba(c,a){return 'rgba('+c.map(v=>Math.round(v)).join(',')+','+a+')'}
function bright(c,d){return c.map(v=>clamp(v+d,0,255))}
function outline(g,r,t,s,cx,cy,scale=1){const n=72, shape=s.shape, hard=s.type===1, amp=hard?.115:.065;g.beginPath();for(let i=0;i<=n;i++){const a=i/n*TAU;let wave=1+(Math.sin(a*5+t*.7)*amp+Math.sin(a*9-t*.6)*.025);if(hard||shape===7||shape===9)wave+=.09*Math.cos(a*12);if(shape===3)wave+=.09*Math.sin(a*7+t*2);if(shape===5)wave+=.065*Math.cos(a*3);if(shape===8)wave+=.09*Math.sin(a*4);const x=cx+Math.cos(a)*r*wave*scale,y=cy+Math.sin(a)*r*wave*scale;i===0?g.moveTo(x,y):g.lineTo(x,y)}g.closePath()}
function decorate(g,s,r,phase){
const id=s.id;function oval(x,y,rx,ry,color){g.fillStyle=color;g.beginPath();g.ellipse(x*r,y*r,rx*r,ry*r,0,0,TAU);g.fill()}
function line(points,color,w=.045){g.strokeStyle=color;g.lineWidth=r*w;g.lineCap='round';g.beginPath();points.forEach((p,i)=>i?g.lineTo(p[0]*r,p[1]*r):g.moveTo(p[0]*r,p[1]*r));g.stroke()}
function tri(a,b,c,fill){g.fillStyle=fill;g.beginPath();g.moveTo(a[0]*r,a[1]*r);g.lineTo(b[0]*r,b[1]*r);g.lineTo(c[0]*r,c[1]*r);g.closePath();g.fill()}
if(id==='winner'||id==='gold'){g.strokeStyle='#d7a033';g.lineWidth=r*.035;g.beginPath();g.arc(0,0,r*1.15,0,TAU);g.stroke();for(let i=-1;i<=1;i++)tri([i*.34-.19,-.47],[i*.34,-.92],[i*.34+.19,-.47],'#f7bc39');line([[-.48,-.43],[.48,-.43]],'#ce8e23',.12)}
if(id==='genius'||id==='mochi'){for(const x of [-.3,.3])oval(x,0,.07,.10,'#38404a');line([[-.15,.19],[0,.26],[.15,.19]],'#38404a');if(id==='genius'){for(const x of [-.3,.3]){g.beginPath();g.arc(x*r,0,r*.25,0,TAU);g.strokeStyle='#334358';g.stroke()}line([[-.06,0],[.06,0]],'#334358')}}
if(id==='mushroom'){oval(0,.21,.24,.45,'#fff3d9');oval(0,-.24,.69,.35,'#8a4f3a');for(let x of [-.34,0,.34])oval(x,-.33,.07,.05,'#f2d7ab')}
if(id==='mold'){oval(0,.08,.7,.46,'#fff2ed');for(let i=0;i<9;i++)oval(Math.sin(i*4)*.45,Math.cos(i*2)*.25,.1,.09,i%2?'#617c5a':'#aec494')}
if(id==='knot'){line(Array.from({length:151},(_,i)=>[.65*Math.sin(i*TAU/50),.58*Math.sin(i*TAU/75+.6)]),'#914d81',.1)}
if(id==='omni'){oval(0,0,.74,.39,'#fff');oval(0,0,.32,.32,'#6674bd');oval(0,0,.15,.15,'#242c50');oval(-.07,-.09,.06,.06,'white')}
if(id==='fusion'){for(let i=0;i<3;i++){g.beginPath();g.ellipse(0,0,.82*r,.29*r,i*Math.PI/3,0,TAU);g.strokeStyle='#fff8cb';g.lineWidth=.05*r;g.stroke()}oval(0,0,.2,.2,'#fff')}
if(id==='heir'){for(let x of [-.38,0,.38])tri([x-.18,0],[x,-.54],[x+.18,0],'#b07b1e');line([[-.55,.1],[.55,.1]],'#fff0ad',.18);oval(0,.1,.09,.09,'#d03e86')}
if(id==='dynasty'){for(let x of [-.5,0,.5]){line([[0,-.45],[0,-.12],[x,-.12],[x,.4]],'#886634');oval(x,.4,.17,.17,'#ffeaa6')}oval(0,-.45,.2,.2,'#a7721d')}
if(id==='flex'){line([[-.7,-.12],[.7,-.12]],'#282938',.1);for(let x of [-.32,.32])oval(x,-.12,.26,.22,'#282938');line([[0,.32],[.27,.22]],'#754a34')}
if(id==='crowd'){for(let i=0;i<13;i++){let x=Math.cos(i*2.4)*Math.sqrt(i)*.2,y=Math.sin(i*2.4)*Math.sqrt(i)*.2;oval(x,y,.17,.17,'#508283');oval(x,y,.11,.11,'#d5f8ed')}}
if(id==='boulder'){tri([-.83,.2],[-.28,-.86],[.08,-.12],'#65768d');tri([-.83,.2],[.08,-.12],[-.12,.82],'#899aaf');tri([.08,-.12],[.63,-.54],[.8,.45],'#a7b5c3');tri([.08,-.12],[.8,.45],[-.12,.82],'#465775')}
if(id==='crisp'){line([[-.24,-.9],[.06,-.5],[-.17,-.22],[.16,.08]],'#fff',.07);oval(-.32,.13,.07,.09,'#733e62');oval(.32,.13,.07,.09,'#733e62');oval(0,.35,.1,.06,'#b94b82')}
if(id==='solar')for(let i=-2;i<=2;i++){line([[i*.25,-.6],[i*.25,.6]],'#daf1ff');line([[-.6,i*.25],[.6,i*.25]],'#daf1ff')}
if(id==='vamp')for(let x of [-.25,.25])tri([x-.12,.12],[x+.12,.12],[x,.52],'#fff')
if(id==='bulb'){oval(0,-.15,.52,.57,'#fff3a6');for(let y of [.45,.58,.71])line([[-.24,y],[.24,y]],'#677687',.09)}
if(id==='runner')for(let y of [-.25,0,.25])line([[-1.45,y],[-.35,y]],'#44867d',.075)
if(id==='dog'||id==='blackcat'){if(id==='dog'){oval(-.78,-.46,.28,.48,'#92754f');oval(.78,-.46,.28,.48,'#92754f')}else{tri([-.8,-.45],[-.74,-1.30],[-.18,-.75],'#343b49');tri([.8,-.45],[.74,-1.30],[.18,-.75],'#343b49')}
oval(-.31,-.13,.095,.13,id==='blackcat'?'#deed99':'#38404a');oval(.31,-.13,.095,.13,id==='blackcat'?'#deed99':'#38404a');oval(0,.16,.13,.08,'#33383c');line([[-.20,.27],[0,.36],[.20,.27]],'#39404a');
if(id==='dog')oval(0,.42,.11,.14,'#ed939f')}
if(id==='cookie'){for(let i=0;i<9;i++){let a=i*2.399;oval(Math.cos(a)*.58,Math.sin(a)*.58,.09,.10,'#77523a')}}
if(id==='rich'){oval(0,0,.57,.57,'#d6b44d');g.fillStyle='#765916';g.font='bold '+r*.65+'px Arial';g.textAlign='center';g.textBaseline='middle';g.fillText('$',0,0)}
if(id==='skeleton'){oval(-.30,-.12,.17,.23,'#566570');oval(.30,-.12,.17,.23,'#566570');tri([0,.06],[-.09,.22],[.09,.22],'#566570');line([[-.32,.46],[.32,.46]],'#647278',.075);for(let i=-2;i<=2;i++)line([[i*.11,.39],[i*.11,.53]],'#647278',.035)}
if(id==='blind'){line([[-.66,-.18],[.66,-.18]],'#58636b',.13);oval(-.32,-.18,.24,.16,'#2a333b');oval(.32,-.18,.24,.16,'#2a333b')}
if(id==='eight'){line([[-.46,-.35],[-.08,-.17]],'#303f4b',.07);line([[.46,-.35],[.08,-.17]],'#303f4b',.07);oval(-.29,-.03,.09,.10,'#31424d');oval(.29,-.03,.09,.10,'#31424d');line([[-.19,.39],[.17,.32]],'#304450',.06)}
if(id==='kelp'){for(let i=0;i<7;i++){g.strokeStyle=['#388c69','#5a9c72','#87a77d'][i%3];g.lineWidth=r*.13;g.lineCap='round';g.beginPath();g.moveTo((i-3)*r*.15,0);g.bezierCurveTo((i-3)*r*.24,r*.45,(i-3)*r*.08+r*.13*Math.sin(phase+i),r*.72,(i-3)*r*.22,r*1.12);g.stroke()}}
if(id==='foodie'){oval(0,.2,.46,.32,'#92545d');oval(0,.31,.29,.12,'#f6a9ab');oval(-.35,-.24,.1,.12,'#4a424b');oval(.35,-.24,.1,.12,'#4a424b')}
if(id==='rainbow'){const colors=['#ef888d','#efb971','#e5d572','#7fbf9a','#83bce0','#aa97d5'];for(let i=0;i<6;i++){g.strokeStyle=colors[i];g.lineWidth=r*.105;g.beginPath();g.arc(0,.14*r,r*(.28+i*.115),Math.PI,TAU);g.stroke()}}
if(id==='addict'){for(let i=0;i<6;i++){let a=i*TAU/6;oval(Math.cos(a)*.67,Math.sin(a)*.67,.10,.13,'#6c7b38')}oval(-.30,-.13,.11,.12,'#526434');oval(.30,-.13,.11,.12,'#526434');line([[-.25,.30],[0,.40],[.25,.20]],'#546235',.07)}
if(id==='wolf'){tri([-.8,-.46],[-.63,-1.25],[-.18,-.76],'#63758b');tri([.8,-.46],[.63,-1.25],[.18,-.76],'#63758b');oval(-.30,-.12,.10,.09,'#3b4b5e');oval(.30,-.12,.10,.09,'#3b4b5e');oval(0,.16,.13,.08,'#36465a');line([[-.22,.39],[0,.30],[.22,.39]],'#46586b',.06)}
if(id==='angel'){g.strokeStyle='#dfc465';g.lineWidth=r*.07;g.beginPath();g.ellipse(0,-1.12*r,.39*r,.14*r,0,0,TAU);g.stroke();oval(-.73,.18,.35,.23,'#e1ebee');oval(.73,.18,.35,.23,'#e1ebee');oval(-.26,-.05,.075,.10,'#627c89');oval(.26,-.05,.075,.10,'#627c89')}
}
function drawCell(g,c,t,mini=false){const s=c.s, color=s.color, r=c.r*(1+c.growth*.10), phase=t*.001+c.phase, pulse=Math.sin(phase*1.6)*.045+c.pulse*.13, squash=c.squash||0;
g.save();g.translate(c.x,c.y);g.rotate(c.angle||0);g.scale(1+pulse+Math.min(.46,c.stretch||0),1-pulse-squash*.22-Math.min(.28,(c.stretch||0)*.5));g.rotate(-.15*Math.sin(phase*.6));
const halo=g.createRadialGradient(0,0,r*.32,0,0,r*1.65);halo.addColorStop(0,rgba(color,.12));halo.addColorStop(.48,rgba(color,.08));halo.addColorStop(1,rgba(color,0));g.fillStyle=halo;g.fillRect(-r*2,-r*2,r*4,r*4);
const hasTendrils=s.type===2||[6,8,9].includes(s.shape), hard=s.type===1||[7,9].includes(s.shape);
if(hasTendrils){const count=s.shape===6?19:s.type===2?15:11;for(let i=0;i<count;i++){let a=i/count*TAU+phase*.05;const len=r*(.23+.18*Math.sin(i*3.7+phase)+.19*(mini?.3:env.volt/100));const x=Math.cos(a)*r*.9,y=Math.sin(a)*r*.9;const ex=Math.cos(a+.08*Math.sin(phase+i))* (r+len),ey=Math.sin(a+.08*Math.sin(phase+i))*(r+len);g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(Math.cos(a-.16*Math.sin(phase+i))*(r+len*.6),Math.sin(a-.16*Math.sin(phase+i))*(r+len*.6),ex,ey);g.strokeStyle=rgba(bright(color,-35),.8);g.lineWidth=Math.max(.6,r*.017);g.stroke();g.fillStyle=rgba(bright(color,30),.7);g.beginPath();g.arc(ex,ey,Math.max(.7,r*.024),0,TAU);g.fill()}}
if(hard){for(let i=0;i<10;i++){let a=i*TAU/10+phase*.025,b=a+.25;let rr=r*(1.11+.07*Math.sin(i*2.2));g.beginPath();g.moveTo(Math.cos(a-.15)*r*.68,Math.sin(a-.15)*r*.68);g.lineTo(Math.cos(b)*rr,Math.sin(b)*rr);g.lineTo(Math.cos(a+.37)*r*.75,Math.sin(a+.37)*r*.75);g.closePath();const grad=g.createLinearGradient(-r,-r,r,r);grad.addColorStop(0,rgba(bright(color,25),.72));grad.addColorStop(.55,rgba(color,.14));grad.addColorStop(1,rgba(color,.46));g.fillStyle=grad;g.strokeStyle=rgba(bright(color,-30),.62);g.lineWidth=.7;g.fill();g.stroke()}}
outline(g,r,phase,s,0,0);
const membrane=g.createRadialGradient(-r*.42,-r*.45,r*.05,0,0,r*1.06);membrane.addColorStop(0,rgba(bright(color,80),.76));membrane.addColorStop(.25,rgba(color,.26));membrane.addColorStop(.68,rgba(color,.11));membrane.addColorStop(.87,rgba(color,.36));membrane.addColorStop(1,rgba(bright(color,40),.77));g.fillStyle=membrane;g.shadowColor='rgba(40,66,72,.22)';g.shadowBlur=r*.24;g.shadowOffsetX=r*.11;g.shadowOffsetY=r*.16;g.fill();g.shadowBlur=0;g.shadowOffsetX=0;g.shadowOffsetY=0;g.strokeStyle=rgba(bright(color,-36),.86);g.lineWidth=Math.max(.7,r*.026);g.stroke();
g.save();g.clip();for(let i=0;i<4;i++){outline(g,r,phase+i*.5,s,0,0,.93-i*.09);g.strokeStyle=rgba(color,.18-i*.025);g.lineWidth=.7;g.stroke()}
const nucleusCount=s.shape===5?4:s.shape===8?2:1;for(let k=0;k<nucleusCount;k++){let a=k*TAU/nucleusCount+phase*.27, nr=r*(nucleusCount===1?.26:.19),nx=Math.cos(a)*(nucleusCount===1?r*.09:r*.27),ny=Math.sin(a)*(nucleusCount===1?r*.09:r*.27);let ng=g.createRadialGradient(nx-nr*.3,ny-nr*.4,1,nx,ny,nr*1.17);ng.addColorStop(0,rgba(bright(color,90),.98));ng.addColorStop(.27,rgba(bright(color,20),.83));ng.addColorStop(.64,rgba(color,.48));ng.addColorStop(1,rgba(color,.03));g.fillStyle=ng;g.beginPath();g.arc(nx,ny,nr*1.15,0,TAU);g.fill();g.strokeStyle=rgba(color,.56);g.lineWidth=.5;g.beginPath();g.arc(nx,ny,nr*.86,0,TAU);g.stroke()}
for(let i=0;i<24;i++){const a=i*2.399+phase*(.10+(i%3)*.04), dist=r*(.32+.52*((i*7%23)/23)),x=Math.cos(a)*dist,y=Math.sin(a)*dist,sz=r*(.016+(i%4)*.009);g.beginPath();g.ellipse(x,y,sz*1.7,sz,a,0,TAU);g.fillStyle=rgba(bright(color,40),.18+(i%5)*.095);g.fill();if(i%3===0){g.strokeStyle=rgba(color,.22);g.lineWidth=.5;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x*.5-y*.08,y*.55+x*.08,0,0);g.stroke()}}
if(s.shape===4){g.globalCompositeOperation='screen';g.strokeStyle=rgba(color,.35);g.lineWidth=r*.055;for(let i=0;i<4;i++){g.beginPath();g.arc(0,0,r*(.38+i*.13),phase+i,phase+i+1.4);g.stroke()}}
g.restore();g.beginPath();g.ellipse(-r*.2,-r*.18,r*.73,r*.65,-.4,Math.PI*1.02,Math.PI*1.65);g.strokeStyle=rgba(bright(color,80),.75);g.lineWidth=Math.max(.6,r*.035);g.stroke();decorate(g,s,r,phase);g.restore()}
function thumbnail(canvas,s,locked=false){let w=canvas.clientWidth||100,h=canvas.clientHeight||80;canvas.width=w*2;canvas.height=h*2;let g=canvas.getContext('2d');g.scale(2,2);if(locked){g.fillStyle='#85978b';g.font='26px Arial';g.textAlign='center';g.textBaseline='middle';g.fillText('?',w/2,h/2);return}drawCell(g,{s,x:w/2,y:h/2,r:Math.min(w,h)*.29,phase:.41,pulse:0,squash:0,stretch:0,growth:0},1024,true)}
function renderStarters(){$('starters').innerHTML='';base.forEach(s=>{let b=document.createElement('button');b.className='starter';b.innerHTML='<canvas></canvas><b>'+s.name+'</b><small>'+s.desc+'</small>';b.onclick=()=>start(s.id);$('starters').appendChild(b);requestAnimationFrame(()=>thumbnail(b.querySelector('canvas'),s))})}
function drawIntro(){const c=$('introArt');if(screen!=='intro'||!c.clientWidth)return;const w=c.clientWidth,h=c.clientHeight;const d=Math.min(devicePixelRatio||1,2);c.width=w*d;c.height=h*d;const g=c.getContext('2d');g.scale(d,d);g.fillStyle='#f4f7f7';g.fillRect(0,0,w,h);let r=Math.min(w,h)*.38;g.strokeStyle='#97b1b574';for(let i=1;i<=5;i++){g.beginPath();g.arc(w/2,h/2,r*i/5,0,TAU);g.stroke()}for(let i=0;i<64;i++){let a=i/64*TAU;g.beginPath();g.moveTo(w/2+Math.cos(a)*r,h/2+Math.sin(a)*r);g.lineTo(w/2+Math.cos(a)*(r+5),h/2+Math.sin(a)*(r+5));g.stroke()}drawCell(g,{s:base[0],x:w*.42,y:h*.44,r:r*.54,phase:.4,pulse:0,squash:0,stretch:0,growth:0},2100,true);drawCell(g,{s:base[1],x:w*.68,y:h*.60,r:r*.30,phase:4,pulse:0,squash:0,stretch:0,growth:0},1300,true)}
window.addEventListener('resize',drawIntro);
function burst(c,color=c.s.color,n=20){for(let i=0;i<n;i++){let a=rng(0,TAU),v=rng(.3,2.3);particles.push({x:c.x+Math.cos(a)*c.r*.35,y:c.y+Math.sin(a)*c.r*.35,vx:Math.cos(a)*v,vy:Math.sin(a)*v,life:rng(.5,1),color})}ripples.push({x:c.x,y:c.y,r:c.r*.6,life:1,color});c.pulse=1}
function point(e){const a=canvas.getBoundingClientRect();return{x:e.clientX-a.left,y:e.clientY-a.top}}
function hit(p){return [...cells].reverse().find(c=>Math.hypot(p.x-c.x,p.y-c.y)<c.r*1.4)}
canvas.addEventListener('pointerdown',e=>{if(drag||!run||run.ended||paused)return;const p=point(e),c=hit(p);if(!c)return;if(!c.stopped||performance.now()>=c.stopped)c.track.caught=true;c.stopped=performance.now()+2000;c.vx=c.vy=0;selected=c;refresh();canvas.setPointerCapture(e.pointerId);drag={c,id:e.pointerId,x:p.x,y:p.y,sx:p.x,sy:p.y,ox:c.x,oy:c.y,moved:false,time:performance.now()};c.pulse=.8;c.squash=.45});
canvas.addEventListener('pointermove',e=>{if(!drag||e.pointerId!==drag.id)return;const p=point(e),c=drag.c;drag.moved||=Math.hypot(p.x-drag.sx,p.y-drag.sy)>6;drag.x=p.x;drag.y=p.y;c.angle=Math.atan2(p.y-c.y,p.x-c.x);c.stretch=clamp(Math.hypot(p.x-c.x,p.y-c.y)/90,0,.42);const tr=$('trash').getBoundingClientRect();const hot=drag.moved&&e.clientX>=tr.left&&e.clientX<=tr.right&&e.clientY>=tr.top&&e.clientY<=tr.bottom;$('trash').classList.toggle('hot',hot);const price=recycleValue(c,run.day);$('trashLabel').textContent=hot?(price>0?'+':'')+price+' 元':'回收'});
function release(e,cancel=false){if(!drag||drag.id!==e.pointerId)return;let d=drag,c=d.c;drag=null;c.stretch=0;c.squash=0;c.pulse=.6;$('trash').classList.remove('hot');$('trashLabel').textContent='回收';if(canvas.hasPointerCapture(e.pointerId))canvas.releasePointerCapture(e.pointerId);$('mergeHint').hidden=true;if(cancel||paused||!cells.includes(c))return;if(d.moved){c.dragCount=(c.dragCount||0)+1;c.dragTotal=(c.dragTotal||0)+1;if(c.dragCount>15){killCell(c,'被你晃死了');return}}else pet(c);const tr=$('trash').getBoundingClientRect();if(d.moved&&e.clientX>=tr.left&&e.clientX<=tr.right&&e.clientY>=tr.top&&e.clientY<=tr.bottom){discardCell(c);return}if(!d.moved&&performance.now()-d.time>500){c.track.hold=(c.track.hold||0)+(performance.now()-d.time)/1000;burst(c,c.s.color,12)}}
canvas.addEventListener('pointerup',e=>release(e));canvas.addEventListener('pointercancel',e=>release(e,true));
function killCell(c,cause){if(!run||run.ended||!cells.includes(c))return;burst(c,[151,159,163],23);cells=cells.filter(x=>x!==c);selected=cells[0]||null;refresh();if(!cells.length)finish(cause,'培養箱已空置。');else{showModal('SPECIMEN LOST',cause,'<p>'+c.s.name+' 已死亡。</p><button class="solid" id="deathOK">繼續工作</button>','death');$('deathOK').onclick=closeModal;}}
function coinFlash(c){let n=document.createElement('span');n.className='coin-pop';n.textContent='+1';n.style.left=(c.x/W*100)+'%';n.style.top=(c.y/H*100)+'%';view.append(n);setTimeout(()=>n.remove(),820);const w=$('money');w.classList.remove('money-ping');void w.offsetWidth;w.classList.add('money-ping')}
function discardCell(c){
 if(!run||!c||!cells.includes(c)||run.ended)return;
 const p=recycleValue(c,run.day),label=(p>0?'+':'')+p+' 元';
 run.money+=p;burst(c,[151,159,163],18);cells=cells.filter(v=>v!==c);selected=cells[0]||null;refresh();
 if(!cells.length)finish('培養箱已空置','你回收了最後一隻細胞。回收金額：'+label+'。');
 else{notify('已回收 '+label);}
}
$('restart').onclick=()=>{showModal('EXIT','確定結束本輪工作？','<p>結束後不會保留本輪食物、金錢及細胞。</p><button class="solid" id="endRun">結束實驗</button><button class="plain" id="keepRun">繼續工作</button>','exit');$('endRun').onclick=()=>{closeModal();finish('實驗提前結束','你決定提早離開實驗室。')};$('keepRun').onclick=closeModal};
function fusionResult(c){
 if(!c.parts)return;
 if(base.every(b=>c.parts.includes(b.id)))return byId.omni;
 const key=c.parts.join('+');
 if(key==='lum+spo'&&(c.inheritedFungus||0)+(c.food.fungus||0)>=2)return byId.mushroom;
 return byId[{'mem+spo':'mold','neu+neu+neu':'knot','lum+lum+lum':'fusion','gold+gold':'heir','gold+spo':'dynasty','gold+neu':'flex','spo+spo+spo':'crowd'}[key]]
}
function selectFinal(c,final=false){
const f=c.food||{}, ex=[['protein',30,'muscle'],['chips',3,'otaku'],['hotpot',3,'hotpot'],['ramen',3,'ramen']].filter(([k,n])=>(f[k]||0)>=n).sort((a,b)=>(f[b[0]]/b[1])-(f[a[0]]/a[1]));
const b=byId[c.baseId], total=Object.values(f).reduce((a,v)=>a+v,0),night=c.nighttime/Math.max(1,c.daylight+c.nighttime),touch=c.touch,diversity=Object.keys(f).length,high=Object.entries(f).filter(([k])=>foodBy[k]?.grade==='S').reduce((a,[,v])=>a+v,0);
if(final){
const recipe=fusionResult(c);if(recipe)return recipe;
if(c.baseId==='cry'&&c.crystals>=3)return byId.boulder;if(c.baseId==='gold')return byId.winner;if(c.baseId==='cry'&&c.dragTotal>=67)return byId.crisp;
const t=c.track||{};
for(const id of ['stone','mochi','genius','solar','vamp','bulb'])if(t['won'+id])return byId[id];
if(c.baseId==='neu'&&!t.caught)return byId.runner;
if(ex.length)return byId[ex[0][2]];
if(c.everExcited15&&(f.syringe||0)>0)return byId.addict;
if(c.everSad15)return byId.wolf;
if(run.money>=100)return byId.rich;
if(c.nearDeath)return byId.skeleton;
if(run.lightSwitches>133)return byId.blind;
if((f.algae||0)>=20)return byId.kelp;
if(foods.every(x=>(f[x.id]||0)>0))return byId.foodie;
if(['va','vb','vc','vd'].every(x=>(f[x]||0)>=3))return byId.rainbow;
if(c.touch===0&&(c.dragTotal||0)===0&&c.fedDays===20)return byId.eight;
if(c.touch>133)return byId.dog;
if(run.brightDays>=12)return byId.cookie;
if(run.darkDays===20)return byId.blackcat;
if(c.happyDays===20)return byId.angel;
}
return byId.plain
}
function streaks(c){
 const t=c.track;
 function record(k,ok,n=7){t[k]=ok?(t[k]||0)+1:0;if(t[k]>=n)t['won'+k]=true}
 if(c.baseId==='cry')record('stone',t.mineral);
 if(c.baseId==='mem')record('mochi',t.hold>=2.5);
 if(c.baseId==='neu')record('genius',t.vb);
 if(c.baseId==='lum'){record('bulb',run.dayLight>=30);record('vamp',t.night&&!t.day,10);record('solar',t.sunAlgae&&!t.night)}
 for(const k of ['hold','day','night','sunAlgae',...foods.map(f=>f.id)])delete t[k]
}
function triggerEvent(){if(Math.random()>=.05)return null;const events=[
['冰箱故障','冷藏設備停止運作，接下來兩天沒有一般免費補給。',()=>{run.fridge=2}],
['電力中斷','培養箱照明暫時失效，現在進入黑夜。',()=>{run.light='night';applyLight()}],
['設備過熱','細胞的活力下降，暫時需要休息。',()=>cells.forEach(c=>{c.mood=clamp(c.mood-15,0,100);c.health=clamp(c.health-8,0,100)})],
['未知物質混入','倉庫中出現一份神秘食物。',()=>addFood(drawFood('S'))],
['異常訊號','細胞出現不規律的脈衝。',()=>cells.forEach(c=>c.mutation+=5)],
['異常分裂','培養皿內出現分裂訊號。',()=>{if(cells.length<5)breed(cells[0])}]
];let e=events[Math.floor(Math.random()*events.length)];e[2]();run.event=e[0]+'：'+e[1];run.events.push(e[0]);return e}
const pickOne=a=>a[Math.floor(Math.random()*a.length)];
function offspring(a,b){
 const sp=a.baseId==='spo'||b?.baseId==='spo';
 const chance=b?(sp?.05:.02):(sp?.01:.005);
 if(Math.random()<chance)return chosen;
 const parents=base.filter(x=>x.id===a.baseId||x.id===b?.baseId);
 if(!parents.length||Math.random()<(b?(sp?.5:.2):(sp?.3:.15)))return pickOne(base.filter(x=>!parents.includes(x)));
 return pickOne(parents)
}
function breed(a){
 if(!a||cells.length>=5)return;
 const child=newCell(offspring(a),clamp(a.x/W+(a.x>W/2?-.22:.22),.15,.85),clamp(a.y/H+.12,.15,.85),run.day);
 cells.push(child);run.births.push(child.s.name);burst(child,child.s.color,22)
}
function fusionTick(now){
 const d=drag,h=$('mergeHint');if(phaseOf(run.day)===3||!d?.moved||paused||$('trash').classList.contains('hot')){if(d)d.target=null;h.hidden=true;return}
 const a=d.c,b=cells.find(x=>x!==a&&(a.baseId!==x.baseId||a.baseId!=="mem"||a.parts||x.parts)&&Math.hypot(x.x-a.x,x.y-a.y)<(a.r+x.r)*.82);
 if(b!==d.target){d.target=b;d.since=now}
 h.hidden=!b;if(!b)return;
 const duration=now-d.since;h.textContent='融合中 '+Math.floor(Math.min(100,duration/20))+'% · 放開取消';
 if(duration<2000)return;
 const parts=[...(a.parts||[a.baseId]),...(b.parts||[b.baseId])].sort();
 const same=parts.every(id=>id===parts[0]);
 const f=newCell(same?byId[parts[0]]:offspring(a,b),b.x/W,b.y/H,run.day);
 f.parts=parts;
 f.inheritedFungus=[a,b].reduce((n,c)=>n+(c.inheritedFungus||0)+(c.food.fungus||0),0);
 if(same&&f.baseId==='cry')f.crystals=parts.length;
 f.s={...f.s,name:f.s.name+' ×'+parts.length,shape:f.crystals>=3?7:f.crystals===2?8:f.s.shape};
 drag=null;h.hidden=true;if(canvas.hasPointerCapture(d.id))canvas.releasePointerCapture(d.id);
 cells=cells.filter(x=>x!==a&&x!==b);cells.push(f);selected=f;burst(f,f.s.color,45);refresh();notify('融合成功 · '+f.s.name)
}
function nextDay(){if(!run||run.ended)return;if(drag)release({pointerId:drag.id},true);for(const c of cells){streaks(c);endTouchDay(c);if(c.fed){c.fedDays=(c.fedDays||0)+1;if(c.mood>=75)c.happyDays=(c.happyDays||0)+1}else{c.hunger++;if(c.hunger===6)c.nearDeath=true;c.health=clamp(c.health-6,0,100);c.mood=clamp(c.mood-5,0,100)}settleMood(c);if(run.day<20)dailyMoodDecay(c);c.fed=false;c.dragCount=0}
if(run.dayLight>=50)run.brightDays++;if(run.dayDark>=37.5)run.darkDays++;run.dayLight=0;run.dayDark=0;
const dead=cells.filter(c=>c.hunger>=7);cells=cells.filter(c=>c.hunger<7);if(dead.length)notify('餓死了');if(!cells.length){refresh();finish('餓死了','培養箱已空置。');return}
if(run.day>=20){finish('20 天工作完成','實驗結果已確認。');return}
let prev=phaseOf(run.day);run.day++;run.time=DAY;run.light='day';run.event='培養設備正常。';applyLight();run.births=[];const parents=cells.slice();let e=triggerEvent();dailySupply();
for(const parent of parents){const period=parent.baseId==='spo'?2:5;if(!parent.hunger&&(run.day-parent.born+1)%period===0)breed(parent)}
let next=phaseOf(run.day);if(next!==prev){cells.forEach(c=>{c.r=radius(c);burst(c,c.s.color,30)})}
refresh();showDayNotice(next!==prev,e)
}
function showDayNotice(stageChanged=false,event=null){
 const date=String(run.day).padStart(2,'0'),stage=stageNames[phaseOf(run.day)];
 run.pendingDay=true;run.growth=stageChanged;run.incident=event?[event[0],event[1]]:null;
 const notes=[stageChanged?'進入'+stage+'階段':'',event?event[0]+' · '+event[1]:'',run.births?.length?'新生 · '+run.births.join('、'):''].filter(Boolean);
 showModal('DAILY SUPPLY','第 '+date+' 天 / 20','<div id="notes"></div><div class="mealHead">餵食對象<button id="mealLight"></button></div><div id="targets"></div><div id="meal"></div><button class="solid" id="startDay">開始今天</button>','day',false);
 $('notes').textContent=notes.join('　');$('meal').append(pantry);
 $('mealLight').onclick=()=>{$('lightToggle').onclick();renderFood()};
 $('startDay').onclick=()=>{
 if(!run.pendingDay||run.dailyOptions.length&&!run.choice)return;
 if(run.choice&&run.choice!=='skip')feed(run.choice,'daily');else run.dailyPicked='skip';
 run.pendingDay=false;closeModal();
 };renderFood();
}
function finish(title,desc){if(!run||run.ended)return;let survived=title==='20 天工作完成';run.ended=true;let results=survived?cells.map(c=>selectFinal(c,true)):[];showModal(survived?'EXPERIMENT COMPLETE':'EXPERIMENT END',title,'<p>'+desc+'</p><div id="resultList"></div><p>工作紀錄：第 '+run.day+' 天 ／ 餘額 '+run.money+' 元</p><button class="solid" id="newRun">開始新的實驗</button><button class="plain" id="goTitle">返回標題</button>','result',false);let box=$('resultList');for(const s of results){let el=document.createElement('div');el.innerHTML='<canvas class="result-img"></canvas><div class="result-name">'+s.name+'</div><div class="micro">'+s.en+'</div><p class="result-copy">'+s.desc+'</p>';box.appendChild(el);requestAnimationFrame(()=>thumbnail(el.querySelector('canvas'),s))}function exit(s){$('modal').classList.remove('open');document.body.style.overflow='';modalMode=null;paused=false;run=null;cells=[];selected=null;$('money').textContent='¥ 0';showScreen(s)}$('newRun').onclick=()=>exit('selection');$('goTitle').onclick=()=>exit('intro')}
const dust=Array.from({length:80},()=>({x:Math.random(),y:Math.random(),s:rng(.4,1.4),p:rng(0,TAU)}));
let lastFrame=0;const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
function countLight(step){
 run[run.light==='day'?'dayLight':'dayDark']+=step;
 for(const c of cells)c[run.light==='day'?'daylight':'nighttime']+=step
}
function frame(t){requestAnimationFrame(frame);const elapsed=Math.min(1,(t-last)/1000);last=t;if(screen!=='game'||!run||!W||!H)return;if(!paused&&!run.ended&&!document.hidden&&elapsed>0){fusionTick(t);const step=Math.min(elapsed,run.time);
const before=run.time;run.time-=step;
if(before>20&&run.time<=20){
 countLight(before-20);
 if(run.light!=='night'){run.light='night';applyLight()}
 countLight(20-run.time);
}else countLight(step);
if(run.time<=0)nextDay();updateClock()}
let dt=clamp((t-lastFrame)/16.667,0,2)||1;lastFrame=t;const T=reduce?t*.25:t;ctx.setTransform(dpr,0,0,dpr,0,0);let night=run.light==='night';const bg=ctx.createRadialGradient(W*.5,H*.46,10,W*.5,H*.5,Math.max(W,H)*.65);bg.addColorStop(0,night?'#40525b':'#ffffff');bg.addColorStop(.57,night?'#23343c':'#f7f8f8');bg.addColorStop(1,night?'#172831':'#d9e1e2');ctx.fillStyle=bg;ctx.fillRect(0,0,W,H);
let rr=Math.min(W*.46,H*.46),cx=W*.5,cy=H*.49;ctx.lineWidth=.8;ctx.strokeStyle=night?'#b5d9e326':'#728a9128';for(let i=0;i<5;i++){ctx.beginPath();ctx.arc(cx,cy,rr*(.18+i*.2),0,TAU);ctx.stroke()}ctx.strokeStyle=night?'#a2c3ce62':'#82969c74';ctx.beginPath();ctx.arc(cx,cy,rr*1.09,0,TAU);ctx.stroke();for(let i=0;i<80;i++){const a=i/80*TAU,d=rr*1.09;ctx.beginPath();ctx.moveTo(cx+Math.cos(a)*d,cy+Math.sin(a)*d);ctx.lineTo(cx+Math.cos(a)*(d+(i%5===0?7:3)),cy+Math.sin(a)*(d+(i%5===0?7:3)));ctx.stroke()}
for(const p of dust){let x=p.x*W+Math.sin(T*.00021+p.p)*4,y=p.y*H+Math.cos(T*.00024+p.p)*5;ctx.fillStyle=night?'rgba(157,200,213,.23)':'rgba(107,129,138,.19)';ctx.fillRect(x,y,p.s,p.s)}
for(const c of cells){if(!paused&&!run.ended){if(drag&&drag.c===c){let targetX=clamp(drag.x+drag.ox-drag.sx,c.r*.8,W-c.r*.8),targetY=clamp(drag.y+drag.oy-drag.sy,c.r*.8,H-c.r*.8);c.x+=(targetX-c.x)*.24*dt;c.y+=(targetY-c.y)*.24*dt;if(!drag.moved&&performance.now()-drag.time>400)c.squash=Math.min(1,(performance.now()-drag.time)/1700)}else if(t>=(c.stopped||0)&&drag?.target!==c){let drift=(.10+clamp(c.activity,0,40)*.006)*(c.s.type===2?1.65:1);c.vx=c.vx*.98+Math.sin(T*.0007+c.phase)*drift*.035;c.vy=c.vy*.98+Math.cos(T*.0006+c.phase*2)*drift*.035;c.x+=c.vx*dt;c.y+=c.vy*dt;c.angle*=.93;c.stretch*=.86;c.squash*=.9;for(const b of cells){if(b===c||b===drag?.c)continue;let dx=c.x-b.x,dy=c.y-b.y,len=Math.hypot(dx,dy)||1,over=(c.r+b.r)*1.2-len;if(over>0){c.x+=dx/len*over*.018*dt;c.y+=dy/len*over*.018*dt}}}c.x=clamp(c.x,c.r*.9,W-c.r*.9);c.y=clamp(c.y,c.r*.9,H-c.r*.9);c.pulse*=.94}
drawCell(ctx,c,T);if(c===selected){ctx.strokeStyle=night?'#9ee3ee':'#2499b5';ctx.lineWidth=1;const ring=c.r*1.45;for(let i=0;i<4;i++){ctx.beginPath();ctx.arc(c.x,c.y,ring,i*Math.PI/2+.21,i*Math.PI/2+.47);ctx.stroke()}ctx.font='10px monospace';ctx.fillStyle=night?'#a6e5ef':'#2499b5';ctx.textAlign='center';ctx.fillText('●',c.x,c.y-ring-8)}}
for(let i=particles.length-1;i>=0;i--){let p=particles[i];p.x+=p.vx*dt;p.y+=p.vy*dt;p.life-=.015*dt;if(p.life<=0){particles.splice(i,1);continue}ctx.beginPath();ctx.fillStyle=rgba(p.color,p.life*.75);ctx.arc(p.x,p.y,1.2,0,TAU);ctx.fill()}
for(let i=ripples.length-1;i>=0;i--){let p=ripples[i];p.r+=1.1*dt;p.life-=.025*dt;if(p.life<=0){ripples.splice(i,1);continue}ctx.strokeStyle=rgba(p.color,p.life*.5);ctx.lineWidth=.8;ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,TAU);ctx.stroke()}
}
document.addEventListener('visibilitychange',()=>{last=performance.now();});showStory();requestAnimationFrame(drawIntro);requestAnimationFrame(frame)
