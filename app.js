var IMGS=IMGS1.concat(IMGS2,L4IMG1,L4IMG2,L4IMG3,L4IMG4,L4IMG5,L4IMG6,L4IMG7,L4IMG8,L5IMG1,L5IMG2,L5IMG3,L5IMG4,L5IMG5,L5IMG6,L5IMG7,L5IMG8,L5IMG9,L5IMG10,L5IMG11,L5IMG12,L5IMG13,L5IMG14,L5IMG15,L5IMG16,L5IMG17,L5IMG18,L5IMG19,L5IMG20,L3PE1BIMG1,L3PE1BIMG2,L3PE1BIMG3,L3PE1EIMG,L3PE2IMG1,L3PE2IMG2,L3PE2IMG3,L3PE2IMG4,L3PE3IMG1,L3PE3IMG2,L3PE3BIMG1,L3PE3BIMG2,L3PE3CIMG1,L3PE3CIMG2,L3PE3DIMG1,L3PE3DIMG2,L3PE3DIMG3,L3PE3EIMG1,CH3TIMG1,CH3TIMG2);
for(var _ci=0;_ci<CH7BIMGA.length;_ci++){if(CH7BIMGA[_ci])IMGS[1310+_ci]=CH7BIMGA[_ci];}
for(var _cj=0;_cj<CH6IMGA.length;_cj++){if(CH6IMGA[_cj])IMGS[860+_cj]=CH6IMGA[_cj];}
for(var _ck=0;_ck<CH5IMGA.length;_ck++){if(CH5IMGA[_ck])IMGS[560+_ck]=CH5IMGA[_ck];}
for(var _cl=0;_cl<CH7AIMGA.length;_cl++){if(CH7AIMGA[_cl])IMGS[1160+_cl]=CH7AIMGA[_cl];}
for(var _cm=0;_cm<CH4IMGA.length;_cm++){if(CH4IMGA[_cm])IMGS[1600+_cm]=CH4IMGA[_cm];}
for(var _mb=0;_mb<BIOMODELSIMG.length;_mb++){if(BIOMODELSIMG[_mb])IMGS[3000+_mb]=BIOMODELSIMG[_mb];}
BANK=BANK.concat(BANK4,BANK5,BANK3PE1,BANK3PE1B,BANK3PE2,BANK3PE3,BANK3PE3B,BANK3PE3C,BANK3PE3D,BANK3PE3E,BANK3PE3NOTE,BANKCH3T,BANK7B,BANK6,BANKCH5,BANK7A,BANKC4,BANKMODELS);ESS=ESS.concat(ESS4,ESS5,ESS3PE1B,ESS3PE1E,ESS7B,ESS6,ESS5N,ESS7A,ESSC4,ESSMODELS);ESSMODELS.forEach(function(e){e.type='نماذج الوزارة ٢٥ و٢٦'});
var TEST123IMGS=TEST123IMG1.concat(TEST123IMG2,TEST123IMG3,TEST123IMG4,TEST123IMG5,TEST123IMG6,TEST123IMG7,TEST123IMG8,TEST123IMG9,TEST123IMG10);for(var _tx=0;_tx<TEST123IMGS.length;_tx++){IMGS[2000+_tx]=TEST123IMGS[_tx];}BANK=BANK.concat(BANKTEST123);ESS=ESS.concat(ESSTEST123);if(typeof FIGS44!=="undefined"){FIGS44.forEach(function(o){var _ix=IMGS.length;IMGS.push(o.d);for(var _i=0;_i<BANK.length;_i++){if(BANK[_i].key===o.k){BANK[_i].img=_ix;break;}}});}BANK.forEach(function(q){if(q&&q.stem&&MODELTAGS.indexOf(_mn(q.stem))>=0)q.mo=1;});
BANK.forEach(function(q){if(q&&q.stem&&typeof FIGBOOK!=='undefined'&&FIGBOOK.indexOf(_mn(q.stem))>=0)q.fb='الجدول في الكتاب (شوف الجدول المطبوع في النماذج)'});for(var _l2=0;_l2<IMGL2.length;_l2++){IMGS[3000+_l2]=IMGL2[_l2];}ESSL2.forEach(function(e){if(typeof e.img==="number")e.img=3000+e.img});ESS=ESS.concat(ESSL2);BANK.forEach(function(q){if(q.img!==undefined)q.img=IMGS[q.img]});ESS.forEach(function(q){if(q.img!==undefined)q.img=IMGS[q.img]});
(function(){function _n(s){return String(s||"").replace(/[\s\u200f\u200e.,،؛:؟?!()\-–—«»"'’‘]/g,"").slice(0,90)}var _d={};FLAGCLEAN.forEach(function(x){_d[x]=1});BANK.forEach(function(q){if(q&&q.flag&&_d[_n(q.stem)])delete q.flag});ESS.forEach(function(q){if(q&&q.flag&&_d[_n(q.stem)])delete q.flag});})();
var CHAPT={1:{n:"الفصل الأول: الدعامة والحركة",t:["","الدعامة في النبات","الحركة في النبات","الحركة في الإنسان (العضلات)"]},2:{n:"الفصل الثاني: التنسيق الهرموني",t:["","الهرمونات في النبات","الغدة النخامية","باقي الغدد الصماء"]},3:{n:"الفصل الثالث: التكاثر",t:["","طرق التكاثر (لاجنسي وجنسي)","تابع طرق التكاثر (الأمشاج، الملاريا، الفوجير)","التكاثر في النباتات الزهرية","الدرس الرابع: التكاثر في الإنسان","الدرس الخامس: تابع التكاثر في الإنسان","اختبار على الفصل الثالث (الدروس ١:٣)"]},7:{n:"الفصل السابع: الأحياء وعلوم الأرض",t:[null,"الدرس الأول","الدرس الثاني","الدرس الثالث","الدرس الرابع","الدرس الخامس","الدرس السادس","اختبار ٨ (الدروس ٤:٦)","اختبار ٩ (الدروس ٤:٦)"]},6:{n:"الفصل السادس: الأحماض النووية وتخليق البروتين",t:[null,"الدرس الأول","الدرس الثاني","اختبار على الفصل السادس"]},4:{n:"الفصل الرابع: المناعة",t:[null,"الدرس الأول","الدرس الثاني","الدرس الثالث","اختبار على الفصل الرابع"]},5:{n:"الفصل الخامس: DNA والمعلومات الوراثية",t:[null,"الدرس الأول","الدرس الثاني","الدرس الثالث","اختبار على الفصل الخامس"]}};CHAPT[1].t[4]="اختبار على الفصل الأول";CHAPT[2].t[4]="اختبار على الفصل الثاني";CHAPT[3].t[7]="اختبار على الفصل الثالث (الدرسان ٤،٥)";
var CKS=Object.keys(CHAPT).map(Number).sort(function(x,y){return x-y});
var TYPES=[["all","الكل"],["tf","صح وغلط"],["practice","تدريب على الشرح"],["ext","أسئلة الكتب"],["past","امتحانات سنوات سابقة"],["test","اختبارات الفصول"],["sample","نماذج الوزارة ٢٠٢٥ و٢٠٢٦"]];
function tmatch(q,t){if(t=="all")return true;if(t=="tf")return q.kind=="tf";if(t=="sample")return q.type=="sample"||q.mo;return q.type==t}
var LS="waha_ch3_v1",ST;
function load(){try{ST=JSON.parse(localStorage.getItem(LS))||{}}catch(e){ST={}}ST.res=ST.res||{};ST.mist=ST.mist||{};ST.days=ST.days||{};ST.streak=ST.streak||0;ST.last=ST.last||"";}
function save(){try{localStorage.setItem(LS,JSON.stringify(ST))}catch(e){}}
load();
if(!ST.mig85){try{var _r={},_m={},_k,_i,_n,_v,_t;for(_k in (ST.res||{})){_i=parseInt(_k,10);if(isNaN(_i))continue;_n=(_i===399)?222:(_i>399?_i-1:_i);_v=ST.res[_k]||{};_t=_r[_n]||{a:0,c:0};_t.a+=(_v.a||0);_t.c+=(_v.c||0);_r[_n]=_t;}for(_k in (ST.mist||{})){_i=parseInt(_k,10);if(isNaN(_i))continue;_n=(_i===399)?222:(_i>399?_i-1:_i);_m[_n]=1;}ST.res=_r;ST.mist=_m;ST.mig85=1;save();}catch(e){}}
var AR="٠١٢٣٤٥٦٧٨٩";function ar(n){return String(n).replace(/\d/g,function(d){return AR[d]})}
var LET=["أ","ب","ج","د","هـ"];
function lett(q,k){return q.kind=="tf"?(k==0?"✓":"✗"):LET[k]}
var $=function(id){return document.getElementById(id)};
function esc(s){var t=String(s).replace(/&/g,"\u0001").replace(/</g,"\u0002").replace(/>/g,"\u0003");t=t.replace(/[A-Za-z0-9](?:[A-Za-z0-9 \u00A0\u2190-\u2194\u21CC\/\\'’′\-–—().,%°\[\]]*[A-Za-z0-9]['’′)]*)?/g,function(m){return /[A-Za-z\u2190-\u2194\u21CC]/.test(m)?'<span dir="ltr">'+m+'</span>':m});return t.replace(/\u0001/g,"&amp;").replace(/\u0002/g,"&lt;").replace(/\u0003/g,"&gt;")}
function today(){var d=new Date();return d.getFullYear()+"-"+(d.getMonth()+1)+"-"+d.getDate()}
function yest(){var d=new Date(Date.now()-864e5);return d.getFullYear()+"-"+(d.getMonth()+1)+"-"+d.getDate()}
function kOf(i){var q=BANK[i];return (q&&q.key!==undefined)?q.key:i}
function record(i,ok){var kk=kOf(i);var r=ST.res[kk]||{a:0,c:0};r.a++;if(ok)r.c++;ST.res[kk]=r;
 if(ok)delete ST.mist[kk];else ST.mist[kk]=1;
 var t=today();var d=ST.days[t]||{a:0,c:0};d.a++;if(ok)d.c++;ST.days[t]=d;
 if(ST.last!==t){ST.streak=(ST.last===yest())?ST.streak+1:1;ST.last=t}
 save()}
var F={bk:0,topic:0,type:"all",figs:false,flag:"all",n:20,min:30};
function pool(){return BANK.map(function(q,i){q.id=i;return q}).filter(function(q){
 if(F.bk&&q.bk!=F.bk)return false;if(F.topic&&q.ch!=F.topic)return false;if(!tmatch(q,F.type))return false;
 if(F.figs&&!q.img)return false;
 if(F.flag=="only"&&!q.flag)return false;if(F.flag=="no"&&q.flag)return false;return true})}
function shuffle(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t}return a}
function qhtml(q,k){return '<div class="src">'+esc(q.src)+' | '+CHAPT[q.bk].n.split(": ")[0]+' | '+CHAPT[q.bk].t[q.ch]+'</div>'+(q.flag?'<div class="flag"><b>راجعها مع المدرس:</b> '+esc(q.flag)+'</div>':'')+(q.fb?'<div class="flag"><b>'+esc(q.fb)+'</b></div>':'')+'<div class="stem">'+fmtWhy(q.stem)+'</div>'+(q.img?'<img class="fig" src="'+q.img+'" alt="">':'')}
function filters(){var o='';
 o+='<label>الفصل<select id="fbk"><option value="0"'+(F.bk==0?' selected':'')+'>كل الفصول</option>';
 for(var bi=0;bi<CKS.length;bi++){var b=CKS[bi];o+='<option value="'+b+'"'+(F.bk==b?' selected':'')+'>'+CHAPT[b].n+'</option>';}
 o+='</select></label>';
 o+='<label>الدرس<select id="ft"><option value="0">كل الدروس</option>';
 if(F.bk){var ts=CHAPT[F.bk].t;for(var i=1;i<ts.length;i++)o+='<option value="'+i+'"'+(F.topic==i?' selected':'')+'>'+ts[i]+'</option>'}
 o+='</select></label>';
 o+='<label>نوع الأسئلة<select id="fy">';TYPES.forEach(function(t){o+='<option value="'+t[0]+'"'+(F.type==t[0]?' selected':'')+'>'+t[1]+'</option>'});o+='</select></label>';
 o+='<label class="chk"><input type="checkbox" id="ff"'+(F.figs?' checked':'')+'> أسئلة الرسومات فقط</label>';
 o+='<label>أسئلة "راجعها مع المدرس"<select id="fl"><option value="all"'+(F.flag=="all"?' selected':'')+'>اعرضها مع الباقي</option><option value="no"'+(F.flag=="no"?' selected':'')+'>اخفيها</option><option value="only"'+(F.flag=="only"?' selected':'')+'>هي بس</option></select></label>';
 return o}
function readF(){if(!$("ft"))return;var nb=+$("fbk").value;if(nb!=F.bk){F.bk=nb;F.topic=0}else F.topic=+$("ft").value;F.type=$("fy").value;F.figs=$("ff").checked;F.flag=$("fl").value}
function home(){
 var p=pool(),nm=Object.keys(ST.mist).length;var d=ST.days[today()]||{a:0,c:0};
 var o='<h1>واحة الأحياء</h1><p>'+ar(BANK.length)+' سؤال من الفصول السبعة، ومعاهم أسئلة مقالي ومراجعة سريعة (تأسيس). اختار وابدأ.</p>';
 o+='<div class="hud"><span>🔥 أيام متتالية: '+ar(ST.streak)+'</span><span>اليوم: '+ar(d.a)+' سؤال، '+ar(d.c)+' صح'+(d.a?' ('+ar(Math.round(100*d.c/d.a))+'٪)':'')+'</span></div>';
 o+=filters();
 o+='<p>الأسئلة المطابقة: <b>'+ar(p.length)+'</b></p>';
 o+='<label>عدد الأسئلة<input type="number" id="fn" min="1" max="100" value="'+F.n+'"></label>';
 o+='<button class="btn" id="bp">تدريب</button><button class="btn sec" id="bm"'+(nm?'':' disabled')+'>أخطائي ('+ar(nm)+')</button>';
 o+='<label>مدة الامتحان التجريبي بالدقائق<input type="number" id="fm" min="5" max="180" value="'+F.min+'"></label>';
 o+='<button class="btn" id="bt">امتحان تجريبي بوقت</button><button class="btn sec" id="ba">امتحان ورقي A4 (للطباعة)</button>';
 o+='<br><button class="btn sec" id="bs">الإحصائيات</button><button class="btn sec" id="be">مقالي ('+ar(ESS.length)+')</button><button class="btn sec" id="br">تأسيس ('+ar(REF.length)+')</button>';
 o+='<div class="note">إجابات أسئلة كتاب الامتحان ٢٠٢٧ حسب مفتاح الكتاب، والشرح من إعداد نور مش المفتاح الرسمي. إجابات المقالي: مقالي امتحانات الدروس الثالث والرابع والخامس هي إجابات الكتاب نفسه، والباقي من إعداد نور. أي سؤال عليه علامة "راجعها مع المدرس" فيه نقطة مش مؤكدة، اسأل مدرسك. الدرس الرابع والخامس من الفصل التالت داخلين دلوقتي، مع امتحانات السنوات السابقة عليهم. المنهج كامل: الفصول السبعة كلها جوه التطبيق.</div>';
 o+='<div class="note">النماذج الاسترشادية اللي جوه التطبيق هي نماذج الوزارة الرسمية لسنتي ٢٠٢٥ و٢٠٢٦، ونماذج ٢٠٢٧ هتتضاف أول ما الوزارة تنشرها.</div>';
 $("app").innerHTML=o;
 $("bp").onclick=function(){readF();F.n=+$("fn").value||20;start(shuffle(pool()).slice(0,F.n),"practice")};
 $("bm").onclick=function(){var _byK={};BANK.forEach(function(q,i){_byK[q.key!==undefined?q.key:i]=q});var ids=Object.keys(ST.mist).map(Number);start(shuffle(ids.map(function(k){return _byK[k]}).filter(Boolean)),"practice")};
 $("bt").onclick=function(){readF();F.n=+$("fn").value||20;F.min=+$("fm").value||30;start(shuffle(pool()).slice(0,F.n),"exam")};
 $("ba").onclick=function(){readF();F.n=+$("fn").value||20;paper(shuffle(pool()).slice(0,F.n))};
 $("bs").onclick=stats;$("be").onclick=essays;$("br").onclick=refPage;
 ["fbk","ft","fy","ff","fl"].forEach(function(id){$(id).onchange=function(){readF();home()}})}
var S;var timer;
function start(list,mode){if(!list.length){alert("مفيش أسئلة بالاختيارات دي");return}
 clearInterval(timer);S={list:list,i:0,ok:0,mode:mode,ans:[],end:Date.now()+F.min*60000};
 if(mode=="exam"){timer=setInterval(tick,1000)}show()}
function tick(){var r=Math.max(0,S.end-Date.now());var e=$("tm");if(e)e.textContent=ar(Math.floor(r/60000))+":"+ar(("0"+Math.floor(r%60000/1000)).slice(-2));if(r<=0){clearInterval(timer);finish()}}
function show(){var q=S.list[S.i];var ex=S.mode=="exam";
 var o='<div class="hud"><span>سؤال '+ar(S.i+1)+' من '+ar(S.list.length)+'</span>'+(ex?'<span>⏱ <b id="tm"></b></span>':'<span>صح: '+ar(S.ok)+'</span>')+'</div><div class="bar"><div style="width:'+(100*S.i/S.list.length)+'%"></div></div>';
 o+=qhtml(q);
 q.opts.forEach(function(t,k){o+='<button class="opt" data-k="'+k+'"><span class="l">'+lett(q,k)+'</span><span>'+fmtWhy(t)+'</span></button>'});
 o+='<div id="fb"></div><div><button class="btn" id="nx" disabled>'+(S.i+1<S.list.length?'التالي':'النتيجة')+'</button><button class="btn sec" id="qt">خروج</button></div>';
 $("app").innerHTML=o;if(ex)tick();
 var bs=document.querySelectorAll(".opt");
 for(var j=0;j<bs.length;j++)bs[j].onclick=function(){pick(+this.getAttribute("data-k"))};
 $("qt").onclick=function(){clearInterval(timer);home()};
 $("nx").onclick=function(){S.i++;if(S.i<S.list.length)show();else finish()};
 if(ex&&false){}}

var _SUB={'0':'₀','1':'₁','2':'₂','3':'₃','4':'₄','5':'₅','6':'₆','7':'₇','8':'₈','9':'₉'};
function _subDigits(d){return d.replace(/[0-9]/g,function(c){return _SUB[c]||c})}
function _fmtLine(s){
 var out='',last=0,re=/[A-Za-z0-9](?:[A-Za-z0-9 \u00A0\/\\'\u2019\u2032\-\u2013\u2014().,%\u00B0\[\]]*[A-Za-z0-9]['\u2019\u2032)]*)?/g,m,lat=0,ara=0;
 while((m=re.exec(s))){
  out+=s.slice(last,m.index);
  var run=m[0];
  run=run.replace(/([A-Za-z])([0-9]+)/g,function(x,l,d){return l+'<sub>'+_subDigits(d)+'</sub>'});
  out+='<span class="ltr" dir="ltr">'+run+'</span>';
  lat+=m[0].length;
  last=m.index+m[0].length;
 }
 out+=s.slice(last);
 ara=(s.match(/[\u0600-\u06FF]/g)||[]).length;
 if(lat>=10&&lat>ara*2){return '<span class="eq">'+out+'</span>'}
 return out;
}
function _escRaw(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')}
function fmtWhy(t){
 if(!t)return '';
 var lines=_escRaw(t).split('\n'),out=[];
 for(var i=0;i<lines.length;i++)out.push(_fmtLine(lines[i]));
 return out.join('\n');
}

function pick(k){var q=S.list[S.i];var ex=S.mode=="exam";if(S.ans[S.i]!==undefined&&!ex)return;
 S.ans[S.i]=k;var bs=document.querySelectorAll(".opt");
 if(ex){for(var j=0;j<bs.length;j++)bs[j].className="opt"+(j==k?" sel":"");$("nx").disabled=false;return}
 var ok=k==q.ans;if(ok)S.ok++;record(q.id,ok);
 for(var j=0;j<bs.length;j++){if(j==q.ans)bs[j].className="opt r";else if(j==k)bs[j].className="opt w"}
 $("fb").innerHTML='<div class="fb '+(ok?'r':'w')+'"><b>'+(ok?'صح، ممتاز 👏':'غلط. الصح: '+lett(q,q.ans))+'</b><p>'+fmtWhy(q.why)+'</p></div>';$("nx").disabled=false}
function finish(){clearInterval(timer);var ex=S.mode=="exam";var wrong=[];
 if(ex){S.ok=0;S.list.forEach(function(q,i){var ok=S.ans[i]===q.ans;if(ok)S.ok++;record(q.id,ok);if(!ok)wrong.push(i)})}
 var pct=Math.round(100*S.ok/S.list.length);
 var o='<h1>النتيجة</h1><div class="hud"><span>'+ar(S.ok)+' من '+ar(S.list.length)+'</span><span>'+ar(pct)+'٪</span></div>';
 if(ex){o+='<h2>مراجعة الأخطاء والأسئلة المتروكة</h2>';wrong.forEach(function(i){var q=S.list[i];o+='<div class="fb w">'+qhtml(q)+'<p>إجابتك: '+(S.ans[i]===undefined?'متروك':lett(q,S.ans[i]))+' | الصح: <b>'+lett(q,q.ans)+' '+fmtWhy(q.opts[q.ans])+'</b></p><p>'+fmtWhy(q.why)+'</p></div>'})}
 o+='<button class="btn" id="hm">الرئيسية</button>';$("app").innerHTML=o;$("hm").onclick=home}
function stats(){var rows={};var tot={a:0,c:0};
 BANK.forEach(function(q,i){var r=ST.res[kOf(i)]||ST.res[i];if(!r)return;var k=q.bk*10+q.ch;var t=rows[k]||(rows[k]={a:0,c:0});t.a+=r.a;t.c+=r.c;tot.a+=r.a;tot.c+=r.c});
 var o='<h1>الإحصائيات</h1><div class="hud"><span>🔥 أيام متتالية: '+ar(ST.streak)+'</span><span>الدقة الكلية: '+(tot.a?ar(Math.round(100*tot.c/tot.a))+'٪':'-')+'</span></div><table class="st"><tr><th>الدرس</th><th>محاولات</th><th>صح</th><th>الدقة</th></tr>';
 for(var bi=0;bi<CKS.length;bi++){var b=CKS[bi];var ts=CHAPT[b].t;
  for(var t=1;t<ts.length;t++){var r=rows[b*10+t]||{a:0,c:0};o+='<tr><td>'+CHAPT[b].n.split(": ")[0]+' | '+ts[t]+'</td><td>'+ar(r.a)+'</td><td>'+ar(r.c)+'</td><td>'+(r.a?ar(Math.round(100*r.c/r.a))+'٪':'-')+'</td></tr>'}}
 o+='</table><p>أخطاء لسه محتاجة مراجعة: '+ar(Object.keys(ST.mist).length)+'</p><button class="btn" id="hm">رجوع</button><button class="btn sec" id="rs">مسح كل التقدم</button>';
 $("app").innerHTML=o;$("hm").onclick=home;$("rs").onclick=function(){if(confirm("متأكد؟ هيتمسح كل التقدم")){ST={};load();ST={res:{},mist:{},days:{},streak:0,last:""};save();home()}}}
function essays(){var ety={};ESS.forEach(function(e){ety[e.type]=1});
 var o='<h1>مقالي</h1><p>اقرا السؤال واكتب إجابتك في ورقة الأول، وبعدين افتح الإجابة النموذجية وقارن. الإجابات النموذجية من إعداد نور مش المفتاح الرسمي.</p>';
 o+='<label>الفصل<select id="eb"><option value="0">كل الفصول</option>';
 for(var bi=0;bi<CKS.length;bi++){var b=CKS[bi];o+='<option value="'+b+'">'+CHAPT[b].n+'</option>';}
 o+='</select></label><label>نوع السؤال<select id="et"><option value="">الكل</option>';
 Object.keys(ety).forEach(function(t){o+='<option value="'+esc(t)+'">'+esc(t)+'</option>'});
 o+='</select></label><div id="elist"></div><button class="btn" id="hm">رجوع</button>';
 $("app").innerHTML=o;
 function draw(){var bk=+$("eb").value,ty=$("et").value;var h='';var n=0;
  ESS.forEach(function(e){if(bk&&e.bk!=bk)return;if(ty&&e.type!=ty)return;n++;
   h+='<details><summary>'+ar(n)+'. '+esc(e.q)+'</summary><div class="src">'+esc(e.src)+' | '+CHAPT[e.bk].n.split(": ")[0]+' | '+(CHAPT[e.bk].t[e.ch]||"")+'</div>'+(e.img?'<img class="fig" src="'+e.img+'" alt="">':'')+'<div class="ans">'+e.a+'</div></details>'});
  $("elist").innerHTML=h||'<p>مفيش أسئلة بالاختيارات دي.</p>'}
 $("eb").onchange=draw;$("et").onchange=draw;$("hm").onclick=home;draw()}
function refPage(){var o='<h1>تأسيس</h1><p>مراجعة سريعة من كتاب التأسيس قبل ما تحل. اضغط على أي درس.</p>';
 REF.forEach(function(r){o+='<details><summary>'+esc(r.t)+' <small>('+esc(r.src)+')</small></summary><div class="src">'+CHAPT[r.bk].n.split(": ")[0]+'</div><div class="ref">'+r.h+'</div></details>'});
 o+='<button class="btn" id="hm">رجوع</button>';$("app").innerHTML=o;$("hm").onclick=home}
function paper(list){var o='<div class="noprint"><button class="btn" onclick="window.print()">طباعة</button><button class="btn sec" id="hm">رجوع</button><button class="btn sec" id="rr">امتحان جديد</button></div><div class="paper"><h1>امتحان أحياء</h1><p>الاسم: ................ &nbsp; الدرجة: ........ / '+ar(list.length)+'</p>';
 list.forEach(function(q,i){o+='<div class="q"><b>'+ar(i+1)+'.</b> '+esc(q.stem)+(q.img?'<img class="fig" src="'+q.img+'" alt="">':'')+'<div>'+q.opts.map(function(t,k){return lett(q,k)+') '+esc(t)}).join(' &nbsp; ')+'</div></div>'});
 o+='<div class="pb"><h2>ورقة الإجابات</h2><p>'+list.map(function(q,i){return ar(i+1)+'-'+lett(q,q.ans)}).join(' &nbsp; ')+'</p></div></div>';
 $("app").innerHTML=o;$("hm").onclick=home;$("rr").onclick=function(){paper(shuffle(pool()).slice(0,F.n))}}
home();
if("serviceWorker" in navigator){var _rl=0;navigator.serviceWorker.addEventListener("controllerchange",function(){if(_rl)return;_rl=1;location.reload()});navigator.serviceWorker.register("sw.js").then(function(r){try{r.update()}catch(e){}}).catch(function(){});}
