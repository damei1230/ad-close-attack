const PICS={
  "night": {
    "w": 800,
    "h": 450,
    "src": "images/night.jpg"
  },
  "ramen": {
    "w": 800,
    "h": 450,
    "src": "images/ramen.jpg"
  },
  "lotion": {
    "w": 800,
    "h": 450,
    "src": "images/lotion.jpg"
  },
  "evening": {
    "w": 800,
    "h": 450,
    "src": "images/evening.jpg"
  },
  "romance": {
    "w": 800,
    "h": 450,
    "src": "images/romance.jpg"
  },
  "morning": {
    "w": 800,
    "h": 450,
    "src": "images/morning.jpg"
  },
  "gym": {
    "w": 800,
    "h": 600,
    "src": "images/gym.jpg"
  },
  "battle": {
    "w": 800,
    "h": 450,
    "src": "images/battle.jpg"
  },
  "revenge": {
    "w": 800,
    "h": 450,
    "src": "images/revenge.jpg"
  },
  "gacha": {
    "w": 600,
    "h": 800,
    "src": "images/gacha.jpg"
  },
  "banner_headphone": {
    "w": 1230,
    "h": 192,
    "src": "images/banner_headphone.jpg"
  },
  "banner_manga": {
    "w": 1230,
    "h": 192,
    "src": "images/banner_manga.jpg"
  },
  "banner_job": {
    "w": 1230,
    "h": 192,
    "src": "images/banner_job.jpg"
  },
  "banner_video": {
    "w": 1230,
    "h": 192,
    "src": "images/banner_video.jpg"
  }
};
const $=s=>document.querySelector(s),stage=$('#stage'),menu=$('#menu');
let start=0,penalty=0,total=0,raf;
const rand=a=>a[Math.random()*a.length|0];
const svg=(body,fit='meet')=>`<svg viewBox="0 0 200 110" preserveAspectRatio="xMidYMid ${fit}">${body}</svg>`;
const texts=[
['おめでとうございます!','あなたは100万人目の訪問者です','🎉🎁🎊','#ffd54a','#e8532f'],
['ウイルスが9999個!','壊れるかも！？','👾⚠️👾','#3a0d4f','#111111'],
['今だけ99%OFF','通常価格 1,000,000円の石','✨🪨✨','#1b2a6b','#c9a227'],
['スマホの容量が限界?','この広告も容量を使います','📱💥','#d9d9e8','#77778c'],
['知らないと損する','損する話を知る方法','💸🤔💸','#d6ffd9','#2f7d4f']];

