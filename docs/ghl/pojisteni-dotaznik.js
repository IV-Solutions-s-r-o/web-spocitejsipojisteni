/* spocitejsipojisteni.cz – dotazník životního pojištění (GHL survey spfGTzzlLCfUCVEdx0LO)
   Ikony u karet, vícenásobné karty, věkové posuvníky pro každou osobu, výše závazků. */
(function(){
var F={proKoho:"08PXtX5zpDXM5jJrU1ww",vek:"hjB7P8Gy33w3J3lcxbRZ",veky:"T2N75IfaJCVOGOeew9NA",pocet:"P61Q0GRyc0jUSc0C8SYO",zajistit:"kYnuxcd10ExpQ6lMwoj9",zavazky:"Eksx7iUQCnSEuewIKjFa",vyse:"1Xt9afOf3ovC2i7BpoXg"};
var R="#b12b1d";
function svg(p){return 'url("data:image/svg+xml,'+encodeURIComponent("<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='"+R+"' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'>"+p+"</svg>")+'")';}
var P={
 user:"<circle cx='12' cy='8' r='4'/><path d='M4 21v-1a7 7 0 0 1 14 0v1'/>",
 heart:"<path d='M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z'/>",
 smile:"<circle cx='12' cy='12' r='10'/><path d='M8 14s1.5 2 4 2 4-2 4-2'/><path d='M9 9h.01M15 9h.01'/>",
 users:"<path d='M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2'/><circle cx='9' cy='7' r='4'/><path d='M22 21v-2a4 4 0 0 0-3-3.87'/><path d='M16 3.13a4 4 0 0 1 0 7.75'/>",
 userplus:"<path d='M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2'/><circle cx='9' cy='7' r='4'/><path d='M19 8v6M22 11h-6'/>",
 brief:"<rect width='20' height='14' x='2' y='7' rx='2'/><path d='M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16'/>",
 build:"<path d='M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z'/><path d='M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2'/><path d='M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2'/><path d='M10 6h4M10 10h4M10 14h4M10 18h4'/>",
 cap:"<path d='M22 10 12 5 2 10l10 5 10-5Z'/><path d='M6 12v5c3 3 9 3 12 0v-5'/><path d='M22 10v6'/>",
 baby:"<path d='M9 12h.01M15 12h.01'/><path d='M10 16c.5.3 1.2.5 2 .5s1.5-.2 2-.5'/><path d='M19 6.3a9 9 0 0 1 1.8 3.9 2 2 0 0 1 0 3.6 9 9 0 0 1-17.6 0 2 2 0 0 1 0-3.6A9 9 0 0 1 12 3c2 0 3.5 1.1 3.5 2.5s-.9 2.5-2 2.5c-.8 0-1.5-.4-1.5-1'/>",
 sun:"<circle cx='12' cy='12' r='4'/><path d='M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41'/>",
 tool:"<path d='M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z'/>",
 shield:"<path d='M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z'/>",
 shieldok:"<path d='M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z'/><path d='m9 12 2 2 4-4'/>",
 wheel:"<circle cx='16' cy='4' r='1'/><path d='m18 19 1-7-6 1'/><path d='m5 8 3-3 5.5 3-2.36 3.5'/><path d='M4.24 14.5a5 5 0 0 0 6.88 6'/><path d='M13.76 17.5a5 5 0 0 0-6.88-6'/>",
 pulse:"<path d='M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z'/><path d='M3.22 12H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27'/>",
 thermo:"<path d='M14 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0Z'/>",
 band:"<rect x='2' y='6' width='20' height='12' rx='2'/><path d='M6 6v12M18 6v12'/><path d='M10 10h.01M14 10h.01M10 14h.01M14 14h.01'/>",
 home:"<path d='M3 10.5 12 3l9 7.5'/><path d='M5 9.5V21h14V9.5'/><path d='M10 21v-6h4v6'/>",
 card:"<rect width='20' height='14' x='2' y='5' rx='2'/><path d='M2 10h20'/>",
 file:"<path d='M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z'/><path d='M14 2v4a2 2 0 0 0 2 2h4'/><path d='M16 13H8M16 17H8M10 9H8'/>",
 ok:"<circle cx='12' cy='12' r='10'/><path d='m9 12 2 2 4-4'/>",
 no:"<circle cx='12' cy='12' r='10'/><path d='m15 9-6 6M9 9l6 6'/>",
 hand:"<path d='M11 14h2a2 2 0 1 0 0-4h-3c-.6 0-1.1.2-1.4.6L3 16'/><path d='m7 20 1.6-1.4c.3-.4.8-.6 1.4-.6h4c1.1 0 2.1-.4 2.8-1.2l4.6-4.4a2 2 0 0 0-2.75-2.91l-4.2 3.9'/><path d='m2 15 6 6'/>",
 search:"<circle cx='11' cy='11' r='8'/><path d='m21 21-4.3-4.3'/>",
 refresh:"<path d='M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8'/><path d='M21 3v5h-5'/><path d='M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16'/><path d='M8 16H3v5'/>",
 plus:"<circle cx='12' cy='12' r='10'/><path d='M8 12h8M12 8v8'/>",
 help:"<circle cx='12' cy='12' r='10'/><path d='M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3'/><path d='M12 17h.01'/>"
};
var ICON={
 "Pro sebe":"user","Pro mě a partnera / partnerku":"heart","Pro dítě":"smile","Pro celou rodinu":"users","Pro jinou osobu":"userplus",
 "Zaměstnanec":"brief","OSVČ / podnikatel":"build","Student":"cap","Na mateřské / rodičovské":"baby","V důchodu":"sun","Jiná pracovní činnost":"tool",
 "Finanční ochranu rodiny v případě mé smrti":"shield","Ochranu při invaliditě":"wheel","Ochranu při závažném onemocnění":"pulse","Zabezpečení při pracovní neschopnosti":"thermo","Ochranu při úrazu a jeho následcích":"band","Komplexní životní pojištění":"shieldok",
 "Ano, hypotéku":"home","Ano, spotřebitelský úvěr":"card","Ano, jiné finanční závazky":"file","Ne, žádné závazky nemám":"ok",
 "Ano, mám jedno dítě":"smile","Ano, mám dvě děti":"users","Ano, mám tři a více dětí":"users","Ano, finančně zajišťuji jinou osobu":"hand","Ne":"no",
 "Ano, mám a chci ho zkontrolovat":"search","Ano, mám a chci ho změnit":"refresh","Ne, zatím žádné nemám":"plus","Nejsem si jistý/á":"help"
};
var CB=[F.zajistit,F.zavazky].map(function(id){return "html body #"+id+"-checkbox-container#"+id+"-checkbox-container";});
function cb(sfx){var i=sfx.indexOf("{"); var sel=sfx.slice(0,i), body=sfx.slice(i); return CB.map(function(c){return c+sel;}).join(",")+body;}
var css=
/* ikony u jednovýběrových karet */
"html body #_builder-form .bubble-option-container .bubble-label.iv-ic{display:grid!important;grid-template-columns:24px minmax(0,1fr)!important;column-gap:14px!important;align-items:center!important;font-size:17px!important}"+
"html body #_builder-form .bubble-option-container .bubble-label.iv-ic::before{content:''!important;display:block!important;width:24px!important;height:24px!important;background:var(--ivi) center/contain no-repeat!important;margin:0!important;grid-column:1;position:static!important}"+
"html body #_builder-form .bubble-option-container .bubble-label.iv-ic{position:relative!important;padding-right:44px!important}html body #_builder-form .bubble-option-container .bubble-label.iv-ic::after{position:absolute!important;right:18px!important;top:50%!important;transform:translateY(-50%)!important;margin:0!important}"+
"html body #_builder-form .bubble-option-container .bubble-label.iv-ic input{position:absolute!important;opacity:0!important;pointer-events:none!important}"+
"@media (max-width:480px){html body #_builder-form .bubble-option-container .bubble-label.iv-ic{font-size:16px!important;column-gap:12px!important}}"+
/* vícevýběrové karty */
cb("{display:block!important}")+cb(">div{display:block!important;width:100%!important;margin:0 0 10px!important}")+
cb(" .standard-checkbox-container{display:block!important;background:none!important;border:0!important;padding:0!important;margin:0!important;box-shadow:none!important;min-height:0!important;width:100%!important}")+
cb(" input{position:absolute!important;opacity:0!important;pointer-events:none!important}")+
cb(" label{display:flex!important;align-items:center!important;gap:14px!important;margin:0!important;padding:14px 16px!important;border:1px solid #d9d9d9!important;border-radius:8px!important;background:#fff!important;cursor:pointer!important;width:100%!important;max-width:none!important;min-width:0!important;box-sizing:border-box!important;text-align:left!important;white-space:normal!important;flex-wrap:nowrap!important;font-size:17px!important;font-weight:500!important;color:#1f2a24!important;line-height:1.3!important;transition:background .15s,border-color .15s}")+
cb(" label::first-line{font-size:inherit!important;font-weight:inherit!important;color:inherit!important}")+
cb(" label::before{content:''!important;display:block!important;flex:0 0 24px!important;width:24px!important;height:24px!important;background:var(--ivi) center/contain no-repeat!important;border:0!important;margin:0!important;position:static!important}")+
cb(" label::after{content:''!important;display:block!important;flex:0 0 22px!important;width:22px!important;height:22px!important;margin:0 0 0 auto!important;border:2px solid "+R+"!important;border-radius:6px!important;background:#fff!important;box-sizing:border-box!important;position:static!important}")+
cb(" label:hover{background:#fbeceb!important}")+
cb(" input:checked+label{background:#fbeceb!important;border-color:"+R+"!important}")+
cb(" input:checked+label::after{background:"+R+" url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='white' stroke-width='3.5' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M20 6 9 17l-5-5'/%3E%3C/svg%3E\") center/14px no-repeat!important}")+
"@media (max-width:480px){"+cb(" label{font-size:16px!important;gap:12px!important;padding:12px 14px!important}")+"}"+
/* výše závazků */
".iv-zp-hide{display:none!important}"+
"label.field-label[for=\"1Xt9afOf3ovC2i7BpoXg\"]{display:none!important}.iv-vy .iv-p__t span{white-space:nowrap}.iv-vy{border:1px solid #e3e3e3;border-radius:10px;padding:14px 16px 10px;background:#fff;text-align:left;margin-top:4px}.iv-vy__in{display:flex;align-items:baseline;gap:4px}.iv-vy__t{width:150px;text-align:right;font-size:24px!important;font-weight:800!important;color:"+R+"!important;border:0!important;border-bottom:2px dashed #e3c4c0!important;background:none!important;padding:0 2px!important;outline:none;box-shadow:none!important;height:auto!important}.iv-vy__in small{font-size:14px;font-weight:600;color:#1f2a24}.iv-vy__h{font-size:12.5px;color:#888;margin:8px 0 0;text-align:center}"+

/* věkové posuvníky */
".iv-p{border:1px solid #e3e3e3;border-radius:10px;padding:14px 16px 12px;margin:0 0 12px;background:#fff;text-align:left}"+
".iv-p__h{display:flex;align-items:baseline;justify-content:space-between;gap:10px;margin:0 0 12px}"+
".iv-p__n{font-size:15px;font-weight:600;color:#1f2a24}"+
".iv-p__v{font-size:26px;font-weight:800;color:"+R+";white-space:nowrap}.iv-p__v small{font-size:14px;font-weight:600;color:#1f2a24;margin-left:3px}"+
".iv-p__rm{background:none;border:0;color:#8a8a8a;font-size:13px;text-decoration:underline;cursor:pointer;padding:0;margin-left:10px}"+
".iv-p__r{-webkit-appearance:none;appearance:none;width:100%;height:8px;border-radius:8px;background:linear-gradient(to right,"+R+" 0,"+R+" var(--p,35%),#e6e6e6 var(--p,35%));outline:none;margin:0;cursor:pointer;border:0!important;padding:0!important}"+
".iv-p__r::-webkit-slider-thumb{-webkit-appearance:none;width:30px;height:30px;border-radius:50%;background:#fff;border:3px solid "+R+";box-shadow:0 2px 6px rgba(0,0,0,.2);cursor:grab}"+
".iv-p__r::-moz-range-thumb{width:26px;height:26px;border-radius:50%;background:#fff;border:3px solid "+R+";box-shadow:0 2px 6px rgba(0,0,0,.2);cursor:grab}"+
".iv-p__t{position:relative;height:16px;font-size:12px;color:#888;margin:10px 15px 0}.iv-p__t span{position:absolute;transform:translateX(-50%)}"+
".iv-add{display:block;width:100%;padding:12px;border:1px dashed "+R+";border-radius:8px;background:#fff;color:"+R+";font-weight:600;font-size:15px;cursor:pointer;margin:2px 0 4px}.iv-add:hover{background:#fbeceb}";
var st=document.createElement("style"); st.textContent=css; document.head.appendChild(st);

function setVal(inp,v){var s=Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,"value").set;s.call(inp,String(v));inp.dispatchEvent(new Event("input",{bubbles:true}));inp.dispatchEvent(new Event("change",{bubbles:true}));}
function wrap(el){return el&&(el.closest(".form-field-wrapper")||el.parentElement);}

/* ---- ikony ---- */
function icons(){
  [].forEach.call(document.querySelectorAll(".bubble-option-container .bubble-label:not(.iv-ic), .standard-checkbox-container label:not(.iv-ic)"),function(l){
    var inp=l.querySelector("input")||document.getElementById(l.getAttribute("for"));
    var t=(inp&&inp.value)||(l.textContent||"").trim(); var k=ICON[t]; if(!k) return;
    l.classList.add("iv-ic"); l.style.setProperty("--ivi",svg(P[k]));
  });
}

/* ---- závazky: výlučná volba + výše závazků ---- */
var NONE="Ne, žádné závazky nemám";
document.addEventListener("change",function(e){
  var t=e.target; if(!t||t.type!=="checkbox"||t.getAttribute("data-q")!=="zp_zavazky") return;
  var all=[].slice.call(document.querySelectorAll('input[type=checkbox][data-q="zp_zavazky"]'));
  if(t.checked) all.forEach(function(x){ if(x!==t&&x.checked&&(t.value===NONE||x.value===NONE)) x.click(); });
  setTimeout(vyse,0);
},true);
function vyse(){
  var v=document.getElementById(F.vyse); if(!v) return; var w=wrap(v);
  var show=[].some.call(document.querySelectorAll('input[type=checkbox][data-q="zp_zavazky"]'),function(x){return x.checked&&/hypot|úvěr/.test(x.value);});
  if(w) w.classList.toggle("iv-zp-hide",!show);
  if(w&&!w.querySelector(".iv-vy")){
    v.classList.add("iv-zp-hide");
    var MAXV=20000000, STEPV=100000;
    var cur=parseInt(String(v.value).replace(/\D/g,""),10)||0;
    var ticks=[0,5000000,10000000,15000000,20000000].map(function(t){return '<span style="left:'+(t/MAXV*100)+'%">'+(t?fmt(t/1000000)+" mil.":"0")+'</span>';}).join("");
    var box=document.createElement("div"); box.className="iv-vy";
    box.innerHTML='<div class="iv-p__h"><span class="iv-p__n">Přibližná výše závazků</span><span class="iv-vy__in"><input type="text" inputmode="numeric" class="iv-vy__t" value="'+(cur?fmt(cur):"")+'" placeholder="0" aria-label="Výše závazků v Kč"><small>Kč</small></span></div><input type="range" class="iv-p__r" min="0" max="'+MAXV+'" step="'+STEPV+'" value="'+Math.min(cur,MAXV)+'" style="--p:'+(Math.min(cur,MAXV)/MAXV*100)+'%" aria-label="Výše závazků"><div class="iv-p__t">'+ticks+'</div><p class="iv-vy__h">Posuňte nebo vepište přesnou částku (nepovinné).</p>';
    v.parentElement.appendChild(box);
    var r=box.querySelector(".iv-p__r"), tx=box.querySelector(".iv-vy__t");
    r.addEventListener("input",function(){var n=+r.value; r.style.setProperty("--p",(n/MAXV*100)+"%"); tx.value=fmt(n); setVal(v,n);});
    tx.addEventListener("input",function(){var n=parseInt(tx.value.replace(/\D/g,""),10)||0; setVal(v,n||""); r.value=Math.min(n,MAXV); r.style.setProperty("--p",(Math.min(n,MAXV)/MAXV*100)+"%");});
    tx.addEventListener("blur",function(){var n=parseInt(tx.value.replace(/\D/g,""),10)||0; tx.value=n?fmt(n):"";});
  }
}
function fmt(n){return String(n).replace(/\B(?=(\d{3})+(?!\d))/g,"\u00a0");}

/* ---- věky osob ---- */
var who="";
document.addEventListener("change",function(e){var t=e.target; if(t&&t.type==="radio"&&t.getAttribute("data-q")==="zp_pro_koho"&&t.checked) who=t.value;},true);
function getWho(){ if(who) return who; var r=document.querySelector('input[type=radio][data-q="zp_pro_koho"]:checked'); return r?r.value:"Pro sebe"; }
function preset(w){
  if(w==="Pro mě a partnera / partnerku") return [["Já",35],["Partner/ka",35]];
  if(w==="Pro dítě") return [["Dítě",6]];
  if(w==="Pro celou rodinu") return [["Já",35],["Partner/ka",35],["Dítě 1",6]];
  if(w==="Pro jinou osobu") return [["Pojišťovaná osoba",40]];
  return [["Já",35]];
}
var S={key:"",list:[]};
function canAdd(){var w=S.key; return w==="Pro celou rodinu"||w==="Pro dítě";}
function names(){var kt=S.list.filter(function(p){return p[1]<18;}).length,k=0;return S.list.map(function(p,i){if(p[1]<18){k++;return kt>1?"Dítě "+k:"Dítě";}return i===0?"Hlavní pojištěný":(i+1)+". pojištěný";});}
function lata(n){return n===1?"rok":(n>=2&&n<=4?"roky":"let");}
function sync(){
  var v=document.getElementById(F.vek), t=document.getElementById(F.veky), c=document.getElementById(F.pocet);
  if(!S.list.length) return;
  if(v&&String(v.value)!==String(S.list[0][1])) setVal(v,S.list[0][1]);
  var nm=names(); var txt=S.list.map(function(p,i){return nm[i]+": "+p[1]+" "+lata(p[1]);}).join("; ");
  if(t&&t.value!==txt) setVal(t,txt);
  if(c&&String(c.value)!==String(S.list.length)) setVal(c,S.list.length);
}
function head(box){
  var d=document.querySelector('label.item-description[for="'+F.vek+'"]'), sub=document.querySelector('label.field-label[for="'+F.vek+'"]');
  var many=S.list.length>1;
  if(d) d.innerHTML='<p style="text-align: center;"><strong>'+(many?'Kolik let mají <em>pojišťované osoby?</em>':'Kolik let má <em>pojišťovaná osoba?</em>')+'</strong></p>';
  if(sub&&sub.firstChild) sub.firstChild.textContent=many?"Nastavte věk u každé osoby.":"Nastavte věk na posuvníku.";
}
function render(box){
  var nm=names();
  var ticks=[0,25,50,75,100].map(function(t){return '<span style="left:'+t+'%">'+t+'</span>';}).join("");
  box.innerHTML=S.list.map(function(p,i){
    var rm=(canAdd()&&i>=(S.key==="Pro celou rodinu"?3:1))?'<button type="button" class="iv-p__rm" data-rm="'+i+'">Odebrat osobu</button>':"";
    return '<div class="iv-p"><div class="iv-p__h"><span class="iv-p__n"><span class="iv-p__nm">'+nm[i]+'</span>'+rm+'</span><span class="iv-p__v"><b>'+p[1]+'</b><small>'+lata(p[1])+'</small></span></div><input type="range" class="iv-p__r" min="0" max="100" step="1" value="'+p[1]+'" data-i="'+i+'" style="--p:'+p[1]+'%" aria-label="Věk – '+nm[i]+'"><div class="iv-p__t">'+ticks+'</div></div>';
  }).join("")+(canAdd()&&S.list.length<8?'<button type="button" class="iv-add">+ Přidat osobu</button>':"");
  head(box); sync();
}
function build(){
  var v=document.getElementById(F.vek); if(!v) return; var w=wrap(v); if(!w) return;
  [F.veky,F.pocet].forEach(function(id){var x=wrap(document.getElementById(id)); if(x) x.classList.add("iv-zp-hide");});
  v.classList.add("iv-zp-hide");
  var key=getWho(); var box=w.querySelector(".iv-ps");
  if(box&&S.key===key) return;
  if(!box){ box=document.createElement("div"); box.className="iv-ps"; v.parentElement.appendChild(box);
    box.addEventListener("input",function(e){var r=e.target; if(!r.classList.contains("iv-p__r")) return; var i=+r.dataset.i; S.list[i][1]=+r.value; r.style.setProperty("--p",r.value+"%"); var c=r.closest(".iv-p"); c.querySelector(".iv-p__v b").textContent=r.value; c.querySelector(".iv-p__v small").textContent=lata(+r.value); var nm=names(); [].forEach.call(box.querySelectorAll(".iv-p__nm"),function(el,j){el.textContent=nm[j];}); sync();});
    box.addEventListener("click",function(e){var b=e.target;
      if(b.classList.contains("iv-add")){ e.preventDefault(); S.list.push(["",6]); render(box); }
      if(b.dataset&&b.dataset.rm){ e.preventDefault(); S.list.splice(+b.dataset.rm,1); render(box); }
    });
  }
  if(S.key!==key||!S.list.length){ S.key=key; S.list=preset(key); }
  render(box);
}
document.addEventListener("click",function(e){ if(e.target&&e.target.closest&&e.target.closest(".ghl-footer-next")) sync(); },true);

function scan(){ icons(); build(); vyse(); }
scan(); new MutationObserver(function(){ if(scan._t) return; scan._t=requestAnimationFrame(function(){scan._t=0; scan();}); }).observe(document.documentElement,{childList:true,subtree:true});
})();

