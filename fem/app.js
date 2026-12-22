"use strict";
const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s));
const ICONS={
 learn:'M12 6C9 3 6 3 2 4v15c4-1 7-1 10 2 3-3 6-3 10-2V4c-4-1-7-1-10 2Zm0 0v15',
 pen:'M14 5l5 5m-1-8 4 4-13 13-6 2 2-6Z',
 exam:'M9 4H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2h-3M9 2h6v5H9zM8 12h8M8 17h5',
 formula:'M18 3H6l7 9-7 9h12m0-18v3m0 15v-3',
 progress:'M3 20V9m6 11V4m6 16v-7m6 7V7',
 save:'M5 4a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v18l-7-5-7 5Z',
 search:'M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0Zm-2 6 6 6',
 moon:'M21 13A9 9 0 0 1 11 3 9 9 0 1 0 21 13Z',
 sun:'M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5',
 right:'m9 6 6 6-6 6',next:'M3 12h18m-7-7 7 7-7 7',left:'m15 6-6 6 6 6',back:'M21 12H3m7 7-7-7 7-7',
 check:'m5 12 4 4L20 5',x:'m5 5 14 14M19 5 5 19',menu:'M3 5h18M3 12h18M3 19h18',
 target:'M21 12a9 9 0 1 1-9-9m4 9a4 4 0 1 1-4-4m0 4 8-8m-3-1v4h4',
 bulb:'M9 21h6m-6-4c0-3-4-4-4-8a7 7 0 0 1 14 0c0 4-4 5-4 8Z',
 graph:'M3 3v18h18M4 16l5-7 5 4 6-9',
 timer:'M20 14a8 8 0 1 1-16 0 8 8 0 1 1 16 0ZM10 2h4m-2 4V2m6 6 2-2m-8 8 3-4',
 flag:'M5 21V4c5-5 9 5 15 0v10c-6 5-10-5-15 0',
 download:'M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5',upload:'M12 16V3m-5 5 5-5 5 5M4 16v5h16v-5',
 layout:'M3 4h18v16H3ZM9 4v16',layers:'m2 7 10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5',
 notes:'M4 4h16v16H4zM8 9h8M8 14h6',copy:'M9 9h12v13H9ZM5 16H3V2h13v3'
};
const I=n=>`<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="${ICONS[n]}"/></svg>`;
const logo=`<svg class="logomark" viewBox="0 0 40 40" aria-hidden="true"><rect width="40" height="40" rx="11" fill="#087562"/><path d="M5.7 29 18.7 7.5 34 29zM12 18.5h14L20 29Z" fill="none" stroke="#dbfff1" stroke-width="1.45" stroke-linejoin="round"/><path d="M12 18.5 18.7 7.5 26 18.5z" fill="#97e9c9"/><g fill="white">${[[6,29],[18.7,7.5],[34,29],[20,29],[12,18.5],[26,18.5]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1.8"/>`).join('')}</g></svg>`;
const esc=x=>String(x??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;');
const mathCache=new Map(), macros={'\\norm':'\\lVert #1\\rVert','\\abs':'\\lvert #1\\rvert','\\RR':'\\mathbb R','\\dx':'\\,\\mathrm{d}x','\\dd':'\\,\\mathrm{d}','\\supp':'\\operatorname{supp}','\\grad':'\\nabla','\\eps':'\\varepsilon'};
function math(s,display=false){
 const key=String(display)+s;
 if(mathCache.has(key))return mathCache.get(key);
 let tex=s.replaceAll('∫','\\int ').replaceAll('′',"'").replaceAll('″',"''").replaceAll('√3','\\sqrt3').replaceAll('‖','\\Vert ').replaceAll('≥','\\ge ').replaceAll('≤','\\le ').replaceAll('ε','\\varepsilon ').replaceAll("∇","\\nabla ");
 try{
 const m=katex.renderToString(tex,{displayMode:display,strict:'ignore',trust:false,throwOnError:true,macros:{...macros}});
 const r=display?'<div class="eq">'+m+'</div>':'<span class="math-inline">'+m+'</span>';
 mathCache.set(key,r);return r;
 }catch(error){console.error(s,error);return '<span class="math-error">'+esc(s)+'</span>'}
}
const fmt=s=>String(s).split('**').map((section,j)=>{
 const body=section.split('$').map((v,i)=>i%2?math(v):esc(v)).join('');
 return j%2?'<strong>'+body+'</strong>':body
}).join('');
const button=(a,t,c='btn',attrs='')=>`<button type="button" class="${c}" data-action="${a}" ${attrs}>${t}</button>`;
const iconBtn=(act,icon,label,c='')=>button(act,I(icon),'ico '+c,`aria-label="${label}" title="${label}"`);
const chip=l=>`<span class="chip ${l.tier}">${l.tier} · ${tierNames[l.tier]}</span>`;
const num=x=>String(x).padStart(2,'0');
const tierNames={A:'完整默写',B:'主要步骤',C:'只记结论'},labels=['未学','看懂','能默写','限时通过'];
const DAYS=['一维基础、弱形式与收敛','单元、自由度与基本估计','条件数、区域分解与模考'];
const shortNames=['非均匀网格组装','P₂ 元误差估计','Ritz 方法','对流扩散与误差估计','对称梯度与 Korn 不等式','Stokes 方程','误差收敛性','边界层与数值振荡','三角形 P₂ 基函数','Morley 元与弱式','Argyris 连续性','二次插值误差','均值 Poincaré','逆估计','Morley 格式判断','迹不等式','Nédélec 棱元','九次四面体元','对称算子的谱','Argyris 条件数','非重叠分解','乘法 Schwarz','重叠区域分解','下界与最优性','CG 与 PCG','重叠宽度'];
LESSONS.forEach((l,i)=>{l.id=i;l.short=shortNames[i];l.steps=TEXT.derive[i]});
const dayList=d=>LESSONS.filter(l=>l.day===d);
const initial=()=>({version:1,last:0,seen:false,mode:'step',rec:{},draft:{},sets:{},events:[]});
let S=initial(),storageOK=true;
try{const old=JSON.parse(localStorage.getItem('fem:study:v1'));if(old&&old.version===1)S=old}catch{storageOK=false}
const rec=i=>S.rec[i]??=( {level:0,idx:0,ok:[],star:false,errors:[],notes:'',best:0} );
function save(){try{localStorage.setItem('fem:study:v1',JSON.stringify(S))}catch{storageOK=false;toast('无法写入浏览器存储，请及时导出存档。')}}
function toast(s){const t=$('#toast');t.textContent=s;t.classList.add('show');clearTimeout(toast.id);toast.id=setTimeout(()=>t.classList.remove('show'),2900)}
function mark(n){return `<i class="mark m${n}" aria-label="${labels[n]}">${n>=2?I(n===3?'timer':'check'):''}</i>`}
function setLevel(i,v,manual=false){const r=rec(i);r.level=manual?v:Math.max(v,r.level);save()}
function levelSelect(l){return `<select aria-label="${l.code} 学习状态" data-level="${l.id}">${labels.map((v,i)=>`<option value="${i}" ${rec(l.id).level===i?'selected':''}>${v}</option>`).join('')}</select>`}
function errorLog(i,e){const r=rec(i);if(!r.errors.includes(e))r.errors.unshift(e);r.errors=r.errors.slice(0,14);save()}
const stages=['读懂题目','选用工具','逐步推导','考场默写'];
let lesson=S.last,day=LESSONS[lesson].day,view='learn',filter='all',formulaPane='formulas',visMode=0,boardState=[5,8],examSel='',clockId;
const lastIndex=l=>l.steps.length+2;
const whichStage=(l,index)=>index<2?index:(index===lastIndex(l)?3:2);
const stageIndex=(l,n)=>n===3?lastIndex(l):n;
function header(){
 $('#header').innerHTML=button('drawer',I('menu'),'ico','id="drawer" aria-label="打开目录"')+`<a class="brand" href="#learn">${logo}有限元自习室</a><nav aria-label="主导航">${[['learn','学习课堂'],['exam','闭卷训练'],['formula','考点速查'],['progress','学习进度']].map(([v,t])=>`<a class="navlink ${view===v?'current':''}" href="#${v}" ${view===v?'aria-current="page"':''}>${I(v)}${t}</a>`).join('')}</nav><div class="topactions">${button('search',I('search')+'<span>搜索题目或考点</span><kbd>/</kbd>','flex search','aria-label="搜索题目或考点"')}${iconBtn('theme',document.documentElement.dataset.theme==='dark'?'sun':'moon','切换明暗主题')}</div>`;
}
function sidebar(){
 const list=dayList(day),n=list.filter(l=>rec(l.id).level>0).length;
 const container=$('#sidebar'),old=container.scrollTop;
 container.innerHTML=`<div class="sidebar-in"><div class="line side-title"><span>复习目录</span><small>${n} / ${list.length} 已学</small></div><div class="days" aria-label="选择复习日">${[1,2,3].map(i=>button('day:'+i,'第 '+i+' 天',day===i?'active':'',`aria-pressed="${i===day}"`)).join('')}</div><div>${Object.entries(tierNames).map(([c,name])=>{const group=list.filter(l=>l.tier===c);return `<div class="sectionlabel"><span class="tag ${c}">${c}</span>${name}<span class="num">${group.length} 题</span></div>${group.map(l=>`<a class="sideitem ${view==='learn'&&lesson===l.id?'active':''}" href="#learn/${l.id+1}" title="${l.code} ${l.title}">${mark(rec(l.id).level)}<span class="code">${l.code}</span><span class="clip">${l.short}</span>${rec(l.id).star?I('save'):''}</a>`).join('')}`}).join('')}</div></div><div class="sidefoot">${button('daily:'+day,I('exam')+'第 '+day+' 天验收'+I('right'))}</div>`;
 container.scrollTop=old;
}
function syncShell(){header();sidebar()}
function toggleDrawer(force){let show=force??!document.body.classList.contains('open');document.body.classList.toggle('open',show);$('#scrim').hidden=!show;$('#sidebar').inert=!show&&innerWidth<=965}
function modal(title,body){
 const d=$('#dialog');d.innerHTML=`<div class="line modal-title"><h2 id="dialog-title">${title}</h2>${iconBtn('close','x','关闭')}</div><div class="modal-body">${body}</div>`;
 if(!d.open)d.showModal();d.scrollTop=0
}
const closeModal=()=>$('#dialog').close();
function go(url){if(location.hash==='#'+url)route();else location.hash=url}
function route(){
 clearInterval(clockId);toggleDrawer(false);closeModal();
 const [v,id]=location.hash.slice(1).split('/');
 view=['learn','progress','formula','exam'].includes(v)?v:'learn';
 if(view==='learn'){
  lesson=LESSONS[Number(id)-1]?Number(id)-1:S.last;
  day=LESSONS[lesson].day;S.last=lesson;save();visMode=0;boardState=[5,8]
 }
 if(view==='exam')examSel=validSet(id)?id:'';
 if(view==='progress'||view==='formula')filter='all';
 syncShell();render();window.scrollTo(0,0);
 const active=$('.sideitem.active');if(active){const el=$('#sidebar');if(active.offsetTop+active.offsetHeight>el.scrollTop+el.clientHeight-76||active.offsetTop<el.scrollTop)el.scrollTop=active.offsetTop-160}
}
window.addEventListener('hashchange',route);
function render(up=false){
 clearInterval(clockId);
 const title={learn:LESSONS[lesson].title,formula:'考点速查',exam:'闭卷训练',progress:'学习进度'}[view];
 document.title=title+' · 有限元自习室';
 $('#main').innerHTML='<div class="inside">'+({learn:learnView,formula:formulas,exam:examView,progress:progressView}[view]())+'</div>';
 draw();if(up)window.scrollTo(0,0);if(!storageOK)$('#main').insertAdjacentHTML('afterbegin','<div class="mistake">浏览器未允许本地存储。请在离开前导出进度。</div>');
}
function table(rows){return '<div class="twrap"><table>'+rows.map((row,i)=>{const c=i?'td':'th';return '<tr>'+row.map(t=>'<'+c+'>'+fmt(t)+'</'+c+'>').join('')+'</tr>'}).join('')+'</table></div>'}
function blocks(items){return items.map(([k,a,b])=>{
 switch(k){case'p':return '<p>'+fmt(a)+'</p>';case's':return '<h3>'+fmt(a)+'</h3>';case'des':return '<p class="desc">'+fmt(a)+'</p>';case'eq':return math(a,true);case'tb':return table(a);case'key':case'note':return `<div class="${k==='key'?'info':'mistake'}"><strong>${fmt(a)}</strong>　${fmt(b)}</div>`;case'fg':return diagram(a);default:return ''}
}).join('')}
function toolFor(l){
 const glossary=termsFor(l);
 return `<div class="topic"><h2 class="flex">${I('bulb')}用哪个工具，为什么？</h2><p>${fmt(l.tool)}</p>${glossary}${l.id===1?blocks(TEXT.norms):''}</div>`
}
function termsFor(l){
 const related=[[0,2,3,4,28],[5,6,8,9,11,13,14,29],[7,10,11,12,27],[6,10,11,12,13,14,15,16,30],[19,21],[12,19,16,31],[1,15],[1,32],[18,22,33],[2,6,19,20,21],[19,20,34],[18,17,13,35],[11,12,17],[17,22,36],[19,20,37],[16,20,21],[16,20,38],[18,20,34],[7,23,24,39],[22,24,36],[25,20,37],[25,26,27],[3,26,40],[24,22],[24,25],[9,25]][l.id];
 return '<div class="info"><strong>用到的概念</strong>'+related.map(i=>`<p><b>${fmt(GLOSSARY[i][0])}</b>　${fmt(GLOSSARY[i][1])}</p>`).join('')+'</div>'
}
function questionPanel(l){return `<div class="questionbox"><b>${l.code}　题意整理</b>${fmt(l.question)}</div>`}
function readFor(l){
 return `<div class="topic"><h2 class="flex">${I('learn')}题目在问什么？</h2><p>${fmt(l.question)}</p>${l.id===0?chart():''}${[6,8,20].includes(l.id)?diagram(({6:'lshape',8:'triangles',20:'domains'})[l.id]):''}<div class="tipline">${I('bulb')}<p>${fmt(l.goal)}</p></div></div>`
}
function probe(l,idx){
 if(idx<2){const [q,a,b,c,why]=l.quiz[idx];return {q,answers:[a,b,c],why}}
 const ix=idx-2;
 const [q,answers]=l.gaps[ix];return {q,answers,why:l.rubric[ix]}
}
function quizHTML(l,idx,review=false){
 const data=probe(l,idx);const pos=(l.id*5+idx*7+1)%data.answers.length;
 const choices=data.answers.map((v,i)=>[i,v]);choices.push(...choices.splice(0,pos));
 const passed=!review&&rec(l.id).ok.includes(idx);

 return `<section class="quiz" id="${review?'reviewQuiz':'quiz'}" data-qid="${l.id}" data-idx="${idx}"><div class="q-label">${I('target')}${review?'上次内容抽查':idx<2?'随堂小测':'补全这一步'}</div><h3>${fmt(data.q).replace('§','<span class="green"> ______ </span>')}</h3><div class="choices">${choices.map(([i,t],j)=>button('answer:'+i,`<i>${'ABC'[j]}</i><span>${fmt(t)}</span>`,'choice'+(passed&&i===0?' right':''),passed?'disabled':'')).join('')}</div><div class="feedback" aria-live="polite">${passed?'回答正确。'+fmt(data.why):''}</div></section>`
}
function handleAnswer(i,el){
 const box=el.closest('.quiz'),id=Number(box.dataset.qid),idx=Number(box.dataset.idx);
 const review=box.id==='reviewQuiz',msg=box.querySelector('.feedback'),{why,q}=probe(LESSONS[id],idx);
 if(i!==0){
   el.classList.add('wrong');el.disabled=true;msg.classList.add('fail');msg.innerHTML='再想一步。'+fmt(why);
   errorLog(id,q.replace('§','____')+' → '+why);return
 }
 msg.classList.remove('fail');msg.innerHTML='回答正确。'+fmt(why);
 box.querySelectorAll('.choice').forEach(b=>{b.disabled=true;b.classList.remove('wrong')});el.classList.add('right');
 if(review){$('#reviewNext').disabled=false;return}
 const r=rec(id);if(!r.ok.includes(idx))r.ok.push(idx);r.ok.sort((a,b)=>a-b);S.seen=true;S.reviewId=id;
 if(r.ok.length>=lastIndex(LESSONS[id]))setLevel(id,1);
 save();sidebar();const next=$('#nextBtn');if(next)next.disabled=false;
 const sel=$('.tools select');if(sel)sel.value=r.level;
 $$('.step').forEach((s,n)=>{if(n<3&&allowed(LESSONS[id],stageIndex(LESSONS[id],n+1)))s.classList.add('done')})
}
function allowed(l,n){const r=rec(l.id);return n<=0||Array.from({length:n},(_,i)=>i).every(i=>r.ok.includes(i))}
function jump(n){
 const l=LESSONS[lesson];
 if(n<0||n>lastIndex(l))return;
 if(!allowed(l,n)&&S.mode==='step'){
   const first=Array.from({length:n},(_,i)=>i).find(i=>!rec(l.id).ok.includes(i));
   modal('先完成这一步',`<p>逐步学需要先答对当前小测。想直接阅读后面的内容，可以随时切换到通读。</p><div class="line" style="margin-top:18px">${button('goto:'+first,'回到未通过的小测') }${button('free:'+n,'切换通读','btn primary')}</div>`);return
 }
 rec(l.id).idx=n;save();render(true)
}
function rubricHtml(steps){return '<ol class="formula-list">'+steps.map(x=>'<li>'+fmt(x)+'</li>').join('')+'</ol>'}
function lessonEnd(l){
 return `<div class="topic"><h2 class="flex">${I('pen')}考场默写版</h2><p class="lead">${({A:'合上材料后，完整写出每一步推导及定理条件。',B:'先写清证明的主要步骤和每一步的依据。',C:'记住结论及其适用条件，能用一句话解释原因。'})[l.tier]}</p>${rubricHtml(l.rubric)}</div><div class="line">${button('write:'+l.id,I('exam')+'闭卷重写本题','btn primary')}${button('known','标记看懂 '+I('check'))}</div>`
}
function deriveStep(l,j,full){
 const [name,body]=l.steps[j];
 return `<section class="topic" id="part-${j+2}"><h2>${full?num(j+1)+'　':''}${fmt(name)}</h2>${blocks(body)}</section>`
}
function learnView(){
 const l=LESSONS[lesson],r=rec(lesson),idx=Math.min(r.idx,lastIndex(l)),stage=whichStage(l,idx),full=S.mode==='full';
 const header=`<div class="topichead"><div class="line"><div class="crumb flex"><span class="full">第 ${l.day} 天</span><span class="full">${I('right')}</span><span>作业${l.code[0]}</span>${I('right')}<span>第 ${l.code.slice(1)} 题</span>${chip(l)}</div><div class="tools flex">${iconBtn('star','save',r.star?'取消收藏':'收藏本题',r.star?'on':'')}${levelSelect(l)}${button('mode',I('layers')+(full?'逐步学':'通读'),'btn'+(full?' chosen':''),'title="切换逐步学习与整题通读"')}</div></div><h1>${l.title}</h1>
 <div class="stages" aria-label="学习步骤">${stages.map((name,n)=>{
 const done=n===3?r.level>=2:allowed(l,stageIndex(l,n+1));
 return button('stage:'+n,`<i>${done?I('check'):n+1}</i>${name}`,'step '+(done?'done ':'')+(n===stage?'active':''))+ (n<3?'<div class="stepsline"></div>':'')
 }).join('')}</div></div>`;
 let body='';
 if(full){
 body=`<div id="part-0">${readFor(l)}</div><div class="divider"></div><div id="part-1">${toolFor(l)}</div><div class="divider"></div>${l.steps.map((s,j)=>deriveStep(l,j,true)).join('')}<div class="divider"></div><div id="part-${lastIndex(l)}">${lessonEnd(l)}</div>`
 }else{
 if(stage>0)body+='<details class="summary" style="margin:-12px 0 20px"><summary>回看题目</summary>'+questionPanel(l)+'</details>';
 if(stage===0)body+=readFor(l);
 if(stage===1)body+=toolFor(l);
 if(stage===2)body+=`<div class="stepper"><small>推导 ${idx-1} / ${l.steps.length}</small>${l.steps.map((_,j)=>button('goto:'+(j+2),String(j+1),idx===j+2?'live':'')).join('')}</div>`+deriveStep(l,idx-2,false);
 if(stage===3)body+=lessonEnd(l);
 else body+=quizHTML(l,idx);
 }
 const end=full||stage===3;
 const next=lesson<LESSONS.length-1&&LESSONS[lesson+1].day===l.day?button('lesson:'+(lesson+1),'下一题 '+I('next'),'btn primary'):button('daily:'+day,'开始当天验收 '+I('next'),'btn primary');
 return header+body+`<div class="line bottomnav">${full?(lesson?button('lesson:'+(lesson-1),I('back')+'上一题','textbtn'):'<span></span>'):idx?button('goto:'+(idx-1),I('back')+'上一步','textbtn'):'<small>答对后可进入下一步，也可随时通读。</small>'}${end?next:button('goto:'+(idx+1),(stage===2&&idx+1<lastIndex(l)?'下一步':stages[whichStage(l,idx+1)])+I('next'),'btn primary','id="nextBtn" '+(r.ok.includes(idx)?'':'disabled'))}</div>${notepad(l)}`
}
function notepad(l){return `<details class="summary" ${rec(l.id).notes?'open':''}><summary>本题笔记与易错点</summary><textarea data-note="${l.id}" maxlength="3500" placeholder="记下卡住的步骤，内容仅保存在本浏览器中。" aria-label="本题笔记">${esc(rec(l.id).notes)}</textarea></details>`}


function chart(){
 return `<div class="visual" id="mainChart"><div class="line"><div class="flex vtitle">${I('graph')}一维有限元网格</div><div class="vis-modes">${['网格划分','帽子函数','调节节点'].map((t,i)=>button('vis:'+i,t,visMode===i?'active':'',`aria-pressed="${visMode===i}"`)).join('')}</div></div>
 <svg class="scene" data-scene="main" role="img" aria-label="横坐标为 0、四分之一、二分之一和 1 的非均匀网格，两端固定为零"></svg>
 <div class="vlegend">${visMode===1?'<span><i></i>第一顶帽子 φ₁</span><span><i class="dotted"></i>第二顶帽子 φ₂</span>':'<span><i></i>分片一次折线</span><span><i class="dotted"></i>精确解</span><span><i class="node"></i>内部节点</span>'}</div>
 ${visMode===2?`<div class="slider-grid">${boardState.map((v,i)=>`<label>${i===0?'u₁':'u₂'}　<output id="value${i}">${v}/128</output><input type="range" min="0" max="11" step="1" value="${v}" data-slide="${i}"></label>`).join('')}</div>`:''}</div>`
}
function diagram(a){
 return `<div class="visual"><svg class="scene" role="img" aria-label="${({hats:'两个一次帽子函数',exact:'有限元折线与解析解',lshape:'均匀加密的正方形与 L 形域',triangles:'三角形三顶点、六节点和重心坐标',domains:'非重叠与重叠区域的节点划分'})[a]}" data-scene="${a}"></svg></div>`
}
function draw(){
 const mint='#6ceccc',gold='#ffce81',white='#e7fffa',grid='#679c98',deem='#b8d5cf';
 for(const svg of $$('svg.scene')){
 const w=svg.clientWidth,h=svg.clientHeight,k=svg.dataset.scene;if(w<10)continue;
 svg.setAttribute('viewBox','0 0 '+w+' '+h);
 const tiny=w<470,fs=tiny?11:13,px=x=>Math.round(x*10)/10;
 let art='';
 const tx=(x,y,t,c=white,size=fs,f='inherit')=>{art+=`<text x="${px(x)}" y="${px(y)}" text-anchor="middle" fill="${c}" font-family="${f}" font-size="${size}">${t}</text>`};
 const line=(x,y,a,b,c=grid,weight=1,dash='')=>{art+=`<line x1="${px(x)}" y1="${px(y)}" x2="${px(a)}" y2="${px(b)}" stroke="${c}" stroke-width="${weight}" stroke-dasharray="${dash}"/>`};
 const dot=(x,y,c,r=4)=>{art+=`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="#103c3c" stroke-width="1.5"/>`};
 const poly=(p,c=white,weight=2,fill='none',dash='')=>{art+=`<polyline points="${p.map(v=>v.map(px).join(',')).join(' ')}" fill="${fill}" stroke="${c}" stroke-linecap="round" stroke-linejoin="round" stroke-width="${weight}" stroke-dasharray="${dash}"/>`};
 if(['hats','exact','main'].includes(k)){
 const mode=k==='main'?visMode:k==='hats'?1:0,offset=tiny?19:43,Y0=h-49,X=x=>offset+(w-2*offset)*x,Y=v=>Y0-v*(Y0-25)/(mode===2?11:9);
 const axis=[0,.25,.5,1],vals=mode===2?boardState:[5,8];
 const pts=axis.map((v,i)=>[X(v),Y([0,...vals,0][i])]);
 art=`<defs><linearGradient id="fill${k}" x1="0" x2="0" y1="0" y2="1"><stop stop-color="#50e9c0" stop-opacity=".27"/><stop offset="1" stop-color="#50e9c0" stop-opacity=".025"/></linearGradient></defs>`;
 if(mode===1){
  [[.25,mint,0,.5,'φ₁'],[.5,gold,.25,1,'φ₂']].forEach(([x,c,a,b,s])=>{
    line(X(x),Y0,X(x),28,grid,1,'4 5');poly([[X(a),Y0],[X(x),30],[X(b),Y0]],c,2.6,'url(#fill'+k+')',x===.5?'6 4':'');dot(X(x),30,c,5);tx(X(x),17,s,c,16,'Georgia,serif')
  });tx(X(0)-9,34,'1',deem);line(X(0),30,X(.25)-5,30,grid,.8,'3 4');
 }else{
  const truth=Array.from({length:161},(_,i)=>{const x=i/160;return [X(x),Y(128*(x-x*x*x)/6)]});
  poly(pts,'none',0,'url(#fill'+k+')');
  for(let i=1;i<3;i++){
   const [x,y]=pts[i];line(x,Y0,x,y,grid,1.2,'4 4');
   art+=`<circle cx="${x}" cy="${y}" r="11" fill="#ffcf8233"/>`
  }
  poly(truth,gold,1.9,'none','6 5');poly(pts,mint,2.9);
  for(let i=1;i<3;i++){const [x,y]=pts[i];dot(x,y,gold,5.8);tx(x,y-15,i===1?'u₁':'u₂',gold,16,'Georgia,serif')}
 }
 line(X(0)-10,Y0,X(1)+10,Y0,'#99bdb8',1.1);poly([[X(1)+5,Y0-3],[X(1)+11,Y0],[X(1)+5,Y0+3]],deem,1.1);
 line(X(0),Y0+5,X(0),13,'#99bdb8',1.1);poly([[X(0)-3,19],[X(0),12],[X(0)+3,19]],deem,1.1);
 if(!tiny){tx(X(1)+23,Y0+5,'x',deem,16,'Georgia');tx(X(0)-20,17,'u',deem,16,'Georgia')}
 axis.forEach((t,i)=>{
  const x=X(t);if(!i||i===3)dot(x,Y0,white,5.3);else dot(x,Y0,mint,3.7);
  tx(x,Y0+20,['0','1/4','1/2','1'][i],white,fs+1);
  if(i<3){const z=X(axis[i+1]),y=Y0+37;line(x+2,y,z-2,y,'#68948f',.8);line(x+2,y-4,x+2,y+4);line(z-2,y-4,z-2,y+4);
  const size=tiny?25:34;
  art+=`<rect x="${(x+z)/2-size/2}" y="${y-10}" width="${size}" height="18" fill="#134243" rx="4"/>`;tx((x+z)/2,y+4,['K₁','K₂','K₃'][i],deem,fs,'Georgia,serif')}
 });
 }else if(k==='triangles'){
  const ww=w/3,s=Math.min(ww*.73,145);
  for(let j=0;j<3;j++){
   const x=ww*(j+.5),y=h*.45,A=[x-s/2,y+s*.4],B=[x+s/2,y+s*.4],C=[x-s*.12,y-s*.46],P=[A,B,C];
   poly([...P,A],mint,2,'#63e3b611');P.forEach(([a,b],i)=>{dot(a,b,mint,4.5);let [m,n]=P[(i+1)%3],[u,v]=P[(i+2)%3];const ax=(m+u)/2,ay=(n+v)/2;
    if(j===1){dot(ax,ay,gold,4.8);tx(ax+[11,-11,0][i],ay+[1,1,17][i],String(4+i),gold);tx(a+[-8,8,0][i],b+(i===2?-9:15),String(i+1))}
    if(j===2)line(a,b,ax,ay,grid,1.3)
   });
   if(j===2)dot(x-s*.04,y+s*.34/3,gold,5);
   tx(x,h-9,['一次元','二次元','重心'][j]);
  }
 }else if(k==='lshape'||k==='domains'){
   const hlen=Math.min(h-55,w*.36),N=8,d=hlen/N,T=18;
   for(let j=0;j<2;j++){
    const L=w*(j?.75:.25)-hlen/2;
    if(k==='lshape'){
     for(let m=0;m<N;m++)for(let n=0;n<N;n++){
      if(j&&m>=4&&n<4)continue;
      const x=L+m*d,y=T+n*d;
      poly([[x,y],[x+d,y],[x+d,y+d],[x,y+d],[x,y],[x+d,y+d]],mint,.85,'#57d8b711')
     }
     if(j){dot(L+4*d,T+4*d,gold,5);tx(L+6*d,T+3*d,'270°',gold)}
    }else{
     for(let m=0;m<2;m++){
       const a=m?4-j:0,b=m?8:4+j,c=m?gold:mint;
       poly([[a,0],[b,0],[b,8],[a,8],[a,0]].map(([i,k])=>[L+i*d,T+k*d]),c,1.6,c+'15')
     }
     for(let m=1;m<N;m++)for(let n=1;n<N;n++)dot(L+m*d,T+n*d,m===4?white:m<4?mint:gold,tiny?2.2:3)
    }
    tx(L+4*d,T+hlen+23,(k==='domains'?['界面单独分组','中间两层重叠']:['正方形','L 形区域'])[j])
   }
 }
 svg.innerHTML=art;
 }
}
window.addEventListener('resize',()=>{draw();if(innerWidth>965)toggleDrawer(false);else $('#sidebar').inert=!document.body.classList.contains('open')});
function pageTitle(t,s){return `<div class="page-head"><h1>${esc(t)}</h1><p>${esc(s)}</p></div>`}
function formulas(){
 const pane=formulaPane;
 const selected=LESSONS.filter(l=>filter==='all'||filter===l.tier);
 return pageTitle('考点速查','按题号回看默写骨架，或从概念找到最小例子。')+`<div class="pillbar">${button('pane:formulas','默写提纲',pane==='formulas'?'active':'')}${button('pane:terms','概念词典',pane==='terms'?'active':'')}${button('search',I('search')+' 搜索','flex')}</div>`+
 (pane==='terms'?'<div class="gloss">'+GLOSSARY.map(([k,v])=>`<div class="panel"><h3>${fmt(k)}</h3><p>${fmt(v)}</p></div>`).join('')+'</div>':
 `<div class="pillbar">${['all','A','B','C'].map((k,i)=>button('filter:'+k,i?k+' 类':'全部',filter===k?'active':'')).join('')}</div><div class="formulas">${selected.map(l=>`<article class="panel"><div class="line"><a class="full-link" href="#learn/${l.id+1}"><span class="course-id">${l.code}</span>${l.title}</a>${chip(l)}</div>${rubricHtml(l.rubric)}<div class="line"><a class="textbtn" href="#learn/${l.id+1}">查看讲解 ${I('right')}</a>${button('write:'+l.id,I('pen')+'默写本题','textbtn')}</div></article>`).join('')}</div>`)
}
function searchDialog(){
 modal('搜索题目与概念','<input type="search" id="find" autocomplete="off" placeholder="试试 一2、弱形式、Morley、条件数…" class="field" aria-label="搜索关键字"><div id="results"></div>');search('');$('#find').focus()
}
function search(s){
 const norm=v=>v.normalize('NFKD').replace(/\p{M}/gu,'').toLowerCase().replace(/\s/g,'');
 const q=norm(s);
 let ls=LESSONS.filter(l=>norm([l.code,l.title,l.short,l.question,l.tool,l.goal,...l.rubric].join(' ')).includes(q));
 ls.sort((a,b)=>Number(norm(b.title+b.code).includes(q))-Number(norm(a.title+a.code).includes(q)));
 const terms=GLOSSARY.filter(t=>q&&norm(t.join(' ')).includes(q));
 $('#results').innerHTML='<div class="divider"></div>'+terms.map(t=>`<div class="result"><strong>${fmt(t[0])}</strong><p>${fmt(t[1])}</p></div>`).join('')+ls.map(l=>`<a href="#learn/${l.id+1}" class="result"><span class="course-id">${l.code}</span>${l.title}<small>第 ${l.day} 天 · ${l.tier} 类</small></a>`).join('')+(!ls.length&&!terms.length?'没有匹配的题目，换一个关键词试试。':'')
}

function validSet(k){return /^(?:mock|[dv][123]|q(?:[0-9]|1[0-9]|2[0-5]))$/.test(k||'')}
function stagedSolution(l){
 if(view!=='exam'||!S.sets[examSel]?.submitted)return '';
 return l.steps.map(([title,parts],j)=>'<h3>'+num(j+1)+'　'+fmt(title)+'</h3>'+blocks(parts.filter(([kind],k)=>kind!=='fg'&&!(kind==='des'&&parts[k-1]?.[0]==='fg')))).join('')
}
function testInfo(k){
 if(k==='mock')return {name:'三天综合模考',mins:60,tasks:TEXT.exam.map(([t,p,a],i)=>({title:t,prompt:blocks(p),solution:blocks(a),rub:TEST_RUBRIC[i],weight:[15,15,15,10,15,10,10,10][i],link:[0,1,3,6,10,5,18,21][i],byStep:[[0,0,0,0,0],[2,1,1],[3,3,3],[6,13],[10,10,14],[5,16],[18,18],[20,21]][i]}))};
 const n=+k.slice(1);
 if(k[0]==='v')return {name:'第 '+n+' 天 · 变式练习',mins:16,tasks:VARIANTS[n-1].map(([t,p,rub],i)=>({title:t,prompt:fmt(p),rub,weight:50,link:[[0,0],[8,10],[19,20]][n-1][i]}))};
 const rows=k[0]==='d'?dayList(n).filter(l=>l.tier==='A'):[LESSONS[n]];
 const single=k[0]==='q';
 return {name:single?rows[0].code+' · 闭卷默写':'第 '+n+' 天 · A 类验收',mins:single?(rows[0].tier==='A'?12:rows[0].tier==='B'?8:4):rows.length*12,tasks:rows.map((l,i)=>({title:l.code+'　'+l.title,prompt:fmt(l.question),solution:stagedSolution(l),rub:l.rubric,link:l.id,weight:Math.floor(100/rows.length)+(i<100%rows.length?1:0)}))}
}
function examView(){
 if(!examSel){
 const entry=(k,t,desc)=>{const info=testInfo(k);const st=S.sets[k];return `<article class="panel"><div class="line"><span class="q-label">${I('timer')}${info.mins} 分钟 · ${info.tasks.length} 题</span>${st?.result!=null?'<small>最近 '+st.result+' 分</small>':''}</div><h3>${t}</h3><p>${desc}</p><a class="btn ${k==='mock'?'primary':''}" href="#exam/${k}">${st?.result!=null?'查看批改':st?.submitted?'继续批改':st?.start?'继续作答':'开始训练'} ${I('next')}</a></article>`};
 return pageTitle('闭卷训练','先默写当天全部 A 题，再做两道变式。第三天最后做综合模考。')+
 '<div class="cardgrid">'+[1,2,3].map(n=>entry('d'+n,'第 '+n+' 天 · A 类验收',dayList(n).filter(l=>l.tier==='A').map(l=>l.code).join('、')+'　'+DAYS[n-1])+entry('v'+n,'第 '+n+' 天 · 变式练习',VARIANTS[n-1].map(t=>t[0]).join(' / '))).join('')+
 entry('mock','综合模考 · 100 分','8 道题跨三天，覆盖组装、证明、特殊单元与预条件。')+'</div><div class="info">计时从点击「开始计时」起算。书写时可输入普通文字、数字或公式，也可以在纸上作答后在框中写出核心步骤。交卷后逐点对照评分，未通过的题目可单独重写。</div>'
 }
 const k=examSel,t=testInfo(k),st=S.sets[k];
 const back='<a class="textbtn" href="#exam">'+I('back')+'全部训练</a>';
 if(!st?.start)return back+`<section class="panel"><h1>${t.name}</h1><p>${t.tasks.length} 题 · ${t.mins} 分钟 · 满分 100 分</p>${t.tasks.map((a,i)=>`<div class="line summary"><b>${num(i+1)}　${a.title}</b><small>${a.weight} 分</small></div>`).join('')}<div class="info">作答期间不显示答案。关掉页面计时仍会继续，超时可以接着练，记为非限时成绩。交卷后按参考步骤逐项核对，成绩由勾选的步骤计算。</div>${button('start','开始计时 '+I('next'),'btn primary')}</section>`;
 const head=back+'<div class="page-head" style="margin:13px 0 0"><h1>'+t.name+'</h1></div>';
 if(!st.submitted){
 clockId=setInterval(updateClock,500);setTimeout(updateClock,0);
 return head+`<div class="watch line"><span class="flex">${I('timer')}<span id="time" class="clock"></span></span><span class="small" id="answerCount"></span>${button('submit','交卷核对','btn primary')}</div>`+
 t.tasks.map((a,i)=>`<article class="paper"><div class="line"><h3>${num(i+1)}　${a.title}</h3><small>${a.weight} 分</small></div><div class="topic">${a.prompt}</div><textarea rows="6" maxlength="8000" data-ans="${i}" aria-label="第 ${i+1} 题作答" placeholder="写下你的解题过程，每行一步。草稿会保存在当前浏览器。">${esc(st.ans[i])}</textarea></article>`).join('')+button('submit','交卷并核对步骤 '+I('next'),'btn primary')
 }
 return head+gradeView(t,st)
}
function updateClock(){
 const st=S.sets[examSel];if(!st||!$('#time'))return;
 const secs=Math.ceil((st.until-Date.now())/1000);
 $('#time').textContent=secs<=0?'已超时':num(Math.floor(secs/60))+':'+num(secs%60);
 $('#answerCount').textContent=st.ans.filter(x=>x.trim()).length+' / '+st.ans.length+' 已答'
}
function begin(){
 const t=testInfo(examSel);t.tasks.forEach((_,i)=>delete S.draft[examSel+':'+i]);S.sets[examSel]={start:Date.now(),until:Date.now()+t.mins*60000,ans:t.tasks.map(()=>''),checks:t.tasks.map(a=>a.rub.map(()=>false)),submitted:0,result:null};
 save();render(true)
}
function submit(force){
 const st=S.sets[examSel],n=st.ans.filter(v=>!v.trim()).length;
 if(!force&&n){modal('还有 '+n+' 题未填写',`<p>如果已经在纸上完成，可以直接核对。空白题默认不得分，核对纸笔答案时可手动勾选。</p><div class="line" style="margin-top:20px">${button('close','继续作答')}${button('submit:yes','确认交卷','btn primary')}</div>`);return}
 closeModal();st.submitted=Date.now();save();render(true)
}
function score(t,st){return Math.round(t.tasks.reduce((total,a,i)=>total+a.weight*st.checks[i].filter(Boolean).length/a.rub.length,0))}
function clues(text,ref){
 if(!text.trim())return '未输入文字，若在纸上作答，请逐项核对。';
 const terms=['边界','分部积分','无散度','零均值','正则','稠密','紧','有限维','正交','归一化','最小值','零点','连续','中点','常数','一次','二次','三阶','对偶','梯度','Rolle','Galerkin','Poincaré','Céa','Rayleigh','投影','残量','Hessian','插值','能量','逆估计','重叠','支集','单射','正定','核','法向','切向','斜率','导数','零空间','常数','奇异','符号','夹持','条件数','刚度','重心','体积','积分','对称','伸缩'];
 const normalize=s=>s.toLowerCase().normalize('NFKD').replace(/\p{M}|\s/gu,'');
 const key=[...new Set(terms.filter(t=>ref.includes(t)).concat(ref.match(/\d+\/\d+/g)||[]))].slice(0,4);
 if(!key.length)return '核对本步的公式、符号与前提。';
 const missing=key.filter(t=>!normalize(text).includes(normalize(t)));
 return missing.length?'请核对是否遗漏「'+missing.join('、')+'」':'已找到相关词，仍需核对推理是否成立。'
}
function gradeView(t,st){
 const graded=st.result!==null;
 return `<div class="watch line"><span class="flex green"><b>${graded?'成绩':'当前核对'}　<span id="score">${score(t,st)}</span> / 100</b></span><small>${st.submitted<=st.until?'时限内交卷':'超时练习'}</small>${graded?button('again','重新练习'):button('graded','保存批改结果','btn primary')}</div>
 <div class="info">一题内各步骤等分。${graded?'未通过的步骤已标出，重写时会重新隐藏答案。':'先看每一行提示，再对照参考步骤。仅当条件和推理都写全时才勾选。文字匹配只提示可能的遗漏，不会替你判断证明正确性。'}</div>`+
 t.tasks.map((a,i)=>{
 const missed=a.rub.filter((v,j)=>!st.checks[i][j]);
 return `<article class="paper" id="task-${i}"><h3>${num(i+1)}　${a.title} · ${a.weight} 分</h3><div class="topic">${a.prompt}</div><div class="questionbox"><b>我的答案</b><div style="white-space:pre-wrap;overflow-wrap:anywhere">${esc(st.ans[i]||'未输入，按纸面答案核对')}</div></div>
 ${a.rub.map((v,j)=>`<label class="checkrow"><input type="checkbox" data-score="${i}-${j}" ${st.checks[i][j]?'checked':''} ${graded?'disabled':''}><span>${j+1}. ${fmt(v)}<small class="${graded&&!st.checks[i][j]?'bad':''}">${graded?(st.checks[i][j]?'已通过':'本步未通过，请补齐后重写。'):esc(clues(st.ans[i],v))}</small></span></label>`).join('')}
 ${a.solution?'<details class="summary"><summary>完整参考解答</summary><div class="topic">'+a.solution+'</div></details>':''}
 ${graded&&missed.length?`<div class="mistake">需补写第 ${a.rub.map((v,j)=>st.checks[i][j]?'':j+1).filter(Boolean).join('、')} 步。</div>${button('rewrite:'+i,'立即重写这道题','btn primary')}`:''}
 ${Number.isInteger(a.link)?` <a class="textbtn" href="#learn/${a.link+1}">回看对应考点 ${I('right')}</a>`:''}
 </article>`}).join('')+(graded?`<div class="line wrap"><a href="#progress" class="btn">查看进度与错点</a>${button('report',I('copy')+'学习报告')}${button('export',I('download')+'导出存档')}${examSel[0]==='d'?`<a class="btn primary" href="#exam/v${examSel[1]}">当天变式练习 ${I('next')}</a>`:examSel==='v3'?'<a class="btn primary" href="#exam/mock">开始综合模考</a>':''}</div>`:button('graded','保存批改结果','btn primary'))
}
function finishScoring(){
 const t=testInfo(examSel),st=S.sets[examSel];
 st.result=score(t,st);const mistakes=[];
 t.tasks.forEach((a,i)=>{
  let missing=a.rub.filter((x,j)=>!st.checks[i][j]);
  if(missing.length)mistakes.push({title:a.title,lines:missing});
  if(Number.isInteger(a.link)){
   if(missing.length){a.rub.forEach((v,j)=>{if(!st.checks[i][j])errorLog(a.byStep?.[j]??a.link,v)})}
   else if(examSel[0]==='q'||examSel[0]==='d'){setLevel(a.link,st.submitted<=st.until?3:2)}
  }
 });
 S.events.unshift({name:t.name,score:st.result,time:Date.now(),mistakes});S.events=S.events.slice(0,30);S.seen=true;
 const reviewed=t.tasks.find((a,i)=>Number.isInteger(a.link)&&st.checks[i].some(v=>!v))||t.tasks.find(a=>Number.isInteger(a.link));
 if(reviewed)S.reviewId=reviewed.link;
 save();sidebar();render(true)
}
function rewrite(i,compare=false){
 const a=testInfo(examSel).tasks[i],k=examSel+':'+i;
 modal('错题重写 · '+esc(a.title),`<div class="topic">${a.prompt}</div><textarea data-rewrite="${k}" rows="6" maxlength="6000" placeholder="不看答案，从第一步重新写。" aria-label="错题重写">${esc(S.draft[k]||'')}</textarea>${compare?rubricHtml(a.rub)+button('close','结束核对','btn primary'):button('compare:'+i,'写完了，核对步骤','btn primary')}`)
}
function progressView(){
 const n=LESSONS.filter(l=>rec(l.id).level>0).length;
 const filtered=LESSONS.filter(l=>filter==='all'||(filter==='star'?rec(l.id).star:filter==='errors'?rec(l.id).errors.length:filter==='A'?l.tier==='A':rec(l.id).level===+filter));
 return pageTitle('学习进度','按小问保存 26 个单元的状态、错点和笔记。进度只在当前浏览器保存。')+
 `<div class="panel"><div class="line"><h2>已学 ${n} / 26</h2><span class="small">A 类能默写 ${LESSONS.filter(l=>l.tier==='A'&&rec(l.id).level>=2).length} / 11</span></div><div class="meter" style="margin:15px 0"><i style="width:${n/26*100}%"></i></div><p>下次从 <a class="textbtn" href="#learn/${nextStart()+1}">${LESSONS[nextStart()].code} ${LESSONS[nextStart()].title} ${I('right')}</a> 开始</p><div class="flex wrap">${button('report',I('copy')+'复制学习报告') }${button('export',I('download')+'导出存档') }${button('import',I('upload')+'导入存档')}<input type="file" id="restore" hidden accept="application/json,.json"></div></div>
 <div class="pillbar">${[['all','全部'],['A','只看 A 类'],['star','我的收藏'],['errors','有错点'],...labels.map((v,i)=>[String(i),v])].map(([k,t])=>button('filter:'+k,t,filter===k?'active':'')).join('')}</div>`+
 [1,2,3].map(d=>{const part=filtered.filter(l=>l.day===d);return part.length?`<section class="panel"><h3>第 ${d} 天 · ${DAYS[d-1]}</h3>${part.map(l=>{const r=rec(l.id);return `<div class="archive-item"><div class="line"><button data-action="lesson:${l.id}"><span class="chip ${l.tier}">${l.tier}</span>${l.code}　${l.title}</button>${levelSelect(l)}${iconBtn('star:'+l.id,'save',r.star?'取消收藏':'收藏',r.star?'on':'')}</div>
 ${r.errors.length?`<details class="summary"><summary>${r.errors.length} 个错点</summary>${rubricHtml(r.errors)}${button('write:'+l.id,'重写本题','textbtn')}　${button('clear:'+l.id,'已订正，移出错题','textbtn')}</details>`:''}
 ${r.notes?'<div class="info" style="overflow-wrap:anywhere">'+esc(r.notes)+'</div>':''}</div>`}).join('')}</section>`:''}).join('')+
 (!filtered.length?'<div class="info">当前筛选下没有题目。可以切换到「全部」。</div>':'')+
 (S.events.length?'<h2>训练记录</h2>'+S.events.map(e=>`<details class="summary"><summary>${esc(e.name)}　${e.score} 分　<small>${new Date(e.time).toLocaleDateString('zh-CN')}</small></summary>${e.mistakes.map(x=>'<b>'+esc(x.title)+'</b>'+rubricHtml(x.lines)).join('')||'本轮全部步骤通过。'}</details>`).join(''):'')
}
function nextStart(){
 const row=LESSONS.find(l=>l.tier==='A'&&rec(l.id).level<2);
 const r=rec(S.last);
 return r.level===0&&r.idx>0?S.last:row?.id??LESSONS.find(l=>rec(l.id).level<1)?.id??S.last
}
function report(){
 const l=LESSONS[nextStart()];
 return ['有限元闭卷复习记录',...LESSONS.map(a=>{let r=rec(a.id);return a.code+' '+a.title+' · '+labels[r.level]+(r.errors.length?'\\n错点 '+r.errors.join(' / '):'')+(r.notes?'\\n笔记 '+r.notes:'')}),'训练记录',...S.events.map(e=>e.name+' '+e.score+' 分 '+e.mistakes.map(m=>m.title+' '+m.lines.join(' / ')).join('；')),'下次起点 '+l.code+' '+l.title+' · '+stages[whichStage(l,rec(l.id).idx)]].join('\n').replaceAll('\\n','\n')
}
function download(){
 const a=document.createElement('a'),u=URL.createObjectURL(new Blob([JSON.stringify(S,null,2)],{type:'application/json'}));a.href=u;a.download='有限元复习进度-'+new Date().toISOString().slice(0,10)+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(u),2000)
}
let pending=null;
async function restoreFile(file){
 if(!file)return;
 try{
  if(file.size>4000000)throw Error();
  const p=JSON.parse(await file.text());const valid=(test)=>{if(!test)throw Error('invalid')};
  valid(p.version===1&&Number.isInteger(p.last)&&!!LESSONS[p.last]&&p.rec&&['step','full'].includes(p.mode)&&Array.isArray(p.events)&&p.draft&&p.sets);
  valid(!Array.isArray(p.rec)&&!Array.isArray(p.draft)&&!Array.isArray(p.sets));
  valid(p.reviewId===undefined||Number.isInteger(p.reviewId)&&!!LESSONS[p.reviewId]);
  for(const [i,r] of Object.entries(p.rec)){
    valid(/^\d+$/.test(i)&&!!LESSONS[i]&&Number.isInteger(r.level)&&r.level>=0&&r.level<=3&&Number.isInteger(r.idx)&&r.idx>=0&&r.idx<=lastIndex(LESSONS[i])&&Array.isArray(r.ok)&&r.ok.every(v=>Number.isInteger(v)&&v>=0&&v<lastIndex(LESSONS[i]))&&Array.isArray(r.errors)&&r.errors.every(e=>typeof e==='string')&&typeof r.notes==='string')
  }
  for(const [k,st] of Object.entries(p.sets)){
    valid(validSet(k)&&Number.isFinite(st.start)&&Number.isFinite(st.until)&&Number.isFinite(st.submitted)&&(st.result===null||Number.isFinite(st.result)));
    const t=testInfo(k);valid(Array.isArray(st.ans)&&Array.isArray(st.checks)&&st.ans.length===t.tasks.length&&st.ans.every(a=>typeof a==='string')&&st.checks.length===t.tasks.length&&st.checks.every((a,j)=>Array.isArray(a)&&a.length===t.tasks[j].rub.length&&a.every(c=>typeof c==='boolean')))
  }
  p.events.forEach(e=>valid(Number.isFinite(e.score)&&Number.isFinite(e.time)&&typeof e.name==='string'&&Array.isArray(e.mistakes)&&e.mistakes.every(m=>typeof m.title==='string'&&Array.isArray(m.lines)&&m.lines.every(x=>typeof x==='string'))));
  pending=p;modal('导入进度',`<p>新存档将替换这台设备上的学习记录。可以先导出原有记录留作备份。</p><div class="line" style="margin-top:15px">${button('export','备份当前记录')}${button('confirmImport','确认导入','btn primary')}</div>`)
 }catch{toast('存档格式无效，原有进度保持不变。')}
}


function reviewDialog(){
 const l=LESSONS[S.reviewId]||LESSONS[S.last],r=rec(l.id);
 const pool=r.ok.length?r.ok:r.level?l.gaps.map((_,j)=>j+2):[0];
 const ix=pool[Math.floor(Math.random()*pool.length)];
 modal('回忆上次的内容',`<p class="muted">${l.code} · ${l.title}</p>${quizHTML(l,ix,true)}<div class="line">${button('close','稍后复习','textbtn')}${button('close','继续学习','btn primary','id="reviewNext" disabled')}</div>`)
}
function act(action,el){
 const [a,b]=action.split(':'),n=Number(b),l=LESSONS[lesson],r=rec(lesson);
 switch(a){
 case 'close':closeModal();break;
 case 'drawer':toggleDrawer();break;
 case 'theme':{
   const color=document.documentElement.dataset.theme==='dark'?'light':'dark';document.documentElement.dataset.theme=color;
   try{localStorage.setItem('fem:color',color)}catch{} header();break
 }
 case 'day':day=n;sidebar();$('#sidebar').scrollTop=0;
 if(view==='learn'&&innerWidth>965&&l.day!==n)go('learn/'+(dayList(n)[0].id+1));break;
 case 'lesson':go('learn/'+(n+1));break;
 case 'daily':go('exam/d'+n);break;
 case 'search':searchDialog();break;
 case 'mode':S.mode=S.mode==='step'?'full':'step';save();render(true);break;
 case 'star':{const j=b===undefined?lesson:n;const p=rec(j);p.star=!p.star;save();sidebar();render();toast(p.star?'已加入收藏，可在学习进度中查看。':'已取消收藏。');break}
 case 'answer':handleAnswer(n,el);break;
 case 'vis':visMode=n;$('#mainChart').outerHTML=chart();draw();break;
 case 'free':closeModal();S.mode='full';save();render(true);document.getElementById('part-'+n)?.scrollIntoView();break;
 case 'stage':case 'goto':{
  const j=a==='stage'?stageIndex(l,n):n;
  closeModal();if(S.mode==='full')document.getElementById('part-'+j)?.scrollIntoView({block:'start'});else jump(j);break
 }
 case 'known':setLevel(lesson,1);S.seen=true;S.reviewId=lesson;save();sidebar();render();toast('已记录本题进度。');break;
 case 'pane':formulaPane=b;filter='all';render();break;
 case 'filter':filter=b;render();break;
 case 'write':go('exam/q'+n);break;
 case 'clear':rec(n).errors=[];save();render();break;
 case 'start':begin();break;
 case 'submit':submit(b==='yes');break;
 case 'graded':finishScoring();break;
 case 'again':modal('再练一次',`<p>开始后会替换本次答卷，历次分数仍保留在学习进度中。</p><div class="line" style="margin-top:20px">${button('close','取消')}${button('restart','重新计时','btn primary')}</div>`);break;
 case 'restart':closeModal();begin();break;
 case 'rewrite':rewrite(n);break;
 case 'compare':rewrite(n,true);break;
 case 'report':modal('本次复习记录',`<textarea id="reportText" rows="11" readonly aria-label="复习记录">${esc(report())}</textarea>${button('copy','复制全部内容','btn primary')}`);break;
 case 'copy':{const f=$('#reportText');f.select();try{navigator.clipboard.writeText(f.value).then(()=>{el.textContent='已复制'}).catch(()=>{el.textContent='已选中，可直接复制'})}catch{el.textContent='已选中，可直接复制'}break}
 case 'export':download();break;
 case 'import':$('#restore').value='';$('#restore').click();break;
 case 'confirmImport':if(pending){S=pending;pending=null;save();closeModal();go('learn/'+(S.last+1));toast('进度已恢复。')}break
 }
}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-action]');
 if(b&&!b.disabled)act(b.dataset.action,b);
 const link=e.target.closest('a[href^="#"]');
 if(link&&!e.metaKey&&!e.ctrlKey&&!e.shiftKey){toggleDrawer(false);closeModal();if(link.hash===location.hash){e.preventDefault();route()}}
});
document.addEventListener('input',e=>{
 const el=e.target;
 if(el.id==='find')search(el.value);
 if(el.hasAttribute('data-slide')){const j=+el.dataset.slide;boardState[j]=el.valueAsNumber;$('#value'+j).textContent=el.value+'/128';draw()}
 if(el.hasAttribute('data-ans')){S.sets[examSel].ans[+el.dataset.ans]=el.value;save();updateClock()}
 if(el.hasAttribute('data-note')){rec(+el.dataset.note).notes=el.value;save()}
 if(el.dataset.rewrite){S.draft[el.dataset.rewrite]=el.value;save()}
});
document.addEventListener('change',e=>{
 const el=e.target;
 if(el.hasAttribute('data-level')){
   setLevel(+el.dataset.level,+el.value,true);S.seen=true;S.reviewId=+el.dataset.level;save();sidebar();if(view==='progress')render();toast('进度已更新。')
 }
 if(el.hasAttribute('data-score')){const [i,j]=el.dataset.score.split('-').map(Number),st=S.sets[examSel];st.checks[i][j]=el.checked;$('#score').textContent=score(testInfo(examSel),st);save()}
 if(el.id==='restore')restoreFile(el.files[0])
});
document.addEventListener('keydown',e=>{
 if(e.key==='Escape')toggleDrawer(false);
 if(e.key==='/'&&!$('#dialog').open&&!e.ctrlKey&&!e.metaKey&&!/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)){e.preventDefault();searchDialog()}
});
$('#dialog').addEventListener('click',e=>{if(e.target===$('#dialog')){const r=e.target.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closeModal()}});
const returning=S.seen&&(!location.hash||/^#learn(?:\/|$)/.test(location.hash));
route();
if(returning)reviewDialog();