const colors=[['#fff','#222'],['#fff3a6','#222'],['#e5261f','#fff'],['#1463d8','#fff'],['#eee','#999'],['#e9edf2','#333']];
const scroll=$('#scroll'),page=$('#page'),layer=$('#layer');
let spawned=0,running=false;
const now=()=>((performance.now()-start)/1000+penalty);
const left=()=>layer.querySelectorAll('.ad').length;
function update(){
  $('#left').textContent='出ている広告 '+left();
  scroll.style.overflowY=layer.querySelector('.full')?'hidden':'auto';
}
function tick(){$('#time').textContent=now().toFixed(2)+'秒';raf=requestAnimationFrame(tick);}
function miss(e){
  penalty++;
  const p=document.createElement('div'),r=stage.getBoundingClientRect();
  p.className='pen';p.textContent='+1秒';
  p.style.left=e.clientX-r.left+'px';p.style.top=e.clientY-r.top-30+'px';
  stage.append(p);setTimeout(()=>p.remove(),600);
  
}
const picAds=['ramen','lotion','romance','gym','battle','revenge','gacha'];
let queue=[];
function nextPic(){
  if(!queue.length)queue=[...picAds].sort(()=>Math.random()-.5);
  return queue.pop();
}
const img=k=>`<img src="${PICS[k].src}" width="${PICS[k].w}" height="${PICS[k].h}" alt="広告の画像" draggable="false">`;
// ×の置き場所。四隅のどこかにランダム
function moveX(x,spots=[[0,0],[1,0],[0,1],[1,1]]){
  const [h,v]=rand(spots);
  x.style.right='auto';
  x.style.left=`calc((100% - ${x.classList.contains('tiny')?20:28}px) * ${h})`;
  x.style.top=`calc((100% - ${x.classList.contains('tiny')?20:28}px) * ${v})`;
}
// 出現アニメーション。下部バナーは下から出す
function animate(ad,size){
  const name=size==='banner'?'from-bottom':rand(['from-left','from-right','from-top','from-bottom','zoom','bounce','spin']);
  ad.style.animation=name+' .75s ease-out backwards';
}
function position(ad){
  ad.style.left=Math.random()*Math.max(0,stage.clientWidth-ad.offsetWidth)+'px';
  ad.style.top=Math.random()*Math.max(0,$('#pops').clientHeight-ad.offsetHeight)+'px';
  // 画像の読み込みなどで後から大きくなっても、バナーの上に収める
  new ResizeObserver(()=>{
    const max=Math.max(0,$('#pops').clientHeight-ad.offsetHeight);
    if(ad.offsetTop>max)ad.style.top=max+'px';
  }).observe(ad);
}
// 画面サイズが変わったら、はみ出した広告を戻す
window.addEventListener('resize',()=>{
  document.querySelectorAll('#pops .ad').forEach(ad=>{
    ad.style.left=Math.max(0,Math.min(ad.offsetLeft,stage.clientWidth-ad.offsetWidth))+'px';
    ad.style.top=Math.max(0,Math.min(ad.offsetTop,$('#pops').clientHeight-ad.offsetHeight))+'px';
  });
});
// 朝・夕方・夜を全部見ると×が出るリゾート広告
function resort(){
  const views=[['morning','朝'],['evening','夕方'],['night','夜']],seen=new Set([0]);
  let i=0;
  const ad=document.createElement('div');
  ad.className='ad big pic';ad.style.setProperty('--a','#fff');ad.style.setProperty('--f','#222');
  ad.innerHTML=`<small>広告</small><div class="body"><div class="view">${img('morning')}<button class="arrow" data-d="-1" style="left:4px" aria-label="前の写真">‹</button><button class="arrow" data-d="1" style="right:4px" aria-label="次の写真">›</button></div><b></b><span>朝・夕方・夜、すべてご覧ください</span></div><button class="x" aria-label="閉じる" hidden></button>`;
  const x=ad.querySelector('.x'),pic=ad.querySelector('img'),label=ad.querySelector('b');
  const show=()=>{pic.src=PICS[views[i][0]].src;label.textContent=`南の島リゾートの${views[i][1]}(${seen.size}/3)`;};
  ad.onclick=e=>{
    const d=+e.target.dataset.d;
    if(d){i=(i+d+3)%3;seen.add(i);show();if(seen.size===3)x.hidden=false;}
    else if(e.target===x){ad.remove();update();}
    else miss(e);
  };
  moveX(x);
  show();$('#pops').append(ad);position(ad);animate(ad,'big');update();
}
// 下部バナー専用の横長画像(順番に重複なく出す)
const bannerBg={banner_headphone:'#e8eef3',banner_manga:'#8a0f12',banner_job:'#eef5fa',banner_video:'#1c1250'};
let bannerQueue=[];
function nextBanner(){
  if(!bannerQueue.length)bannerQueue=Object.keys(bannerBg).sort(()=>Math.random()-.5);
  return bannerQueue.pop();
}
function spawn(size,parent=layer){
  const key=size==='banner'?nextBanner():Math.random()<.65?nextPic():null,[t,s,art,sky,ground]=rand(texts),[bg,fg]=rand(colors),ad=document.createElement('div');
  let type=rand(['x','tiny','ghost','glass','glass','text','text','confirm','wait']);
  // 白っぽい広告では半透明の×を使わない
  if((['#fff','#eee','#e9edf2'].includes(bg)||key==='lotion'||key==='gacha')&&(type==='ghost'||type==='glass'))type='x';
  if(size==='banner'){
    ad.style.background=bannerBg[key];
    type=rand(key==='banner_video'?['x','tiny','wait','glass']:['x','tiny','wait']);
  }
  ad.className='ad '+size+(key?' pic':'');ad.style.setProperty('--a',bg);ad.style.setProperty('--f',fg);
  ad.innerHTML=`<small>広告</small><div class="body"><div class="art" style="--sky:${sky};--ground:${ground}" aria-hidden="true">${art}</div><b>${t}</b><span>${s}</span><button class="btn">詳しく見る</button></div><button class="x" aria-label="閉じる"></button>`;
  if(key)ad.querySelector('.body').innerHTML=img(key)+(size==='banner'?'':'<button class="btn">詳しく見る</button>');
  if(key==='gacha')ad.classList.add('cut');
  const x=ad.querySelector('.x'),body=ad.querySelector('.body'),btn=ad.querySelector('.btn');
  let real=x,ready=true;
  if(type==='tiny')x.classList.add('tiny');
  if(type==='ghost')x.classList.add('ghost');
  if(type==='glass')x.classList.add('glass');
  moveX(x);
  if(type==='text'){
    x.remove();real=document.createElement('button');real.className='sub';
    real.textContent=rand(['閉じる','広告を非表示','興味がありません']);body.append(real);
  }
  if(type==='confirm')btn.textContent='今すぐ受け取る';
  if(type==='wait'){
    ready=false;x.textContent='3';
    let n=3;const id=setInterval(()=>{x.textContent=--n||'';if(!n){ready=true;clearInterval(id);}},600);
  }
  ad.onclick=e=>{
    const el=e.target;
    if(ad.dataset.asked){
      if(el.dataset.yes){ad.remove();update();}else if(el.tagName==='BUTTON')miss(e);
      return;
    }
    if(el!==real){miss(e);return;}
    if(!ready)return;
    if(type==='confirm'){
      ad.dataset.asked=1;
      const yes='<button class="sub" data-yes="1">閉じる</button>',no='<button class="btn">閉じない</button>';
      body.innerHTML='<b>本当に閉じますか?</b>'+(Math.random()<.5?yes+no:no+yes);
      x.remove();return;
    }
    ad.remove();update();
  };
  (parent===layer&&(size==='pop'||size==='big')?$('#pops'):parent).append(ad);
  if(size==='pop'||size==='big')position(ad);
  if(parent===layer)animate(ad,size);
  update();
}
// スクロール量に応じて、決めた個数まで広告を出す
let due=0,timer=null,atGoal=false;
function feed(){
  if(!running)return;
  const rate=Math.min(1,scroll.scrollTop/Math.max(1,scroll.scrollHeight-scroll.clientHeight-60));
  due=atGoal?total:Math.ceil(total*(.15+.85*rate));
  if(!timer&&spawned<due)next();
}
// 1個ずつ、ばらばらの間隔で出す
function next(){
  timer=setTimeout(()=>{
    timer=null;
    if(!running||spawned>=due)return;
    spawned++;
    if(spawned%15===3)resort();
    else spawn(spawned%10===0?'full':spawned%5===0?'banner':spawned%4===0?'big':'pop');
    if(spawned<due)next();
  },performance.now()-start<2000||scroll.scrollTop>(scroll.scrollHeight-scroll.clientHeight)*.7?200+Math.random()*700:1000+Math.random()*1000);
}
scroll.onscroll=feed;
function build(){
  story=pick(total);
  page.innerHTML=`<h2>${story.title}</h2>`;
  for(let i=0;i<story.lines.length;i++){
    page.insertAdjacentHTML('beforeend',`<p>${story.lines[i]}</p>`);
    if(i%3===1)spawn('inline',page);
  }
  page.insertAdjacentHTML('beforeend','<button id="goal">おまけ雑学を読む</button>');
  $('#goal').onclick=e=>{
    atGoal=true;feed();
    const rest=left()+total-spawned;
    if(rest)e.target.textContent=`広告を全部閉じてください(あと${rest}個)`;
    else finish();
  };
  scroll.scrollTop=0;
}
function finish(){
  running=false;cancelAnimationFrame(raf);
  const t=now();$('#time').textContent=t.toFixed(2)+'秒';
  const key='adscroll'+total;
  read=[...new Set([...read,...story.ids])];
  try{localStorage.setItem('adtrivia',JSON.stringify(read));}catch(e){}
  renderLibrary();let best=null;
  try{best=+localStorage.getItem(key)||null;}catch(e){}
  const isNew=!best||t<best;
  if(isNew){best=t;try{localStorage.setItem(key,t);}catch(e){}}
  $('#result').innerHTML=`<b>【おまけ雑学】${story.end}</b><br><b>記録 ${t.toFixed(2)}秒</b>(ミス ${penalty}回)<br>${isNew?'自己ベスト更新!':'自己ベスト '+best.toFixed(2)+'秒'}`;
  // 最後のタップが誤ってボタンに当たらないように少し待つ
  setTimeout(()=>menu.style.display='flex',400);
}
const STORIES=[
 {
  "id": "animal",
  "title": "動物の雑学",
  "lines": [
   "タコには心臓が3つある。2つはえらに、残りの1つは全身に血を送っている。",
   "タコやイカの血は青っぽい。酸素を運ぶ成分に銅が含まれているからだ。",
   "ラッコは眠るとき、流されないように海藻を体に巻きつけることがある。",
   "あれほど首が長いキリンでも、首の骨の数は人間と同じ7個しかない。",
   "ホッキョクグマの毛は実は透明で、光の散乱で白く見える。地肌は黒い。",
   "フラミンゴのピンク色は生まれつきではなく、食べ物の色素で染まったもの。",
   "カタツムリには、舌のような器官に何千本もの小さな歯が並んでいる。",
   "ウォンバットのフンは、サイコロのような四角い形をしている。",
   "ペンギンの脚は短く見えるが、体の中で膝を曲げているので意外と長い。",
   "コアラの指紋は人間のものとよく似ていて、見分けるのが難しいほどだ。",
   "ハチドリは、空中で後ろ向きに飛ぶことができる珍しい鳥だ。",
   "クジラの祖先は、4本の脚で陸を歩く哺乳類だった。"
  ],
  "end": "シロナガスクジラの舌は、ゾウ1頭ほどの重さになることがある。"
 },
 {
  "id": "food",
  "title": "食べ物の雑学",
  "lines": [
   "植物学上、バナナはベリーの仲間。ところがイチゴはベリーに入らない。",
   "イチゴの表面のつぶつぶ一つひとつが、実は本当の果実だ。",
   "落花生は木の実ではなく豆の仲間で、土の中で実をつける。",
   "はちみつは水分が少なく酸性なので、とても腐りにくい食べ物だ。",
   "わさびの辛味は、すりおろして細胞が壊れることで初めて生まれる。",
   "パイナップルは、たくさんの花の実が1つに集まってできている。",
   "りんごが水に浮くのは、体積の4分の1ほどが空気だからだ。",
   "昔のにんじんはオレンジ色ではなく、紫や黄色が主流だった。",
   "果物のキウイの名前は、ニュージーランドの鳥キウイにちなんでいる。",
   "唐辛子の辛さは味覚ではなく、痛みや熱さとして感じ取っている。",
   "鳥は唐辛子の辛さをほとんど感じないので、平気で実を食べる。",
   "チョコレートの原料カカオの実は、木の幹から直接ぶら下がる。"
  ],
  "end": "アーモンドは、桃や梅と同じバラ科の仲間。"
 },
 {
  "id": "space",
  "title": "宇宙の雑学",
  "lines": [
   "金星は自転がとても遅く、1回の自転が1年(公転)よりも長い。",
   "太陽の光が地球に届くまでは約8分20秒。今見ている太陽は少し過去の姿だ。",
   "月は1年に約3.8cmずつ、地球から遠ざかっている。",
   "土星の平均密度は水より小さい。理屈の上では水に浮くことになる。",
   "宇宙に長くいると背骨が伸びて、身長が数cm高くなることがある。",
   "地球の夕焼けは赤いが、火星の夕焼けは青っぽく見える。",
   "太陽系でいちばん高い山は火星のオリンポス山で、高さは約22km。",
   "巨大な木星は自転が速く、1日は約10時間しかない。",
   "空気のない宇宙空間では、音は伝わらない。",
   "中性子星は、角砂糖1個分の大きさで数億トンにもなる。",
   "天王星は、ほぼ横倒しの状態で太陽の周りを回っている。",
   "月は自転と公転の周期が同じなので、地球にはいつも同じ面を向けている。"
  ],
  "end": "太陽にいちばん近いのは水星だが、いちばん暑い惑星は金星。"
 },
 {
  "id": "world",
  "title": "世の中の雑学",
  "lines": [
   "大人の骨は約206個だが、生まれたての赤ちゃんには約300個ある。",
   "鉄でできたエッフェル塔は熱でふくらみ、夏は十数cm高くなる。",
   "オーストラリアの東西の幅は約4000kmで、月の直径より長い。",
   "日本の島の数は、2023年の数え直しで14,125と発表された。",
   "世界一短い定期航空便はスコットランドの島どうしを結び、約2分で着く。",
   "クレオパトラが生きた時代は、大ピラミッド建設より月面着陸に近い。",
   "イギリスのオックスフォード大学は、アステカの都より歴史が古い。",
   "胃の内側の表面の細胞は、数日ごとに新しく入れ替わっている。",
   "自分をくすぐってもくすぐったくないのは、脳が感触を先に予測するから。",
   "富士山の8合目より上の大部分は、神社の境内地とされている。",
   "日本の信号の青は、最初は法令で「緑色信号」と呼ばれていた。",
   "電子レンジは、レーダー研究中にお菓子が溶けたことから生まれた。"
  ],
  "end": "任天堂は1889年に花札の会社として始まった。"
 }
];
let story,read=[];
try{read=JSON.parse(localStorage.getItem('adtrivia'))||[];}catch(e){}
// 10個ごとに1テーマ。未読のテーマを優先する
function pick(n){
  const mix=[...STORIES].sort(()=>Math.random()-.5).sort((a,b)=>read.includes(a.id)-read.includes(b.id)).slice(0,n/10);
  return {ids:mix.map(v=>v.id),title:mix.map(v=>v.title).join('・'),lines:mix.flatMap(v=>v.lines),end:rand(mix).end};
}
function renderLibrary(){
  $('#library').innerHTML=`<b>読んだ雑学 ${read.length}/${STORIES.length}</b>`+STORIES.map(v=>read.includes(v.id)?`<button data-read="${v.id}">${v.title}</button>`:`<span>???(クリアで解放)</span>`).join('');
}
function openStory(id){
  const v=STORIES.find(a=>a.id===id);
  $('#reader').innerHTML=`<article><h2>${v.title}</h2>${v.lines.map(t=>`<p>${t}</p>`).join('')}<p><b>【おまけ】${v.end}</b></p><button data-back>タイトルに戻る</button></article>`;
  $('#reader').hidden=false;$('#reader').scrollTop=0;
}
$('#reader').onclick=e=>{if('back' in e.target.dataset)$('#reader').hidden=true;};
renderLibrary();
menu.onclick=e=>{
  if(e.target.dataset.read)return openStory(e.target.dataset.read);
  const n=+e.target.dataset.n;if(!n)return;
  menu.style.display='none';
  layer.innerHTML='<div id="pops"></div>';total=n;penalty=0;spawned=0;
  clearTimeout(timer);timer=null;atGoal=false;
  build();running=true;
  start=performance.now();cancelAnimationFrame(raf);tick();feed();
};