/* ===== Tlačítko dál: vždy s textem (i na mobilu, kde GHL ukazuje jen šipku) ===== */
(function(){
var st=document.createElement("style");
st.textContent=".iv-nt{display:inline!important;visibility:visible!important;font-weight:700;font-size:16px;margin-right:8px;white-space:nowrap;color:inherit}.iv-prog-hide{display:none!important}";
document.head.appendChild(st);
var PROG=/\d+\s*z\s*\d+/;
function fix(){
  [].forEach.call(document.querySelectorAll(".ghl-footer-next"),function(b){
    if(!b.offsetParent) return;
    var own=b.querySelector(".iv-nt");
    var vis=(b.innerText||"").replace(own?own.innerText:"","").replace(PROG,"").replace(/[^A-Za-zÀ-ž]/g,"");
    if(vis){ if(own) own.remove(); return; }            /* GHL text už je vidět (PC) */
    var lab=(b.textContent||"").replace(own?own.textContent:"","").replace(PROG,"").trim()||"Pokračovat";
    if(!/[A-Za-zÀ-ž]/.test(lab)) lab="Pokračovat";
    if(!own){ own=document.createElement("span"); own.className="iv-nt"; b.insertBefore(own,b.firstChild); }
    if(own.textContent!==lab) own.textContent=lab;
    /* když by text překryl „1 z 6“, číslo kroku schováme */
    var f=b.closest("footer,.ghl-footer")||b.parentElement, r=b.getBoundingClientRect();
    [].forEach.call(f.querySelectorAll("*"),function(el){
      if(el===b||b.contains(el)||el.children.length||!PROG.test(el.textContent)) return;
      var q=el.getBoundingClientRect(); if(q.right>r.left-6&&q.left<r.right) el.classList.add("iv-prog-hide");
    });
  });
}
var t=0; function sched(){ if(t) return; t=requestAnimationFrame(function(){t=0; fix();}); }
fix(); new MutationObserver(sched).observe(document.documentElement,{childList:true,subtree:true,characterData:true});
window.addEventListener("resize",sched);
})();
