/* judge.js — father hog decides if you are cool. drop next to index.html. */
(function(){
var COOL_ODDS=.5;                       // chance the hog likes you
var T={hog:'the teachings of father hog',home:'where will you go?',hall:'the hallway'}; // h2 titles of the real rooms we hook into
var K={hog:'ch_hog',v:'ch_verdict',hint:'ch_hint'};
function gs(k){try{return localStorage.getItem(k)}catch(e){return null}}
function ss(k,v){try{localStorage.setItem(k,v)}catch(e){}}
function verdict(){return gs(K.v)}
var V=document.getElementById('view'),O=document.getElementById('out');
if(!V||!O)return;

/* ---- rooms that only the cool can enter (+ the judgment) ---- */
var C={
judge:{l:'the judgment',i:'hog',k:'#ff0062'},
throne:{t:'the throne of father hog',l:'the throne',i:'crown',k:'#fff700',e:['cellar','balcony','club','hog','home'],
 h:'<p>he lets you sit. just once. the throne is made of waxed copper and it is VERY warm.<br>the hog is standing right next to you. he is VERY aware that you are sitting on his chair.</p><p class="dim sm">(you are cool. enjoy it. it will not last. just kidding. it will.)</p>'},
cellar:{t:'the buttsauce cellar',l:'the cellar',i:'drip',k:'#ff4500',e:['throne','club'],
 h:'<p>barrels. so many barrels. each one is labeled GINKLESAUCE and a year that has not happened yet.<br>only the cool may taste. you taste. it tastes like a tuesday.</p>'},
balcony:{t:'the bomber balcony',l:'the balcony',i:'door',k:'#00a2ff',e:['throne','club'],
 h:'<p>from up here you can watch the bomber plane fly over the wasteland. it is dropping bombs on the heretics. and the uncool. (they are VERY aware.)<br>wave. they cannot wave back. they are locked in the homepage.</p>'},
club:{t:'the cool kids table',l:'cool kids table',i:'star5',k:'#39ff14',e:['throne','balcony','home'],
 h:'<p>a table. four chairs. one is yours. there is a plate of zorbeez in the middle and nobody has eaten any.<br>on the wall: a membership card that says COOL in comic sans. #sloptastic<br>steven is here. he is VERY saucy. he nods at you.</p>'}
};
var R={hog:{l:'father hog',i:'hog',k:'#ff4500'},home:{l:'home',i:'house',k:'#00ffd0'},rand:{l:'???',i:'noise',k:'#fff700'}};
function meta(id){return C[id]||R[id]}

/* ---- tiny dither engine (same look as the site's tiles) ---- */
var BY=[[0,8,2,10],[12,4,14,6],[3,11,1,9],[15,7,13,5]];
function D(x,y,a,b){return Math.hypot(x-a,y-b)}
function F(t,x,y){var dx=x-.5,dy=y-.5,r=Math.hypot(dx,dy);
switch(t){
case'house':if(y>.2&&y<.5&&Math.abs(dx)<(y-.2)*1.1)return .95;if(y>=.5&&y<.85&&Math.abs(dx)<.28){if(Math.abs(dx)<.07&&y>.65)return .05;if(Math.abs(Math.abs(dx)-.18)<.05&&Math.abs(y-.6)<.05)return .15;return .65}return .1+.25*(1-y);
case'hog':if(D(x,y,.5,.64)<.14&&Math.abs(y-.64)<.09){return(D(x,y,.45,.64)<.03||D(x,y,.55,.64)<.03)?.05:.95}if(D(x,y,.38,.45)<.05||D(x,y,.62,.45)<.05)return .05;if(r<.3)return .7;if(D(x,y,.25,.2)<.11||D(x,y,.75,.2)<.11)return .55;return .15;
case'door':if(x>.3&&x<.7&&y>.12&&y<.95){if(D(x,y,.6,.55)<.04)return 1;return(Math.abs(dx)<.15&&(Math.abs(y-.32)<.12||Math.abs(y-.72)<.14))?.35:.6}return .15+.3*x;
case'drip':return y<.3+.17*Math.abs(Math.sin(x*19))?.9:.12;
case'noise':return .5+.25*Math.sin(x*23+y*7)+.25*Math.sin(y*31-x*11);
case'crown':if(y>.2&&y<.5){if(y>.42)return Math.abs(dx)<.3?.9:.1;return(Math.abs(x-.25)<(y-.2)*.25||Math.abs(dx)<(y-.2)*.25||Math.abs(x-.75)<(y-.2)*.25)?.95:.1}if(y>=.5&&Math.abs(dx)<.3&&y<.5+.3*Math.abs(Math.sin(x*17)))return .6;return .1;
case'star5':var sa=((Math.atan2(y-.45,dx)+Math.PI/2)%(2*Math.PI/5)+2*Math.PI/5)%(2*Math.PI/5),sdd=Math.abs(sa-Math.PI/5)/(Math.PI/5);if(Math.hypot(dx,y-.45)<.12+.26*sdd)return .95;if(y>.82&&y<.92&&Math.abs(dx)<.3)return .7;return .1}
return .5}
function draw(c,t,col){var g=c.getContext&&c.getContext('2d');if(!g)return;c.width=c.height=64;var im=g.createImageData(64,64),k=parseInt(col.slice(1),16),R_=k>>16&255,G=k>>8&255,B=k&255;
for(var y=0;y<64;y++)for(var x=0;x<64;x++){var on=F(t,x/64,y/64)>BY[y&3][x&3]/16,j=(y*64+x)*4;im.data[j]=on?R_:10;im.data[j+1]=on?G:10;im.data[j+2]=on?B:10;im.data[j+3]=255}
g.putImageData(im,0,0)}
function tileHTML(id){var m=meta(id);return'<div class="tile" role="button" tabindex="0" data-g="'+id+'"><canvas></canvas><div class="lb">'+m.l+'</div></div>'}
function paint(root){root.querySelectorAll('.tile').forEach(function(d){var m=meta(d.dataset.g);if(m)draw(d.querySelector('canvas'),m.i,m.k)})}
function add(tl,id){if(tl.querySelector('[data-g="'+id+'"]'))return;var d=document.createElement('div');d.innerHTML=tileHTML(id);d=d.firstChild;tl.appendChild(d);paint(tl)}

var st;function say(m){O.textContent=m;clearTimeout(st);st=setTimeout(function(){O.textContent=''},9000)}
var LOCK='the hog has locked this door. you are UNCOOL. only saucy steven can move you now. (try the ???)';

/* ---- custom room rendering ---- */
var saved=null,stack=[],inC=false,cc=null,pass=false;
function stash(){inC=true;saved=document.createDocumentFragment();while(V.firstChild)saved.appendChild(V.firstChild)}
function unstash(){V.innerHTML='';if(saved)V.appendChild(saved);saved=null;inC=false;stack=[];cc=null}
function judgeHTML(){var v=verdict();
if(v==='cool')return'<h2>the judgment</h2><p class="big">YOU ARE COOL.</p><p>the hog nods. once. he is VERY aware that you are cool.<br>a new door has appeared in the hallway. and on the home screen.</p><div class="tiles">'+tileHTML('throne')+tileHTML('home')+'</div>';
if(v==='uncool')return'<h2>the judgment</h2><p class="big">YOU ARE UNCOOL.</p><p>the hog is VERY aware of that.<br>every door in the house has been locked. you are stuck at the homepage.<br><span class="dim sm">(saucy steven\'s power still works. find the ???.)</span></p><p><span class="go" role="button" tabindex="0" data-j="exile">[ return to the homepage ]</span></p>';
return'<h2>the judgment</h2><p>you have read the teachings. now father hog will look upon you.<br>he will decide if you are COOL.</p><p class="dim sm">(this cannot be undone. he only judges once.)</p><p><span class="go" role="button" tabindex="0" data-j="judge">[ be judged ]</span></p><p class="jt"></p><div class="tiles">'+tileHTML('hog')+tileHTML('home')+'</div>'}
function openC(id,back){
if(id==='judge'&&gs(K.hog)!=='1'&&!verdict())return;
if(id!=='judge'&&verdict()!=='cool'){say('only the COOL may enter. the hog is watching.');return}
if(!inC)stash();else if(!back&&cc)stack.push(cc);
cc=id;var c=C[id],h;
if(id==='judge')h=judgeHTML();
else h='<h2>'+c.t+'</h2>'+c.h+'<div class="tiles">'+c.e.map(tileHTML).join('')+'</div>';
V.innerHTML='<div class="cr">'+h+'</div>';paint(V);window.scrollTo(0,0)}
function toReal(id){
if(verdict()==='uncool'&&id!=='home'&&id!=='rand'){say(LOCK);return}
inC=false;saved=null;stack=[];cc=null;pass=true;
var s=document.createElement('span');s.dataset.g=id;document.body.appendChild(s);s.click();s.remove();pass=false}
function jact(a){
if(a==='exile'){toReal('home');return}
if(a==='judge'){var t=V.querySelector('.jt');if(t)t.textContent='father hog is looking at you...';
setTimeout(function(){var v=Math.random()<COOL_ODDS?'cool':'uncool';ss(K.v,v);say(v==='cool'?'THE HOG HAS DECIDED: YOU ARE COOL.':'THE HOG HAS DECIDED: YOU ARE UNCOOL.');openC('judge',1)},2200)}}

/* ---- intercept clicks before the house sees them ---- */
function stop(e){e.preventDefault();e.stopImmediatePropagation()}
document.addEventListener('click',function(e){
if(pass)return;
var j=e.target.closest('[data-j]');if(j){stop(e);jact(j.dataset.j);return}
var a=e.target.closest('[data-a]');
if(a&&a.dataset.a==='back'){
 if(inC){stop(e);if(stack.length)openC(stack.pop(),1);else unstash();return}
 if(verdict()==='uncool'){stop(e);say('the hog locked the door behind you. there is no back. only ???.');return}}
var t=e.target.closest('[data-g]');if(!t)return;var id=t.dataset.g;
if(C[id]){stop(e);openC(id);return}
if(inC){stop(e);toReal(id);return}
if(verdict()==='uncool'&&id!=='home'&&id!=='rand'){stop(e);say(LOCK)}
},true);
document.addEventListener('keydown',function(e){if(e.key==='Enter'&&e.target.dataset&&e.target.dataset.j)e.target.click()});

/* ---- add the new doors into the real rooms ---- */
function decorate(){
if(inC){if(V.querySelector('.cr'))return;inC=false;saved=null;stack=[];cc=null}  // the house moved us (teleport etc.)
var tl=V.querySelector('.tiles'),h=V.querySelector('h2');if(!tl||!h)return;
var t=h.textContent,v=verdict();
if(t===T.hog&&gs(K.hog)==='1')add(tl,'judge');
if(v==='cool'&&(t===T.home||t===T.hall))add(tl,'throne');
if(v==='uncool')add(tl,'rand')}
new MutationObserver(decorate).observe(V,{childList:true});
decorate();
if(gs(K.hog)==='1'&&!verdict()&&gs(K.hint)!=='1'){ss(K.hint,'1');say('the hog has taken notice of you. a new door waits in his room.')}
window.hogReset=function(){[K.hog,K.v,K.hint].forEach(function(k){try{localStorage.removeItem(k)}catch(e){}});location.reload()};
})();
