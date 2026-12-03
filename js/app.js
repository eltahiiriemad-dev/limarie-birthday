(function(){
var C=CONFIG,R=Math.random,$=function(i){return document.getElementById(i)};
/* photo loader: tries the name from config.js, then .jpg .jpeg .png .webp (so any file type works) */
function loadPhoto(u,ok,fail){var m=u.match(/^(.*)\.(\w+)$/),stem=m?m[1]:u,list=[u];
 ['jpg','jpeg','png','webp','JPG','JPEG','PNG'].forEach(function(e){if(stem+'.'+e!==u)list.push(stem+'.'+e)});
 (function n(i){if(i>=list.length){if(fail)fail();return}var im=new Image();im.onload=function(){ok(list[i])};im.onerror=function(){n(i+1)};im.src=list[i]})(0)}
function sleep(ms){return new Promise(function(r){setTimeout(r,ms)})}

/* ---------- shared bits ---------- */
var uid=0;
function heart(){uid++;return '<svg viewBox="0 0 100 90"><defs><linearGradient id="hg'+uid+'" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ee3b62"/><stop offset="1" stop-color="#c41d44"/></linearGradient></defs><path d="M50 86C10 58 2 36 12 20 22 6 42 8 50 26 58 8 78 6 88 20 98 36 90 58 50 86Z" fill="url(#hg'+uid+')"/><path d="M22 24c4-6 12-8 18-3" stroke="#fff" stroke-opacity=".4" stroke-width="3" fill="none" stroke-linecap="round"/></svg>'}
function seal(l){uid++;return '<svg viewBox="0 0 100 100"><defs><radialGradient id="sg'+uid+'" cx="35%" cy="30%" r="80%"><stop offset="0" stop-color="#e8445f"/><stop offset=".55" stop-color="#b81f43"/><stop offset="1" stop-color="#7d1230"/></radialGradient></defs><path d="M50 92C18 68 5 48 6 31 7 16 19 7 32 8c9 1 15 6 18 12 3-6 9-11 18-12 13-1 25 8 26 23 1 17-12 37-44 61z" fill="url(#sg'+uid+')"/><path d="M50 80C27 62 18 47 19 34c1-9 8-14 16-14 7 0 12 4 15 10 3-6 8-10 15-10 8 0 15 5 16 14 1 13-8 28-31 46z" fill="none" stroke="#ffffff33" stroke-width="2"/><ellipse cx="33" cy="26" rx="9" ry="5" fill="#fff" opacity=".3" transform="rotate(-30 33 26)"/><text x="50" y="58" text-anchor="middle" font-family="Cormorant Garamond,serif" font-style="italic" font-size="32" fill="#fff" opacity=".85">'+l+'</text></svg>'}
document.querySelectorAll('[data-heart]').forEach(function(e){e.innerHTML=heart()});
document.querySelectorAll('[data-seal]').forEach(function(e){e.innerHTML=seal(C.name[0])});
function petals(n){var c=['#c8264b','#e88aa5','#f3d3d8','#fff'];for(var i=0;i<n;i++){var p=document.createElement('div');p.className='pt';
 p.style.cssText='left:'+R()*100+'%;background:'+c[i%4]+';--t:'+(3+R()*3)+'s;--x:'+(R()-.5)*160+'px;animation-delay:'+R()*.8+'s;box-shadow:0 0 0 1px #c8264b22';document.body.appendChild(p);(function(x){setTimeout(function(){x.remove()},7000)})(p)}}

/* ---------- scenes ---------- */
var cur='',hooks={};
function show(n){var o=document.querySelector('.scene.on');if(o)o.classList.remove('on');cur=n;
 setTimeout(function(){$('s-'+n).classList.add('on');if(hooks[n])hooks[n]()},o?(n==='cake'?120:500):50)}

/* ---------- 1. PIN ---------- */
var age=String(C.age),v='',busy=false,au=$('au'),mute=$('mute');
$('pin-t').textContent=C.pin.text;
var dots=age.split('').map(function(){var d=document.createElement('i');$('slots').appendChild(d);return d});
function draw(){dots.forEach(function(d,i){d.classList.toggle('on',i<v.length)})}
function startMusic(){if(C.music&&au.getAttribute('src')!==C.music)au.src=C.music;au.loop=true;au.volume=1;
 try{au.currentTime=0}catch(e){}
 mute.classList.add('show');
 var p=au.play();
 if(p&&p.then)p.then(function(){mute.classList.remove('off')}).catch(function(){mute.classList.add('off')});
 else mute.classList.remove('off')}
mute.onclick=function(){if(au.paused){var q=au.play();if(q&&q.catch)q.catch(function(){});mute.classList.remove('off')}else{au.pause();mute.classList.add('off')}};
function check(){busy=true;
 if(v===age){startMusic();$('heart').classList.add('love');setTimeout(function(){show('love')},900)}
 else{$('slots').classList.add('shake');
  setTimeout(function(){$('slots').classList.remove('shake');v='';draw();busy=false},600)}}
['1','2','3','4','5','6','7','8','9','C','0','⌫'].forEach(function(k){
 var b=document.createElement('button');b.type='button';b.textContent=k;b.className='key'+(/\d/.test(k)?'':' pk');
 b.addEventListener('click',function(){if(busy)return;
  if(k==='C')v='';else if(k==='⌫')v=v.slice(0,-1);else if(v.length<age.length)v+=k;
  draw()});
 $('pad').appendChild(b)});

document.addEventListener('keydown',function(e){if(cur!=='pin'||busy)return;
 if(/^\d$/.test(e.key)&&v.length<age.length){v+=e.key;draw()}
 else if(e.key==='Backspace'){v=v.slice(0,-1);draw()}
 else if(e.key==='Enter'){$('enter').click()}});
$('enter').textContent=C.pin.button;
$('enter').addEventListener('click',function(){if(busy)return;   /* song starts inside this tap (iPhone rule) */
 if(v.length<age.length){$('slots').classList.add('shake');setTimeout(function(){$('slots').classList.remove('shake')},500);return}
 check()});

/* ---------- 2a. Love page: title + paragraph, slides up to page 2 ---------- */
var LV=C.love,lvTok=0,lvUp=false;
$('lv-t').textContent=LV.title;$('lv-p').textContent=LV.text;$('lv-go').textContent=LV.button;
LV.lines.forEach(function(t){var p=document.createElement('p');p.textContent=t;$('lv-l').appendChild(p)});
$('lv-go').onclick=function(){show('memories')};
async function lvSlide(my){if(lvUp||my!==lvTok||cur!=='love')return;lvUp=true;$('s-love').classList.add('up');
 await sleep(1500);var ps=$('lv-l').children;
 for(var i=0;i<ps.length;i++){if(my!==lvTok||cur!=='love')return;ps[i].classList.add('in');await sleep(2600)}
 $('lv-go').classList.add('show')}
hooks.love=function(){var my=++lvTok;lvUp=false;$('s-love').classList.remove('up');$('lv-go').classList.remove('show');
 [].forEach.call($('lv-l').children,function(p){p.classList.remove('in')});
 setTimeout(function(){lvSlide(my)},LV.readTime)};
var ty=null;$('lv-1').addEventListener('click',function(){lvSlide(lvTok)});
$('lv-1').addEventListener('touchstart',function(e){ty=e.touches[0].clientY},{passive:true});
$('lv-1').addEventListener('touchend',function(e){if(ty!==null&&ty-e.changedTouches[0].clientY>40)lvSlide(lvTok);ty=null});

/* ---------- 2. Cinematic gallery (scroll reveal) ---------- */
var MM=C.memories,gal=$('gal'),mems=[],gTilt=[-9,7,-6,10,-8,6],gShift=[-7,6,-5,7,-6,5];
function buildGallery(){var h='<section class="gs gintro"><div class="gi">'+MM.intro.map(function(t,i){return '<p style="--i:'+i+'">'+t+'</p>'}).join('')+'</div><span class="scrollhint">&#8964;</span></section>';
 MM.items.forEach(function(it,i){h+='<section class="gs gm"><span class="bignum">'+it.n+'</span><figure class="pl" style="--r:'+gTilt[i%gTilt.length]+'deg;--x:'+gShift[i%gShift.length]+'vw"><div class="pph" data-src="'+(it.photo||'')+'"><svg viewBox="0 0 100 90"><path d="M50 82C12 56 4 36 14 22 23 9 42 11 50 28 58 11 77 9 86 22 96 36 88 56 50 82Z"/></svg></div><figcaption>'+it.label+'</figcaption></figure></section>'});
 h+='<section class="gs gend"><p class="serif">'+MM.last+'</p><p class="ftitle">'+C.ask.title+'</p><div class="yn"><button class="btn" id="yes">'+C.ask.yes+'</button><button class="btn nope" id="no">'+C.ask.no+'</button></div></section>';
 gal.innerHTML=h;gal.scrollTop=0;
 mems=[].slice.call(gal.querySelectorAll('.gm'));
 [].forEach.call(gal.querySelectorAll('.pph'),function(ph){var u=ph.getAttribute('data-src');if(!u)return;loadPhoto(u,function(f){ph.style.backgroundImage='url("'+f+'")';ph.classList.add('has')})});
 $('yes').onclick=function(){dropNo();petals(30);show('yes1')};setupNo()}
/* the "no" button: dodges every touch / hover / focus and can never be clicked */
var noEl=null;
function setupNo(){var n=$('no');noEl=n;
 function dodge(e){if(e){e.preventDefault&&e.preventDefault();e.stopPropagation&&e.stopPropagation()}
  var W=innerWidth,H=innerHeight,r=n.getBoundingClientRect(),y=$('yes').getBoundingClientRect(),w=r.width,h=r.height,x=0,t=0,ok=false;
  if(n.parentNode!==document.body){n.style.cssText='left:'+r.left+'px;top:'+r.top+'px;width:'+w+'px;height:'+h+'px';n.classList.add('flee');document.body.appendChild(n);void n.offsetWidth}
  for(var i=0;i<40&&!ok;i++){x=14+R()*(W-w-28);t=60+R()*(H-h-100);
   var far=Math.hypot(x-r.left,t-r.top)>Math.min(W,H)*.35,clear=x>y.right+14||x+w<y.left-14||t>y.bottom+14||t+h<y.top-14;ok=far&&clear}
  n.style.left=x+'px';n.style.top=t+'px';n.style.transform='rotate('+((R()-.5)*24)+'deg)'}
 ['pointerenter','pointerdown','touchstart','mousedown','mouseover','focus','click'].forEach(function(ev){n.addEventListener(ev,dodge,{passive:false})})}
function dropNo(){if(noEl&&noEl.parentNode===document.body)noEl.remove();noEl=null}
/* auto-scroll: glide to each frame, hold, glide on. Any touch/wheel/key hands control to her. */
var autoTok=0;
function ease(t){return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2}
function stopAuto(){autoTok++;gal.style.scrollSnapType=''}
['touchstart','wheel','mousedown','keydown'].forEach(function(ev){gal.addEventListener(ev,function(){autoTok++;gal.style.scrollSnapType=''},{passive:true})});
async function autoScroll(){var my=++autoTok;gal.style.scrollSnapType='none';await sleep(5200);
 var secs=[].slice.call(gal.querySelectorAll('.gs')).slice(1);
 for(var i=0;i<secs.length;i++){if(my!==autoTok||cur!=='memories')return;
  var sec=secs[i],tgt=Math.min(sec.offsetTop+(sec.offsetHeight-gal.clientHeight)/2,gal.scrollHeight-gal.clientHeight),from=gal.scrollTop,t0=performance.now(),dur=MM.moveMs;
  await new Promise(function(res){(function f(now){if(my!==autoTok||cur!=='memories')return res();var k=Math.min(1,(now-t0)/dur);gal.scrollTop=from+(tgt-from)*ease(k);k<1?requestAnimationFrame(f):res()})(t0)});
  if(my!==autoTok)return;if(i<secs.length-1)await sleep(MM.holdMs)}
 if(my===autoTok)gal.style.scrollSnapType=''}
var gTick=false;
function gUpdate(){gTick=false;var vh=gal.clientHeight,top=gal.getBoundingClientRect().top;
 mems.forEach(function(sec){var r=sec.getBoundingClientRect(),d=((r.top-top)+r.height/2-vh/2)/(vh*.62),t=Math.min(Math.abs(d),1.3),e=t*t,sg=d<0?-1:1,
  pl=sec.querySelector('.pl'),bn=sec.querySelector('.bignum'),x=parseFloat(pl.style.getPropertyValue('--x')),rot=parseFloat(pl.style.getPropertyValue('--r'));
  pl.style.opacity=Math.max(0,1-e*1.05);
  pl.style.transform='translate3d('+(x+sg*e*9)+'vw,'+(d*80)+'px,0) rotate('+(rot+sg*e*16)+'deg) scale('+(1-e*.3)+')';
  pl.style.filter='blur('+(e*7)+'px)';
  bn.style.transform='translate3d(0,'+(-d*170)+'px,0)';bn.style.opacity=Math.max(0,.9-t);
  sec.classList.toggle('lit',t<.45)});
 var m=gal.scrollHeight-vh;$('gbar').style.transform='scaleY('+(m>0?gal.scrollTop/m:0)+')'}
gal.addEventListener('scroll',function(){if(!gTick){gTick=true;requestAnimationFrame(gUpdate)}},{passive:true});
addEventListener('resize',function(){if(cur==='memories')gUpdate()});
hooks.memories=function(){buildGallery();gUpdate();if(MM.autoScroll)autoScroll();
 var ps=gal.querySelectorAll('.gintro p');[].forEach.call(ps,function(p,i){setTimeout(function(){p.classList.add('in')},700+i*1500)})};

/* ---------- 2b. After "yes": two text pages ---------- */
function textScene(id,lines,nextName,label){var sec=document.createElement('section');sec.className='scene';sec.id='s-'+id;
 sec.innerHTML='<span class="heart small" data-heart></span><div class="lines"></div>';
 $('app').appendChild(sec);sec.querySelector('[data-heart]').innerHTML=heart();
 var box=sec.querySelector('.lines');
 lines.forEach(function(t){var p=document.createElement('p');p.textContent=t;box.appendChild(p)});
 hooks[id]=async function(){var ps=box.children;[].forEach.call(ps,function(p){p.classList.remove('in')});
  await sleep(C.yes.startMs);for(var i=0;i<ps.length;i++){if(cur!==id)return;ps[i].classList.add('in');await sleep(C.yes.lineMs)}await sleep(C.yes.endMs);if(cur===id)show(nextName)}}
textScene('yes1',C.yes.page1,'yes2',C.yes.button);
textScene('yes2',C.yes.page2,'booth',C.yes.button);

/* ---------- 2c. PHOTOBOOTH: camera -> 4 shots with countdown -> strip -> Formspree ---------- */
var B=C.booth,bTok=0,bStream=null,bVid=$('bvid'),bBlobs=[],bStrip=null,bLive=-1,bFail=false,bSending=false,BW=760,BH=475;
var bSlots=[],bDash=[],HP='M50 82C12 56 4 36 14 22 23 9 42 11 50 28 58 11 77 9 86 22 96 36 88 56 50 82Z';
(function(){var rows=$('rows');
 for(var i=0;i<4;i++){var s=document.createElement('div');s.className='slot';
  s.innerHTML='<canvas width="'+BW+'" height="'+BH+'"></canvas><span class="idx">'+(i+1)+'/4</span><svg class="hh" viewBox="0 0 100 90"><path d="'+HP+'"/></svg><b class="num"></b><i class="flash"></i>';
  rows.appendChild(s);bSlots.push(s);var d=document.createElement('i');$('dash').appendChild(d);bDash.push(d)}
 $('b-k').textContent=B.kicker;$('b-t').innerHTML=B.title.map(function(t){return '<span>'+t+'</span>'}).join('');
 $('b-save').textContent=B.save;$('b-go').textContent=B.button;$('b-cam').textContent=B.camBtn;$('b-start').textContent=B.start;
 var dt=new Date();$('sfoot').innerHTML='<b>'+C.name.toLowerCase()+'</b><span>'+dt.getDate()+' . '+(dt.getMonth()+1)+' . '+dt.getFullYear()+'</span>'})();
function bCtx(i){return bSlots[i].querySelector('canvas').getContext('2d')}
function bFrame(ctx){var vw=bVid.videoWidth,vh=bVid.videoHeight;if(!vw)return;var tr=BW/BH,sr=vw/vh,sx=0,sy=0,sw=vw,sh=vh;
 if(sr>tr){sw=vh*tr;sx=(vw-sw)/2}else{sh=vw/tr;sy=(vh-sh)/2}
 ctx.save();ctx.translate(BW,0);ctx.scale(-1,1);ctx.drawImage(bVid,sx,sy,sw,sh,0,0,BW,BH);ctx.restore()}
function bDevelop(ctx){var d=ctx.getImageData(0,0,BW,BH),p=d.data;
 for(var i=0;i<p.length;i+=4){var g=.299*p[i]+.587*p[i+1]+.114*p[i+2];g=(g-128)*1.18+134+(R()-.5)*16;g=g<0?0:g>255?255:g;p[i]=p[i+1]=p[i+2]=g}
 ctx.putImageData(d,0,0);var gr=ctx.createRadialGradient(BW/2,BH/2,BH*.35,BW/2,BH/2,BW*.62);gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(1,'rgba(0,0,0,.38)');ctx.fillStyle=gr;ctx.fillRect(0,0,BW,BH)}
function bStop(){if(bStream){bStream.getTracks().forEach(function(t){t.stop()});bStream=null}bLive=-1}
async function bCam(){if(!(navigator.mediaDevices&&navigator.mediaDevices.getUserMedia))throw{nocam:1};
 bStream=await navigator.mediaDevices.getUserMedia({video:{facingMode:'user',width:{ideal:1280},height:{ideal:960}},audio:false});
 bVid.srcObject=bStream;try{await bVid.play()}catch(e){}
 for(var i=0;i<60&&!bVid.videoWidth;i++)await sleep(100)}
function bBlob(c,q){return new Promise(function(r){c.toBlob(r,'image/jpeg',q)})}
function bPose(t){var p=$('pose');p.classList.remove('in');setTimeout(function(){p.textContent=t;p.classList.add('in')},260)}
function bReset(){bStop();bBlobs=[];bStrip=null;bFail=false;$('strip').classList.remove('done');
 bSlots.forEach(function(s){s.className='slot';s.querySelector('canvas').getContext('2d').clearRect(0,0,BW,BH);s.querySelector('.num').textContent=''});
 bDash.forEach(function(d){d.className=''});$('pose').classList.remove('in');$('pose').textContent='';$('bst').textContent='';$('bst').className='';
 ['b-save','b-go','b-cam','b-start'].forEach(function(i){$(i).classList.remove('show')})}
(function liveLoop(){if(bLive>=0&&cur==='booth')bFrame(bCtx(bLive));requestAnimationFrame(liveLoop)})();
async function bRun(my){var ok=function(){return my===bTok&&cur==='booth'};
 $('bst').textContent=B.allow;
 try{await bCam()}catch(e){bStop();if(!ok())return;
  $('bst').textContent=e&&e.nocam?B.noCam:(e&&(e.name==='NotAllowedError'||e.name==='SecurityError')?B.denied:B.camError);$('bst').className='err';$('b-cam').classList.add('show');return}
 if(!ok()){bStop();return}
 $('bst').textContent='';bSlots[0].classList.add('act','live');bLive=0;bPose(B.ready);await sleep(2600);
 for(var i=0;i<4;i++){if(!ok()){bStop();return}
  var s=bSlots[i],num=s.querySelector('.num');
  if(i>0){bSlots[i-1].classList.remove('act');s.classList.add('act','live');bLive=i}
  bDash.forEach(function(d,k){d.className=k<i?'on':k===i?'cur':''});
  s.classList.toggle('hint',!!B.poses[i].heart);bPose(B.poses[i].t);await sleep(1500);
  for(var n=B.count;n>0;n--){if(!ok()){bStop();return}num.textContent=n;num.classList.remove('pop');void num.offsetWidth;num.classList.add('pop');await sleep(1000)}
  num.textContent='';var ctx=bCtx(i);bFrame(ctx);bLive=-1;bDevelop(ctx);
  s.classList.remove('live','hint','act');s.classList.add('shot');s.querySelector('.flash').classList.remove('go');void s.offsetWidth;s.querySelector('.flash').classList.add('go');
  bDash[i].className='on';await sleep(1500)}
 bStop();if(!ok())return;
 $('strip').classList.add('done');bPose(B.done);petals(30);
 await bCompose();$('b-go').classList.add('show');$('b-save').classList.add('show');await bSend()}
async function bCompose(){try{await document.fonts.load('italic 500 54px "Cormorant Garamond"');await document.fonts.load('300 22px Jost')}catch(e){}
 var P=44,G=20,FT=150,W=BW+P*2,H=P+4*BH+3*G+FT,c=document.createElement('canvas');c.width=W;c.height=H;var x=c.getContext('2d');
 x.fillStyle='#f6f0e8';x.fillRect(0,0,W,H);
 for(var i=0;i<4;i++){x.drawImage(bSlots[i].querySelector('canvas'),P,P+i*(BH+G))}
 x.textAlign='center';x.fillStyle='#3b2f31';x.font='italic 500 58px "Cormorant Garamond",Georgia,serif';x.fillText(C.name.toLowerCase(),W/2,H-70);
 var dt=new Date();x.fillStyle='#a08a8e';x.font='300 22px Jost,sans-serif';x.fillText(dt.getDate()+' . '+(dt.getMonth()+1)+' . '+dt.getFullYear(),W/2,H-30);
 bStrip=await bBlob(c,.82);bBlobs=[];for(var k=0;k<4;k++)bBlobs.push(await bBlob(bSlots[k].querySelector('canvas'),.8));
 bStrip.url=c.toDataURL('image/jpeg',.7)}
function bDataUrl(){return bStrip&&bStrip.url}
async function bSend(){if(bSending||!bStrip)return;bSending=true;bFail=false;var st=$('bst');st.className='';st.textContent=B.sending;
 var ep=B.endpoint||C.cake.endpoint,done=false;
 try{if(/YOUR_FORM_ID/.test(ep)){console.warn('Formspree endpoint not set in js/config.js - photos were NOT sent');done=true}
  else{try{var fd=new FormData();fd.append('_subject',B.subject);fd.append('from',C.name);fd.append('message','photobooth strip from '+C.name);
    fd.append('strip',bStrip,'photobooth-strip.jpg');bBlobs.forEach(function(b,i){fd.append('photo'+(i+1),b,'photo'+(i+1)+'.jpg')});
    var r=await fetch(ep,{method:'POST',body:fd,headers:{'Accept':'application/json'}});done=r.ok}catch(e){done=false}
   if(!done){var r2=await fetch(ep,{method:'POST',headers:{'Accept':'application/json','Content-Type':'application/json'},body:JSON.stringify({_subject:B.subject,from:C.name,message:'photobooth strip (open the "strip_image" link text in a new browser tab to see it)',strip_image:bDataUrl()})});done=r2.ok}}}
 catch(e){done=false}
 bSending=false;if(done){st.textContent=B.sent}else{bFail=true;st.textContent=B.fail;st.className='err'}}
$('bst').addEventListener('click',function(){if(bFail)bSend()});
$('b-save').onclick=function(){if(!bStrip)return;var a=document.createElement('a');a.href=URL.createObjectURL(bStrip);a.download='limarie-photobooth.jpg';document.body.appendChild(a);a.click();a.remove()};
function bStart(){var my=++bTok;bReset();bRun(my)}
$('b-cam').onclick=bStart;$('b-start').onclick=bStart;
$('b-go').onclick=function(){bStop();show('cake')};
hooks.booth=function(){++bTok;bReset();$('bst').textContent=B.startHint;$('b-start').classList.add('show')};

/* ---------- 4. Letter (one page at a time) ---------- */
var L=C.letter,pages=L.items.concat([{sign:true}]),idx=0,tok=0,skipT=false,typing=false;
$('l-g').textContent=L.greeting;
$('l-d').innerHTML=pages.map(function(){return '<i></i>'}).join('');
function nbtn(on){$('l-n').classList.toggle('late',!on);$('l-n').classList.toggle('show',on);$('l-n').textContent=idx===pages.length-1?L.last:L.next}
function polaroid(it,i){var f=document.createElement('div'),body=$('l-b');f.className='pol';f.style.setProperty('--r',(i%2?1.8:-1.8)+'deg');
 var w=Math.min(body.clientWidth*.82,(body.clientHeight-44)*.8);f.style.width=w+'px';
 var ph=document.createElement('div');ph.className='ph';
 loadPhoto(it.photo,function(x){ph.style.backgroundImage='url("'+x+'")';ph.textContent=''},function(){ph.textContent='add '+it.photo});f.appendChild(ph);
 if(it.caption){var b=document.createElement('b');b.textContent=it.caption;f.appendChild(b)}return f}
async function page(i){var my=++tok,b=$('l-b');skipT=false;idx=i;nbtn(false);
 [].forEach.call($('l-d').children,function(d,k){d.classList.toggle('on',k===i)});
 b.style.opacity=0;await sleep(350);if(my!==tok)return;b.innerHTML='';b.style.opacity=1;var it=pages[i];
 if(it.photo){b.appendChild(polaroid(it,i));await sleep(1100)}
 else if(it.sign){b.innerHTML='<div class="signb"><div class="a">'+L.sign+'</div><div class="b">'+L.signName+'</div></div>';await sleep(1200)}
 else{var p=document.createElement('p');b.appendChild(p);p.textContent=it.text;
  for(var s=28;s>=15;s--){p.style.fontSize=s+'px';if(p.offsetHeight<=b.clientHeight)break}
  p.textContent='';p.classList.add('t');typing=true;
  for(var k=0;k<it.text.length;k++){if(my!==tok)return;if(skipT){p.textContent=it.text;break}
   var ch=it.text[k];p.textContent+=ch;await sleep(L.typingSpeed+(/[.,!?]/.test(ch)?200:0))}
  p.classList.remove('t');typing=false;await sleep(250)}
 if(my===tok)nbtn(true)}
$('paper').addEventListener('click',function(){if(typing)skipT=true});
$('l-n').onclick=function(){if(idx<pages.length-1)page(idx+1);else show('msg')};
hooks.letter=function(){page(0)};

/* ---------- 5. Final message ---------- */
$('g-go').textContent=C.message.button;$('g-go').onclick=function(){show('final')};
hooks.msg=async function(){var box=$('g-l');box.innerHTML='';$('g-go').classList.remove('show');
 C.message.lines.forEach(function(t){var p=document.createElement('p');p.textContent=t;box.appendChild(p)});
 var ps=box.children;await sleep(700);
 for(var i=0;i<ps.length;i++){if(cur!=='msg')return;ps[i].classList.add('in');await sleep(2800)}
 $('g-go').classList.add('show')};

/* ---------- 6. Final page ---------- */
var F=C.final,wished=false;
$('f-t').textContent=F.title;$('f-s').textContent=F.subtitle;$('f-sg').textContent=F.signature;$('f-r').textContent=F.replay;
F.photos.forEach(function(u,i){var f=document.createElement('div');f.className='pol';f.style.setProperty('--r',(i%2?2.5:-2.5)+'deg');
 var ph=document.createElement('div');ph.className='ph';
 loadPhoto(u,function(x){ph.style.backgroundImage='url("'+x+'")';ph.textContent=''},function(){ph.textContent='+'});f.appendChild(ph);$('fan').appendChild(f)});
if(!F.photos.length)$('fan').style.display='none';
$('wishbtn').onclick=function(){if(wished)return;wished=true;$('f-m').textContent=F.wished;$('f-h').textContent='';petals(46);};
function replay(){au.pause();mute.classList.remove('show');v='';busy=false;draw();$('heart').classList.remove('love');show('pin')}
$('f-r').onclick=replay;var finTok=0;
hooks.final=function(){wished=false;$('f-m').textContent=F.wish;$('f-h').textContent=F.heartHint;setTimeout(function(){petals(26)},500)};

/* ---------- 7. Cake page (LAST): wish -> Formspree -> "i want to love you" -> back to PIN ---------- */
var K=C.cake;
(function(){var h='<svg viewBox="0 0 300 290"><defs><radialGradient id="kg" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#ffd79a" stop-opacity=".9"/><stop offset="1" stop-color="#ffd79a" stop-opacity="0"/></radialGradient>'+
 '<linearGradient id="kf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff3b0"/><stop offset=".55" stop-color="#ffb347"/><stop offset="1" stop-color="#ff6a3d"/></linearGradient></defs>'+
 '<ellipse cx="150" cy="262" rx="140" ry="16" fill="#e9dfda"/><ellipse cx="150" cy="258" rx="126" ry="11" fill="#fff8f4"/>';
 [[30,176,240,80,'#f1a9b8'],[56,122,188,58,'#f7c6d0'],[82,76,136,50,'#fbdde3']].forEach(function(t,k){var x=t[0],y=t[1],w=t[2],ht=t[3];
  h+='<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+ht+'" rx="10" fill="'+t[4]+'"/>';
  var n=Math.round(w/22),r=w/n/2,d='M'+x+' '+y+' H'+(x+w)+' V'+(y+14);for(var i=0;i<n;i++)d+=' a'+r+' '+r+' 0 0 1 '+(-2*r)+' 0';
  h+='<path d="'+d+' Z" fill="#fffaf6"/>';
  for(var j=0;j<n+1;j++){h+='<circle cx="'+(x+8+j*(w-16)/n)+'" cy="'+(y+ht-12)+'" r="3.2" fill="'+(j%2?'#fff':'#e8445f')+'" opacity=".85"/>'}});
 h+='<path d="M150 110c-14-9-20-18-15-26 4-6 12-5 15 2 3-7 11-8 15-2 5 8-1 17-15 26z" fill="#e8445f"/>';
 [114,150,186].forEach(function(x,i){h+='<rect x="'+(x-4)+'" y="40" width="8" height="38" rx="2" fill="#fff"/><rect x="'+(x-4)+'" y="48" width="8" height="5" fill="#e8445f"/><rect x="'+(x-4)+'" y="60" width="8" height="5" fill="#e8445f"/>'+
  '<circle class="glow" cx="'+x+'" cy="26" r="26" fill="url(#kg)"/>'+
  '<path class="flame" d="M'+x+' 8C'+(x+8)+' 19 '+(x+6)+' 36 '+x+' 36C'+(x-6)+' 36 '+(x-8)+' 19 '+x+' 8Z" fill="url(#kf)"/>'+
  '<path class="smoke" d="M'+x+' 34c-6-8 6-12 0-22" stroke="#ffffff99" stroke-width="2" fill="none"/>'});
 $('cake').innerHTML=h+'</svg>'})();
$('c-t').textContent=K.title;$('c-s').textContent=K.sub;$('c-w').placeholder=K.placeholder;$('c-b').textContent=K.button;$('c-r').textContent=K.reply;
$('c-w').addEventListener('keydown',function(e){if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();$('c-f').requestSubmit?$('c-f').requestSubmit():$('c-b').click()}});
var cakeBusy=false,cakeTok=0;
$('c-f').addEventListener('submit',async function(e){e.preventDefault();if(cakeBusy)return;var w=$('c-w'),txt=w.value.trim();
 if(!txt){w.classList.add('shake');setTimeout(function(){w.classList.remove('shake')},500);w.focus();return}
 cakeBusy=true;$('c-b').disabled=true;$('c-b').textContent=K.sending;$('c-e').textContent='';
 try{if(/YOUR_FORM_ID/.test(K.endpoint)){console.warn('Formspree endpoint not set in js/config.js - wish was NOT sent')}
  else{var r=await fetch(K.endpoint,{method:'POST',headers:{'Accept':'application/json','Content-Type':'application/json'},body:JSON.stringify({wish:txt,message:txt,_subject:K.subject,from:C.name})});if(!r.ok)throw 0}}
 catch(err){cakeBusy=false;$('c-b').disabled=false;$('c-b').textContent=K.button;$('c-e').textContent=K.error;return}
 w.blur();var my=++cakeTok;$('cake').classList.add('out');$('s-cake').classList.add('done');petals(24);
 await sleep(K.backMs);if(my===cakeTok&&cur==='cake')show('meet')});
hooks.cake=function(){cakeBusy=false;cakeTok++;$('s-cake').classList.remove('done');$('cake').classList.remove('out');$('c-w').value='';$('c-w').disabled=false;$('c-b').disabled=false;$('c-b').textContent=K.button;$('c-e').textContent=''};

/* ---------- 8. Meet page (LAST): two photos + maps + live countdown ---------- */
var ME=C.meet,meTimer=null;
function mapTiles(pl){var z=Math.max(2,Math.min(17,Math.floor(Math.log(360/pl.span)/Math.LN2)+2)),n=Math.pow(2,z),
 la=pl.lat*Math.PI/180,x=(pl.lon+180)/360*n,y=(1-Math.log(Math.tan(la)+1/Math.cos(la))/Math.PI)/2*n,
 cx=Math.floor(x),cy=Math.floor(y),fx=x-cx,fy=y-cy,vis=pl.span/360*n,img='';
 for(var j=-2;j<=2;j++)for(var i=-2;i<=2;i++){var tx=((cx+i)%n+n)%n,ty=cy+j;if(ty<0||ty>=n)continue;
  img+='<img alt="" draggable="false" style="left:'+(i+2)*20+'%;top:'+(j+2)*20+'%" src="https://tile.openstreetmap.org/'+z+'/'+tx+'/'+ty+'.png">'}
 return '<div class="mtl" style="width:'+(500/vis)+'%;transform:translate(calc(-50% + '+((.5-fx)*20)+'%),calc(-50% + '+((.5-fy)*20)+'%))">'+img+'</div><span class="mcr">&copy; OpenStreetMap</span>'}
function meetPol(pl,i){return '<figure class="mp mp'+i+'"><div class="mph">'+mapTiles(pl)+
 '<div class="mav" data-src="'+pl.photo+'"><svg viewBox="0 0 100 90"><path d="M50 82C12 56 4 36 14 22 23 9 42 11 50 28 58 11 77 9 86 22 96 36 88 56 50 82Z"/></svg></div></div>'+
 '<figcaption><b>'+pl.label+'</b><span>'+pl.sub+'</span></figcaption></figure>'}
(function(){var u=ME.units;$('meet').innerHTML='<p class="mtitle">'+ME.title+'</p>'+meetPol(ME.places[0],0)+
 '<div class="mline"></div><div class="mcd" id="mcd"><div class="mnum">'+[0,1,2,3].map(function(i){return '<div><b id="cd'+i+'">00</b><small>'+u[i]+'</small></div>'}).join('<em>:</em>')+'</div><p class="msub">'+ME.sub+'</p></div><div class="mline"></div>'+
 meetPol(ME.places[1],1)+'<button class="link" id="me-again">'+ME.again+'</button>';
 [].forEach.call($('meet').querySelectorAll('.mav'),function(ph){var u=ph.getAttribute('data-src');if(!u)return;loadPhoto(u,function(f){ph.style.backgroundImage='url("'+f+'")';ph.classList.add('has')})});
 $('me-again').onclick=replay})();
var meT0=0;
function meTick(){var t=Date.now()-meT0;if(t<0)t=0;
 var d=Math.floor(t/864e5),hh=Math.floor(t%864e5/36e5),m=Math.floor(t%36e5/6e4),sec=Math.floor(t%6e4/1e3),p=function(n){return n<10?'0'+n:''+n};
 $('cd0').textContent=p(d);$('cd1').textContent=p(hh);$('cd2').textContent=p(m);$('cd3').textContent=p(sec)}
hooks.meet=function(){clearInterval(meTimer);meT0=Date.now();meTick();meTimer=setInterval(function(){if(cur!=='meet'){clearInterval(meTimer);return}meTick()},1000)};

show('pin');
})();
