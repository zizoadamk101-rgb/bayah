"use strict";
/* ================= i18n ================= */
const T={
ar:{brand:"بيعة",codeTitle:"رمز التحقق",codeSent:"أرسلنا رمزاً إلى إيميلك. اكتبه هنا (شيّك على الرسائل غير المرغوبة).",codeLabel:"الرمز",codeGo:"تأكيد",codeAgain:"أعد الإرسال",codeBack:"رجوع",eCode:"الرمز غلط أو انتهت صلاحيته",codeResent:"أرسلنا رمزاً جديداً",signIn:"تسجيل الدخول",signUp:"حساب جديد",name:"الاسم",email:"البريد الإلكتروني",phoneSignup:"رقم الجوال (يظهر للمشترين في إعلاناتك)",password:"كلمة المرور",enter:"دخول المتجر",create:"إنشاء الحساب",working:"لحظة…",
 eName:"اكتب اسمك (حرفين على الأقل)",eEmail:"اكتب بريداً إلكترونياً صحيحاً",ePhone:"اكتب رقم جوال صحيح",ePass:"كلمة المرور 6 خانات على الأقل",eWrong:"البريد أو كلمة المرور غير صحيحة",eExists:"هذا البريد مسجّل من قبل، سجّل دخولك",eRate:"محاولات كثيرة، انتظر قليلاً ثم أعد المحاولة",eNet:"تعذر الاتصال بالخادم، تأكد من الإنترنت",eCfg:"التطبيق غير مربوط بقاعدة البيانات بعد",eSignupOff:"التسجيل مغلق حالياً",eGen:"حصل خطأ، حاول مرة ثانية",confirmSent:"أرسلنا رابط تأكيد إلى بريدك. افتحه ثم سجّل دخولك",expired:"انتهت الجلسة، سجّل دخولك من جديد",
 yes:"نعم",no:"إلغاء",home:"الرئيسية",favs:"المفضلة",add:"أضف إعلان",msgs:"الرسائل",account:"حسابي",hello:"هلا",searchPh:"وش تدور عليه؟",all:"الكل",allCities:"كل المدن",newest:"الأحدث",cheap:"الأقل سعراً",expensive:"الأعلى سعراً",ads:"الإعلانات",
 cars:"سيارات",estate:"عقار",devices:"أجهزة",furniture:"أثاث",animals:"مواشي وحيوانات",fashion:"أزياء",services:"خدمات",other:"أخرى",
 noAds:"ما فيه إعلانات هنا",noAdsSub:"غيّر البحث أو أضف أول إعلان",noFavs:"ما عندك إعلانات محفوظة",noFavsSub:"اضغط على القلب في أي إعلان",loading:"جارٍ التحميل…",slow:"تعذر الوصول للخادم الآن",
 sar:"ر.س",onReq:"على السوم",sold:"تم البيع",desc:"الوصف",comments:"الردود",noComments:"ما فيه ردود",writeComment:"اكتب رداً…",call:"اتصال",whatsapp:"واتساب",chatSeller:"راسل",ownAd:"هذا إعلانك",
 markSold:"تم البيع",markAvail:"متاح",del:"حذف",delQ:"تحذف هذا الإعلان نهائياً؟",deleted:"انحذف الإعلان",
 newAd:"إعلان جديد",title:"عنوان الإعلان",category:"القسم",city:"المدينة",price:"السعر (اتركه فاضي = على السوم)",details:"التفاصيل",photos:"الصور (حتى 3)",publish:"نشر الإعلان",publishing:"جارٍ النشر…",published:"انتشر إعلانك",eTitle:"اكتب عنوان الإعلان",eImg:"تعذر قراءة الصورة",
 myAds:"إعلاناتي",noMine:"ما نشرت أي إعلان",lang:"اللغة",look:"المظهر",auto:"تلقائي",light:"فاتح",dark:"داكن",glass:"شفافية الزجاج",clear:"أصفى",tinted:"أغمق",logout:"تسجيل الخروج",logoutQ:"تبي تسجل خروج؟",
 noConvs:"ما عندك رسائل",noConvsSub:"راسل بائعاً من صفحة أي إعلان",typeMsg:"اكتب رسالة…",you:"أنت",noMsgs:"ابدأ المحادثة",seen:"قُرئت",eSend:"تعذر إرسال الرسالة"},
en:{brand:"BAYAH",codeTitle:"Verification code",codeSent:"We emailed you a code. Type it here (check your spam folder).",codeLabel:"Code",codeGo:"Confirm",codeAgain:"Resend",codeBack:"Back",eCode:"Wrong or expired code",codeResent:"We sent a new code",signIn:"Sign in",signUp:"New account",name:"Name",email:"Email",phoneSignup:"Mobile (shown to buyers on your ads)",password:"Password",enter:"Enter store",create:"Create account",working:"One moment…",
 eName:"Enter your name",eEmail:"Enter a valid email",ePhone:"Enter a valid number",ePass:"At least 6 characters",eWrong:"Wrong email or password",eExists:"This email is already registered, sign in",eRate:"Too many tries, wait a bit and retry",eNet:"Can't reach the server, check your internet",eCfg:"The app isn't linked to a database yet",eSignupOff:"Sign-up is closed right now",eGen:"Something went wrong, try again",confirmSent:"We sent a confirmation link to your email. Open it, then sign in",expired:"Session ended, please sign in again",
 yes:"Yes",no:"Cancel",home:"Home",favs:"Saved",add:"Sell",msgs:"Chats",account:"Me",hello:"Hello",searchPh:"Search…",all:"All",allCities:"All cities",newest:"Newest",cheap:"Cheapest",expensive:"Priciest",ads:"Results",
 cars:"Cars",estate:"Property",devices:"Devices",furniture:"Furniture",animals:"Animals",fashion:"Fashion",services:"Services",other:"Other",
 noAds:"No ads here",noAdsSub:"Change the search or post the first ad",noFavs:"Nothing saved",noFavsSub:"Tap the heart on any ad",loading:"Loading…",slow:"Can't reach the server",
 sar:"SAR",onReq:"Offers",sold:"Sold",desc:"Description",comments:"Replies",noComments:"No replies yet",writeComment:"Reply…",call:"Call",whatsapp:"WhatsApp",chatSeller:"Message",ownAd:"This is your ad",
 markSold:"Mark sold",markAvail:"Available",del:"Delete",delQ:"Delete this ad for good?",deleted:"Ad deleted",
 newAd:"New ad",title:"Title",category:"Category",city:"City",price:"Price (empty = offers)",details:"Details",photos:"Photos (up to 3)",publish:"Publish",publishing:"Publishing…",published:"Your ad is live",eTitle:"Enter a title",eImg:"Can't read that image",
 myAds:"My ads",noMine:"You haven't posted yet",lang:"Language",look:"Appearance",auto:"Auto",light:"Light",dark:"Dark",glass:"Liquid glass",clear:"Clearer",tinted:"Tinted",logout:"Sign out",logoutQ:"Sign out now?",
 noConvs:"No messages yet",noConvsSub:"Message a seller from any ad",typeMsg:"Type a message…",you:"You",noMsgs:"Say hello",seen:"Seen",eSend:"Message not sent"}
};
const CITIES=[["riyadh","الرياض","Riyadh"],["jeddah","جدة","Jeddah"],["makkah","مكة المكرمة","Makkah"],["madinah","المدينة المنورة","Madinah"],["dammam","الدمام","Dammam"],["khobar","الخبر","Khobar"],["taif","الطائف","Taif"],["buraydah","بريدة","Buraydah"],["tabuk","تبوك","Tabuk"],["hail","حائل","Hail"],["abha","أبها","Abha"],["jazan","جازان","Jazan"],["najran","نجران","Najran"],["ahsa","الأحساء","Al Ahsa"]];

/* ================= icons ================= */
const P={
 home:'<path d="M3.5 10.5 12 3.8l8.5 6.7V19a1.8 1.8 0 0 1-1.8 1.8h-3.9v-6H9.2v6H5.3A1.8 1.8 0 0 1 3.5 19z"/>',
 heart:'<path d="M12 20.3S3.5 15.4 3.5 9.2A4.6 4.6 0 0 1 12 6.6a4.6 4.6 0 0 1 8.5 2.6c0 6.2-8.5 11.1-8.5 11.1z"/>',
 plus:'<path d="M12 5v14M5 12h14"/>', user:'<circle cx="12" cy="8" r="4"/><path d="M4.5 20.5c.8-4 3.8-6 7.5-6s6.700 2 7.500 6"/>',
 chat:'<path d="M5 4.500h14a2 2 0 0 1 2 2v8.500a2 2 0 0 1-2 2h-7l-4.500 3.500V17H5a2 2 0 0 1-2-2V6.500a2 2 0 0 1 2-2z"/>',
 search:'<circle cx="10.800" cy="10.800" r="6.300"/><path d="m15.600 15.600 4.400 4.400"/>',
 grid:'<rect x="4" y="4" width="7" height="7" rx="2"/><rect x="13" y="4" width="7" height="7" rx="2"/><rect x="4" y="13" width="7" height="7" rx="2"/><rect x="13" y="13" width="7" height="7" rx="2"/>',
 rows:'<rect x="4" y="5" width="16" height="6" rx="2"/><rect x="4" y="14" width="16" height="6" rx="2"/>',
 back:'<path d="m14.500 5-7 7 7 7"/>',
 cars:'<path d="M4 16v-4l2-5.200A1.500 1.500 0 0 1 7.400 6h9.200a1.500 1.500 0 0 1 1.400.8L20 12v4a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1zM4.500 12h15M6.500 17v2M17.500 17v2M7.500 14.500h.1M16.500 14.500h.1"/>',
 estate:'<path d="M4 20.500V5.500a1.500 1.500 0 0 1 1.500-1.500h7A1.500 1.500 0 0 1 14 5.500v15M14 10h4.500a1.500 1.500 0 0 1 1.500 1.500v9M2.500 20.500h19M7.500 8h3M7.500 12h3M7.500 16h3"/>',
 devices:'<rect x="6.500" y="2.800" width="11" height="18.400" rx="3"/><path d="M10.500 5.800h3"/>',
 furniture:'<path d="M5 11V8a2.500 2.500 0 0 1 2.500-2.500h9A2.500 2.500 0 0 1 19 8v3M3 12.500a2 2 0 0 1 4 0V14h10v-1.500a2 2 0 0 1 4 0V18H3zM5.500 18v2M18.500 18v2"/>',
 animals:'<circle cx="7" cy="9" r="1.800"/><circle cx="12" cy="6.500" r="1.800"/><circle cx="17" cy="9" r="1.800"/><path d="M12 11.500c-3 0-5.500 4-5.500 6 0 3 3.500 1.500 5.500 1.500s5.500 1.500 5.500-1.500c0-2-2.500-6-5.500-6z"/>',
 fashion:'<path d="m8.500 4-5 3 2 4 2-1v10h9V10l2 1 2-4-5-3c-.5 1.600-1.800 2.500-3.500 2.500S9 5.600 8.500 4z"/>',
 services:'<path d="M14.500 6.500a4.500 4.500 0 0 0-5.800 5.700L3.500 17.400a2.100 2.100 0 0 0 3 3l5.300-5.200a4.500 4.500 0 0 0 5.700-5.800l-3 3-3-.9-.9-3z"/>',
 other:'<path d="M12 3 4 7v10l8 4 8-4V7zM4 7l8 4 8-4M12 11v10"/>',
 all:'<path d="M12 3.500 14 10l6.500 2-6.500 2-2 6.500-2-6.500-6.500-2 6.500-2z"/>',
 bag:'<path d="M5 8h14l-1 11.500a1.500 1.500 0 0 1-1.500 1.300h-9A1.500 1.500 0 0 1 6 19.500zM8.800 10V7a3.200 3.200 0 0 1 6.400 0v3"/>',
 globe:'<circle cx="12" cy="12" r="8.500"/><path d="M3.500 12h17M12 3.500c5 5 5 12 0 17-5-5-5-12 0-17z"/>',
 moon:'<path d="M19.500 14.500A8 8 0 0 1 9.500 4.500a8 8 0 1 0 10 10z"/>',
 drop:'<path d="M12 3.500s6.500 7 6.500 11a6.500 6.500 0 0 1-13 0c0-4 6.500-11 6.500-11z"/>',
 camera:'<path d="M4 8.500h3L9 6h6l2 2.500h3V19H4z"/><circle cx="12" cy="13.500" r="3.500"/>',
 send:'<path d="M12 19V5M6 11l6-6 6 6"/>'
};
const svg=(n,fill)=>`<svg class="ic" viewBox="0 0 24 24" fill="${fill?'currentColor':'none'}" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[n]}</svg>`;
const CATS=Object.fromEntries(["all","cars","estate","devices","furniture","animals","fashion","services","other"].map(k=>[k,["var(--i1)","var(--i2)"]]));

/* ================= helpers ================= */
const $=s=>document.querySelector(s);
function h(tag,attrs,...kids){
  const e=document.createElement(tag);
  for(const k in attrs||{}){const v=attrs[k];if(v==null||v===false)continue;
    if(k==="html")e.innerHTML=v; /* only for our own icon markup */
    else if(k.startsWith("on"))e.addEventListener(k.slice(2),v);
    else e.setAttribute(k,v===true?"":v)}
  for(const c of kids.flat()){if(c!=null&&c!==false)e.append(c.nodeType?c:String(c))}
  return e;
}
const ls={get(k){try{return JSON.parse(localStorage.getItem("bayah."+k))}catch{return null}},set(k,v){try{localStorage.setItem("bayah."+k,JSON.stringify(v));return true}catch{return false}},del(k){try{localStorage.removeItem("bayah."+k)}catch{}}};
const latin=s=>String(s).replace(/[٠-٩]/g,d=>d.charCodeAt(0)-1632).replace(/[۰-۹]/g,d=>d.charCodeAt(0)-1776);
const cleanPhone=s=>latin(s).replace(/[^\d+]/g,"");
const phoneOk=p=>/^\+?\d{9,15}$/.test(p);
const catOf=a=>CATS[a.cat]&&a.cat!=="all"?a.cat:"other";
const vars=k=>`--c1:${CATS[k][0]};--c2:${CATS[k][1]}`;
const gicon=(name,key)=>h("span",{class:"gi",style:vars(key),html:svg(name)});
const initial=s=>[...String(s||"?").trim()][0]||"?";

const S={lang:ls.get("lang")||"ar",theme:ls.get("theme")||"auto",glass:ls.get("glass")??50,layout:ls.get("layout")||"rows",
  ads:[],loaded:false,slow:false,favs:[],convs:[],convsLoaded:false,unread:{},msgs:[],sending:0,chat:null,
  tab:"home",cat:"all",city:"",sort:"newest",q:"",open:null,authMode:ls.get("had")?"in":"up",entered:false};
const t=k=>T[S.lang][k]??k;
const cityName=id=>{const c=CITIES.find(x=>x[0]===id);return c?c[S.lang==="ar"?1:2]:""};
function ago(ts){
  const s=(ts-Date.now())/1000,rtf=new Intl.RelativeTimeFormat(S.lang==="ar"?"ar-u-nu-latn":"en",{numeric:"auto"});
  for(const [u,n] of [["year",31536000],["month",2592000],["day",86400],["hour",3600],["minute",60]]) if(Math.abs(s)>=n) return rtf.format(Math.round(s/n),u);
  return rtf.format(0,"minute");
}
const money=a=>a.price>0?`${a.price.toLocaleString("en-US")} ${t("sar")}`:t("onReq");

let toastT;
function toast(m){const e=$("#toast");e.textContent=m;e.classList.add("on");clearTimeout(toastT);toastT=setTimeout(()=>e.classList.remove("on"),2600)}
function ask(text){return new Promise(res=>{
  const d=$("#dialog");$("#dText").textContent=text;$("#dYes").textContent=t("yes");$("#dNo").textContent=t("no");d.classList.add("on");
  const end=v=>{d.classList.remove("on");res(v)};$("#dYes").onclick=()=>end(true);$("#dNo").onclick=()=>end(false);
})}

/* ================= server (Supabase REST) ================= */
const CFG=window.BAYAH||{};
const BASE=String(CFG.url||"").replace(/\/+$/,""),KEY=String(CFG.key||"");
const configured=/^https?:\/\/[^\s/]+/.test(BASE)&&KEY.length>20;
class ApiError extends Error{constructor(status,code,msg){super(msg||code);this.status=status;this.code=code}}
let sess=ls.get("sess");
if(!sess||!sess.user||!sess.at)sess=null;
const saveSess=s=>{sess=s;s?ls.set("sess",s):ls.del("sess")};
const me=()=>sess?sess.user.id:null;
function sessFrom(j,prev){
  if(!j||!j.access_token)return null;
  const u=j.user||{},m=u.user_metadata||{},p=(prev&&prev.user)||{};
  return {at:j.access_token,rt:j.refresh_token,exp:Date.now()+(j.expires_in||3600)*1000,
    user:{id:u.id||p.id,email:u.email||p.email||"",name:m.name??p.name??"",phone:m.phone??p.phone??""}};
}
async function raw(path,{method="GET",body,headers={},token,timeout=20000}={}){
  const ctl=new AbortController(),tm=setTimeout(()=>ctl.abort(),timeout),isBlob=body instanceof Blob;
  const bearer=token||(KEY.startsWith("eyJ")?KEY:null);
  try{
    const r=await fetch(BASE+path,{method,signal:ctl.signal,
      headers:{apikey:KEY,...(bearer?{Authorization:"Bearer "+bearer}:{}),...(body!==undefined&&!isBlob?{"Content-Type":"application/json"}:{}),...headers},
      body:body===undefined?undefined:isBlob?body:JSON.stringify(body)});
    const txt=await r.text();let j=null;try{j=txt?JSON.parse(txt):null}catch{}
    if(!r.ok)throw new ApiError(r.status,(j&&(j.error_code||j.code||(typeof j.error==="string"&&j.error)))||"http_"+r.status,(j&&(j.msg||j.message||j.error_description))||"");
    return j;
  }catch(e){if(e instanceof ApiError)throw e;throw new ApiError(0,"network",String(e&&e.message))}
  finally{clearTimeout(tm)}
}
let refreshing=null;
function ensureToken(){
  if(!sess)return Promise.reject(new ApiError(401,"no_session"));
  if(sess.exp-Date.now()>60000)return Promise.resolve(sess.at);
  if(!refreshing)refreshing=(async()=>{
    try{const j=await raw("/auth/v1/token?grant_type=refresh_token",{method:"POST",body:{refresh_token:sess.rt}});
      saveSess(sessFrom(j,sess)||sess);return sess.at}
    catch(e){if(e.status>=400&&e.status<500)signedOut("expired");throw e}
    finally{refreshing=null}})();
  return refreshing;
}
async function api(path,opts={}){
  const tok=await ensureToken();
  try{return await raw(path,{...opts,token:tok})}
  catch(e){
    if(e.status===401&&sess){sess.exp=0;const tk=await ensureToken();return raw(path,{...opts,token:tk})}
    throw e;
  }
}
const rest=(p,o)=>api("/rest/v1/"+p,o);
const encPath=p=>p.split("/").map(encodeURIComponent).join("/");
const imgUrl=p=>`${BASE}/storage/v1/object/public/ads/${encPath(p)}`;
const uuid=()=>crypto.randomUUID?crypto.randomUUID():"xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g,c=>{const r=Math.random()*16|0;return(c==="x"?r:(r&3|8)).toString(16)});
const toAd=r=>({id:r.id,uid:r.user_id,seller:r.seller,title:r.title,cat:r.cat,city:r.city,price:Number(r.price)||0,desc:r.descr||"",phone:r.phone,
  paths:Array.isArray(r.imgs)?r.imgs:[],imgs:(Array.isArray(r.imgs)?r.imgs:[]).map(imgUrl),sold:!!r.sold,created:Date.parse(r.created_at)||Date.now()});
const Data={
  async ads(){return (await rest("ads?select=*&order=created_at.desc&limit=300")).map(toAd)},
  async addAd(a){const r=await rest("ads",{method:"POST",headers:{Prefer:"return=representation"},body:a});return toAd(r[0])},
  setSold:(id,sold)=>rest(`ads?id=eq.${encodeURIComponent(id)}`,{method:"PATCH",body:{sold}}),
  async deleteAd(ad){await rest(`ads?id=eq.${encodeURIComponent(ad.id)}`,{method:"DELETE"});ad.paths.forEach(p=>Data.rmImg(p))},
  async upload(blob){const path=`${me()}/${uuid()}.jpg`;await api("/storage/v1/object/ads/"+encPath(path),{method:"POST",body:blob,headers:{"Content-Type":"image/jpeg"},timeout:60000});return path},
  rmImg:p=>api("/storage/v1/object/ads/"+encPath(p),{method:"DELETE"}).catch(()=>{}),
  async favs(){return (await rest("favorites?select=ad_id&limit=1000")).map(x=>x.ad_id)},
  addFav:id=>rest("favorites",{method:"POST",body:{ad_id:id},headers:{Prefer:"resolution=ignore-duplicates"}}),
  delFav:id=>rest(`favorites?ad_id=eq.${encodeURIComponent(id)}`,{method:"DELETE"}),
  comments:ad=>rest(`comments?select=*&ad_id=eq.${encodeURIComponent(ad)}&order=created_at.asc&limit=200`),
  addComment:(ad,body)=>rest("comments",{method:"POST",body:{ad_id:ad,name:sess.user.name||"?",body}}),
  convs:()=>rest("conversations?select=*&order=updated_at.desc&limit=100"),
  conv:async id=>(await rest(`conversations?select=*&id=eq.${encodeURIComponent(id)}`))[0],
  async unread(){const r=await rest(`messages?select=conv_id&read_at=is.null&sender_id=neq.${me()}&limit=1000`);const m={};for(const x of r)m[x.conv_id]=(m[x.conv_id]||0)+1;return m},
  messages:id=>rest(`messages?select=*&conv_id=eq.${encodeURIComponent(id)}&order=created_at.asc&limit=500`),
  send:(id,body)=>rest("messages",{method:"POST",headers:{Prefer:"return=representation"},body:{conv_id:id,body}}),
  markRead:id=>rest(`messages?conv_id=eq.${encodeURIComponent(id)}&read_at=is.null&sender_id=neq.${me()}`,{method:"PATCH",body:{read_at:new Date().toISOString()}}),
  startConv:ad=>rest("rpc/start_conversation",{method:"POST",body:{p_ad:ad}})
};
const netErr=e=>e&&e.code==="network";

/* ================= loaders & polling ================= */
const seen=new Set();let adsSig="";
async function loadAds(){
  try{
    const ads=await Data.ads(),sig=ads.map(a=>a.id+(a.sold?1:0)+a.title).join("|");
    S.slow=false;const first=!S.loaded;S.loaded=true;
    if(sig!==adsSig||first){adsSig=sig;S.ads=ads;refresh()}
  }catch(e){if(!sess)return;S.loaded=true;if(!S.ads.length){S.slow=true;refresh()}}
}
async function loadFavs(){try{S.favs=await Data.favs();refresh()}catch{}}
async function loadConvs(){try{S.convs=await Data.convs();S.convsLoaded=true;if(S.tab==="msgs")renderMsgs()}catch{S.convsLoaded=true;if(S.tab==="msgs")renderMsgs()}}
async function loadUnread(){try{S.unread=await Data.unread();updateBadge()}catch{}}
function updateBadge(){
  const n=Object.values(S.unread).reduce((a,b)=>a+b,0),b=$("#bdg");if(!b)return;
  b.textContent=n>99?"99+":String(n);b.classList.toggle("on",n>0);
}
let tick=0,pollT=null,pollBusy=false;
async function pollOnce(){
  if(pollBusy||!sess||!S.entered||document.hidden)return;
  pollBusy=true;tick++;
  try{
    const jobs=[loadUnread()];
    if(S.tab==="msgs")jobs.push(loadConvs());
    if(S.chat)jobs.push(loadChat());
    if(S.open)jobs.push(loadComments());
    if(tick%4===0)jobs.push(loadAds());
    await Promise.allSettled(jobs);
  }finally{pollBusy=false}
}
document.addEventListener("visibilitychange",()=>{if(!document.hidden)pollOnce()});
const loadAll=()=>{loadAds();loadFavs();loadUnread();loadConvs()};

/* ================= auth ================= */
let busy=false;
/* ---- email code step: used only when the server asks for confirmation ---- */
let codeWait=0,codeTick=0;
function againLabel(){
  const b=$("#codeAgain");b.disabled=codeWait>0||busy;b.textContent=t("codeAgain")+(codeWait>0?` (${codeWait})`:"");
}
function cooldown(){
  clearInterval(codeTick);codeWait=60;againLabel();
  codeTick=setInterval(()=>{codeWait--;againLabel();if(codeWait<=0)clearInterval(codeTick)},1000);
}
function showCode(email){
  const on=!!email;ls.set("pending",email||"");
  $("#codeForm").hidden=!on;$("#authForm").hidden=on;$("#authSeg").hidden=on;
  $("#codeEmail").textContent=email||"";$("#aCode").value="";$("#codeErr").textContent="";againLabel();
}
async function resendCode(){
  const email=$("#codeEmail").textContent;
  cooldown();
  try{await raw("/auth/v1/resend",{method:"POST",body:{type:"signup",email}});$("#codeErr").textContent=t("codeResent")}
  catch(x){$("#codeErr").textContent=t(authError(x))}
}
$("#codeAgain").addEventListener("click",resendCode);
$("#codeBack").addEventListener("click",()=>showCode(null));
$("#codeForm").addEventListener("submit",async e=>{
  e.preventDefault();if(busy)return;
  const code=latin($("#aCode").value).replace(/\D/g,""),email=$("#codeEmail").textContent;
  if(code.length<6){$("#codeErr").textContent=t("eCode");return}
  busy=true;$("#codeGo").disabled=true;$("#codeErr").textContent="";
  try{
    const s=sessFrom(await raw("/auth/v1/verify",{method:"POST",body:{type:"signup",email,token:code}}));
    if(!s)throw new ApiError(403,"otp_expired");
    saveSess(s);showCode(null);enter();
  }catch(x){$("#codeErr").textContent=t(netErr(x)?"eNet":x.status===429?"eRate":"eCode")}
  busy=false;$("#codeGo").disabled=false;
});
function setAuthMode(m){
  S.authMode=m;$("#authSeg b").style.insetInlineStart=m==="in"?"4px":"50%";
  $("#nameField").hidden=m==="in";$("#phoneField").hidden=m==="in";
  $("#aPass").autocomplete=m==="in"?"current-password":"new-password";
  $("#authGo").textContent=t(m==="in"?"enter":"create");$("#authGo").disabled=!configured||busy;
  $("#authErr").textContent=configured?"":t("eCfg");
}
$("#authSeg").addEventListener("click",e=>{const b=e.target.closest("button");if(b)setAuthMode(b.dataset.m)});
function authError(e){
  const c=String(e.code||""),m=String(e.message||"").toLowerCase();
  if(netErr(e))return"eNet";
  if(c==="invalid_credentials"||m.includes("invalid login"))return"eWrong";
  if(c==="user_already_exists"||c==="email_exists"||m.includes("already registered"))return"eExists";
  if(c==="weak_password")return"ePass";
  if(c==="email_address_invalid"||c==="validation_failed")return"eEmail";
  if(c.includes("rate_limit")||e.status===429)return"eRate";
  if(c==="signup_disabled")return"eSignupOff";
  return"eGen";
}
$("#authForm").addEventListener("submit",async e=>{
  e.preventDefault();if(busy||!configured)return;
  const err=k=>$("#authErr").textContent=t(k),up=S.authMode==="up";
  const name=$("#aName").value.trim(),email=latin($("#aEmail").value).trim().toLowerCase(),phone=cleanPhone($("#aPhone").value),pass=$("#aPass").value;
  if(up&&name.length<2)return err("eName");
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email))return err("eEmail");
  if(up&&!phoneOk(phone))return err("ePhone");
  if(pass.length<6)return err("ePass");
  busy=true;$("#authGo").disabled=true;$("#authGo").textContent=t("working");$("#authErr").textContent="";
  try{
    const j=up?await raw("/auth/v1/signup",{method:"POST",body:{email,password:pass,data:{name,phone}}})
              :await raw("/auth/v1/token?grant_type=password",{method:"POST",body:{email,password:pass}});
    const s=sessFrom(j);
    if(s){saveSess(s);enter()}
    else if(Array.isArray(j?.identities)&&!j.identities.length)err("eExists");
    else{showCode(email);cooldown()}
  }catch(x){
    if(x.code==="email_not_confirmed"){showCode(email);resendCode()}else err(authError(x));
  }
  busy=false;$("#authGo").disabled=!configured;$("#authGo").textContent=t(up?"create":"enter");
});
function enter(){
  S.entered=true;ls.set("had",1);document.activeElement?.blur();$("#aPass").value="";
  $("#auth").classList.add("gone");$("#app").classList.add("on");
  buildTabs();buildFilters();refresh();moveLens();loadAll();
  clearInterval(pollT);pollT=setInterval(pollOnce,5000);
}
function signedOut(reason){
  clearInterval(pollT);saveSess(null);S.entered=false;
  Object.assign(S,{ads:[],favs:[],convs:[],convsLoaded:false,unread:{},msgs:[],loaded:false,slow:false,sending:0,q:"",cat:"all",city:"",sort:"newest"});
  adsSig="";seen.clear();$("#q").value="";
  closeSheet();closeChat();closeDetail();
  document.querySelectorAll(".view").forEach(v=>v.classList.toggle("on",v.id==="v-home"));S.tab="home";
  $("#app").classList.remove("on");$("#auth").classList.remove("gone");
  buildTabs();buildFilters();showCode(null);setAuthMode("in");if(reason)$("#authErr").textContent=t(reason);
}
async function logout(){
  if(!await ask(t("logoutQ")))return;
  try{await api("/auth/v1/logout",{method:"POST"})}catch{}
  signedOut();
}

/* ================= tabs ================= */
const TABS=[["home","home","home"],["favs","heart","favs"],["add","plus","add"],["msgs","chat","msgs"],["me","user","account"]];
const VIEWS=["home","favs","msgs","me"];
function buildTabs(){
  const nav=$("#tabs");nav.querySelectorAll("button").forEach(b=>b.remove());
  for(const [id,ic,label] of TABS){
    const b=h("button",{class:"press","data-tab":id,"aria-selected":S.tab===id,onclick:()=>id==="add"?openAdd():go(id)},h("span",{html:svg(ic)}),h("span",{},t(label)));
    if(id==="msgs")b.append(h("i",{class:"bdg",id:"bdg"}));
    nav.append(b);
  }
  updateBadge();
}
let lensT;
function moveLens(){
  const i=TABS.findIndex(x=>x[0]===S.tab),l=$("#lens");
  l.style.insetInlineStart=`calc(5px + ${i} * (100% - 10px) / ${TABS.length})`;
  l.classList.add("stretch");clearTimeout(lensT);lensT=setTimeout(()=>l.classList.remove("stretch"),220);
  document.querySelectorAll("#tabs button").forEach(b=>b.setAttribute("aria-selected",b.dataset.tab===S.tab));
}
function go(tab){
  if(tab===S.tab){$("#v-"+tab).scrollTo({top:0,behavior:"smooth"});if(tab==="home")loadAds();if(tab==="msgs")loadConvs();return}
  const dir=(VIEWS.indexOf(tab)>VIEWS.indexOf(S.tab)?1:-1)*(S.lang==="ar"?-1:1);
  const old=$("#v-"+S.tab),nw=$("#v-"+tab);
  old.style.setProperty("--from",-dir);nw.style.setProperty("--from",dir);
  old.classList.remove("on");nw.classList.add("on");S.tab=tab;moveLens();refresh();
  if(tab==="msgs")loadConvs();if(tab==="home")loadAds();
}

/* ================= lists ================= */
const fadeImg=attrs=>h("img",{...attrs,class:"fade",onload:e=>e.target.classList.add("ld")});
/* drop the entrance class once it has played, so moving the node later never replays it */
const once=n=>{n.addEventListener("animationend",e=>{if(e.target===n)n.classList.remove("in")});return n};
const GLIDE="cubic-bezier(.32,.72,0,1)";
function adCard(a,i){
  const k=catOf(a),img=a.imgs[0];
  const thumb=h("div",{class:"thumb",style:vars(k)},img?fadeImg({src:img,alt:"",loading:"lazy"}):gicon(k,k));
  const fresh=!seen.has(a.id);seen.add(a.id);
  return once(h("button",{class:"ad glass press"+(fresh?" in":""),style:`--i:${Math.min(i,8)}`,"data-id":a.id,onclick:()=>openDetail(a.id,thumb)},
    thumb,
    h("div",{class:"info"},
      h("h3",{dir:"auto"},a.title),
      h("div",{class:"meta"},h("span",{},cityName(a.city)),h("span",{},ago(a.created)),h("span",{},a.seller||"")),
      h("div",{class:"price"},money(a),a.sold?h("span",{class:"tag sold"},t("sold")):null))));
}
const emptyBox=(ic,title,sub)=>h("div",{class:"empty glass"},gicon(ic,"all"),h("b",{},title),sub?h("span",{class:"note"},sub):null);
/* Reuses the cards already on screen and glides them to their new places (sort, filter, new ad, grid/rows). */
function fill(el,list,empty,card=adCard){
  const old=new Map([...el.children].filter(n=>n.dataset.k).map(n=>[n.dataset.k,n]));
  const from=new Map([...old].map(([k,n])=>[k,n.getBoundingClientRect()]));
  el.className="list"+(S.layout==="grid"&&list.length&&card===adCard?" grid":"");
  if(!list.length){el.replaceChildren(empty);return}
  const nodes=list.map((x,i)=>{
    const k=String(x.id),sig=card===adCard?[S.lang,x.title,x.price,x.sold,x.city,x.seller,x.imgs[0],ago(x.created)].join("|")
      :[S.lang,x.last_text,x.ad_title,x.buyer_name,x.seller_name,S.unread[x.id]||0,ago(Date.parse(x.updated_at))].join("|");
    let n=old.get(k);
    if(!n||n.dataset.sig!==sig){n=card(x,i);n.dataset.k=k;n.dataset.sig=sig}
    return n;
  });
  if(nodes.length!==el.children.length||nodes.some((n,i)=>el.children[i]!==n))el.replaceChildren(...nodes);
  if(matchMedia("(prefers-reduced-motion:reduce)").matches)return;
  for(const n of nodes){
    const a=from.get(n.dataset.k);if(!a||!a.width)continue;
    const b=n.getBoundingClientRect(),dx=a.left-b.left,dy=a.top-b.top;
    if((Math.abs(dx)>1||Math.abs(dy)>1)&&b.top<innerHeight+200)n.animate([{transform:`translate(${dx}px,${dy}px)`},{transform:"none"}],{duration:460,easing:GLIDE});
  }
}
function filtered(){
  const q=latin(S.q.trim().toLowerCase());
  let r=S.ads.filter(a=>(S.cat==="all"||catOf(a)===S.cat)&&(!S.city||a.city===S.city)&&(!q||latin(`${a.title} ${a.desc}`.toLowerCase()).includes(q)));
  const p=a=>a.price>0?a.price:null;
  if(S.sort!=="newest")r=[...r].sort((a,b)=>p(a)==null?1:p(b)==null?-1:S.sort==="cheap"?p(a)-p(b):p(b)-p(a));
  return r;
}
function renderHome(){
  const r=filtered();
  fill($("#homeList"),r,!S.loaded?emptyBox("bag",t("loading")):S.slow?emptyBox("globe",t("slow")):emptyBox("search",t("noAds"),t("noAdsSub")));
  $("#count").textContent=S.loaded?`${t("ads")}: ${r.length}`:"";
  $("#hello").textContent=sess?`${t("hello")} ${sess.user.name}`:"";
}
function buildFilters(){
  $("#cats").replaceChildren(...Object.keys(CATS).map(k=>h("button",{class:"cat press","aria-pressed":S.cat===k,onclick:e=>{S.cat=k;seen.clear();document.querySelectorAll(".cat").forEach(c=>c.setAttribute("aria-pressed",c===e.currentTarget));renderHome()}},gicon(k,k),t(k))));
  $("#cityF").replaceChildren(h("option",{value:""},t("allCities")),...CITIES.map(c=>h("option",{value:c[0]},cityName(c[0]))));$("#cityF").value=S.city;
  $("#sortF").replaceChildren(...["newest","cheap","expensive"].map(k=>h("option",{value:k},t(k))));$("#sortF").value=S.sort;
  $("#layoutBtn").innerHTML=svg(S.layout==="rows"?"grid":"rows");
}
$("#q").addEventListener("input",e=>{S.q=e.target.value;renderHome()});
$("#cityF").addEventListener("change",e=>{S.city=e.target.value;seen.clear();renderHome()});
$("#sortF").addEventListener("change",e=>{S.sort=e.target.value;seen.clear();renderHome()});
$("#layoutBtn").addEventListener("click",()=>{S.layout=S.layout==="rows"?"grid":"rows";ls.set("layout",S.layout);seen.clear();buildFilters();renderHome()});

/* ================= messages list ================= */
function convCard(c,i){
  const mineBuyer=c.buyer_id===me(),other=(mineBuyer?c.seller_name:c.buyer_name)||"?",n=S.unread[c.id]||0;
  const last=c.last_text?(c.last_sender===me()?`${t("you")}: `:"")+c.last_text:"";
  return h("button",{class:"conv glass press",style:`--i:${Math.min(i,8)}`,onclick:()=>openChat(c.id)},
    h("div",{class:"avatar"},initial(other)),
    h("div",{class:"t"},h("b",{dir:"auto"},other),h("span",{class:"note",dir:"auto"},c.ad_title),h("span",{dir:"auto",style:n?"font-weight:700":""},last)),
    h("div",{class:"side"},h("span",{},ago(Date.parse(c.updated_at))),n?h("span",{class:"un"},n>99?"99+":n):null));
}
function renderMsgs(){
  fill($("#msgList"),S.convs,S.convsLoaded?emptyBox("chat",t("noConvs"),t("noConvsSub")):emptyBox("chat",t("loading")),convCard);
}

/* ================= account ================= */
function segment(options,value,onPick){
  const n=options.length,thumb=h("b",{style:`width:calc((100% - 8px)/${n})`});
  const pos=i=>thumb.style.insetInlineStart=`calc(4px + ${i} * (100% - 8px) / ${n})`;
  pos(options.findIndex(o=>o[0]===value));
  return h("div",{class:"seg"},thumb,options.map((o,i)=>h("button",{type:"button",onclick:()=>{pos(i);setTimeout(()=>onPick(o[0]),260)}},o[1])));
}
const label=(ic,key,text)=>h("div",{class:"lbl"},gicon(ic,key),text);
function renderMe(){
  if(!sess)return;
  const u=sess.user,mine=S.ads.filter(x=>x.uid===me());
  const list=h("div",{class:"list"});fill(list,mine,emptyBox("bag",t("noMine")));
  const range=h("input",{type:"range",min:0,max:100,"aria-label":t("glass"),oninput:e=>{S.glass=+e.target.value;applyLook();ls.set("glass",S.glass)}});range.value=S.glass;
  $("#meBody").replaceChildren(
    h("div",{class:"set glass"},h("div",{class:"row"},h("div",{class:"avatar"},initial(u.name)),h("div",{style:"min-width:0"},h("b",{dir:"auto"},u.name),h("div",{class:"note",dir:"ltr",style:"overflow-wrap:anywhere"},u.email),u.phone?h("div",{class:"note",dir:"ltr"},u.phone):null))),
    h("div",{class:"set glass"},
      h("div",{},label("globe","cars",t("lang")),segment([["ar","العربية"],["en","English"]],S.lang,setLang)),
      h("div",{},label("moon","devices",t("look")),segment([["auto",t("auto")],["light",t("light")],["dark",t("dark")]],S.theme,v=>{S.theme=v;ls.set("theme",v);applyLook()})),
      h("div",{},label("drop","services",t("glass")),range,h("div",{class:"row note",style:"justify-content:space-between"},h("span",{},t("clear")),h("span",{},t("tinted"))))),
    h("h4",{style:"margin:18px 6px 10px"},`${t("myAds")} (${mine.length})`),list,
    h("button",{class:"btn block glass press",style:"margin-top:16px;color:var(--danger)",onclick:logout},t("logout")));
}
function refresh(){
  if(S.tab==="home")renderHome();
  else if(S.tab==="favs")fill($("#favList"),S.ads.filter(a=>S.favs.includes(a.id)),emptyBox("heart",t("noFavs"),t("noFavsSub")));
  else if(S.tab==="msgs")renderMsgs();
  else if(document.activeElement?.type!=="range")renderMe();
  if(S.open)updateDetail();
}

/* ================= swipe back ================= */
function swipeBack(sel,close){
  const d=$(sel),app=$("#app");let x0=null,y0=0,dx=0,v=0,lastX=0,lastT=0,active=false;
  const reset=()=>{d.classList.remove("drag");app.style.transition=app.style.transform=app.style.opacity=""};
  d.addEventListener("touchstart",e=>{
    const slides=e.target.closest(".slides");
    x0=e.touches.length>1||e.target.closest("input,textarea")||(slides&&slides.children.length>1)?null:e.touches[0].clientX;
    y0=e.touches[0].clientY;dx=v=0;active=false;lastX=x0;lastT=e.timeStamp;
  },{passive:true});
  d.addEventListener("touchmove",e=>{
    if(x0==null)return;
    const sign=S.lang==="ar"?-1:1,x=e.touches[0].clientX,mx=(x-x0)*sign,my=Math.abs(e.touches[0].clientY-y0);
    if(!active){
      if(Math.abs(mx)<10&&my<10)return;
      if(mx<=0||mx<my*1.4){x0=null;return}
      active=true;d.classList.add("drag");
    }
    dx=Math.max(0,mx);
    const dt=e.timeStamp-lastT;if(dt>0)v=(x-lastX)*sign/dt;lastX=x;lastT=e.timeStamp;
    d.style.transform=`translate3d(${sign*dx}px,0,0)`;
    if(!(sel==="#chat"&&S.open)){
      const p=Math.min(1,dx/innerWidth);
      app.style.transition="none";app.style.transform=`translate3d(${-sign*26*(1-p)}%,0,0)`;app.style.opacity=.5+.5*p;
    }
  },{passive:true});
  const end=e=>{
    if(x0==null)return;x0=null;if(!active)return;
    reset();
    const flick=v>.45&&e.timeStamp-lastT<100;
    if(e.type==="touchend"&&(dx>innerWidth*.34||(flick&&dx>30)))close();else d.style.transform="";
  };
  d.addEventListener("touchend",end);d.addEventListener("touchcancel",end);
}

/* ================= ad detail ================= */
let dEls=null;
function transition(fn){
  if(document.startViewTransition&&!matchMedia("(prefers-reduced-motion:reduce)").matches)return document.startViewTransition(fn);
  fn();return null;
}
function openDetail(id,thumb){
  const a=S.ads.find(x=>x.id===id);if(!a)return;
  S.open=id;const d=$("#detail"),k=catOf(a),imgs=a.imgs;
  const dots=h("div",{class:"dots"},imgs.length>1?imgs.map((_,i)=>h("i",{class:i?"":"on"})):null);
  const slides=h("div",{class:"slides",dir:"ltr",onscroll:e=>{const i=Math.round(e.target.scrollLeft/e.target.clientWidth);[...dots.children].forEach((x,j)=>x.classList.toggle("on",i===j))}},
    imgs.length?imgs.map(s=>h("div",{},fadeImg({src:s,alt:""}))):h("div",{},gicon(k,k)));
  const hero=h("div",{class:"hero glass"},slides,dots);
  const fav=h("button",{class:"round glass press",onclick:()=>toggleFav(id),"aria-label":t("favs")});
  const owner=h("div",{}),cms=h("div",{}),contact=h("div",{class:"contact glass"});
  const input=h("input",{maxlength:300,placeholder:t("writeComment"),dir:"auto"});
  const form=h("form",{class:"cmform",onsubmit:async e=>{e.preventDefault();const v=input.value.trim();if(!v)return;input.value="";
    try{await Data.addComment(id,v);loadComments()}catch(x){input.value=v;toast(t(netErr(x)?"eNet":"eGen"))}}},
    input,h("button",{class:"round btn primary press",style:"min-height:44px;padding:0","aria-label":"send",html:svg("send")}));
  const scroll=h("div",{class:"dscroll"},h("div",{class:"wrap"},hero,
    h("div",{class:"box glass"},h("h1",{dir:"auto"},a.title),h("div",{class:"price",style:"font-size:1.35rem;margin:8px 0"},money(a)),
      h("div",{class:"meta"},h("span",{},t(k)),h("span",{},cityName(a.city)),h("span",{},ago(a.created)))),
    h("div",{class:"box glass row"},h("div",{class:"avatar"},initial(a.seller)),h("b",{dir:"auto"},a.seller||"")),
    a.desc?h("div",{class:"box glass"},h("h4",{},t("desc")),h("p",{class:"pre",dir:"auto"},a.desc)):null,
    owner,
    h("div",{class:"box glass"},h("h4",{},t("comments")),cms,form)));
  const back=h("button",{class:"round glass press",onclick:closeDetail,"aria-label":"back",html:svg("back")});
  if(S.lang==="ar")back.firstChild.style.transform="scaleX(-1)";
  d.replaceChildren(h("div",{class:"dglow",style:vars(k)}),scroll,h("div",{class:"dbar"},back,h("div",{},fav)),contact);
  d.style.cssText=vars(k);
  dEls={fav,owner,contact,hero,cms,sig:"",csig:null};
  const show=()=>{d.classList.add("on");d.setAttribute("aria-hidden","false");$("#tabs").classList.add("hide");updateDetail()};
  if(thumb&&document.startViewTransition&&imgs.length){
    thumb.style.viewTransitionName="hero";d.classList.add("drag");
    const v=transition(()=>{thumb.style.viewTransitionName="";hero.style.viewTransitionName="hero";show()});
    const done=()=>{hero.style.viewTransitionName="";d.classList.remove("drag")};v?v.finished.finally(done):done();
  }else requestAnimationFrame(show);
  loadComments();
}
async function loadComments(){
  const id=S.open;if(!id||!dEls)return;
  try{
    const list=await Data.comments(id);if(S.open!==id||!dEls)return;
    const sig=list.map(c=>c.id).join();if(sig===dEls.csig)return;dEls.csig=sig;
    dEls.cms.replaceChildren(...(list.length?list.map(c=>h("div",{class:"cm"},h("div",{class:"meta"},h("b",{},c.name),h("span",{},ago(Date.parse(c.created_at)))),h("p",{class:"pre",dir:"auto"},c.body))):[h("p",{class:"note"},t("noComments"))]));
  }catch{}
}
function updateDetail(){
  const a=S.ads.find(x=>x.id===S.open);if(!a){closeDetail();return}
  const on=S.favs.includes(a.id);dEls.fav.innerHTML=svg("heart",on);dEls.fav.style.color=on?"var(--danger)":"";
  const sig=`${a.sold}|${a.phone}`;if(sig===dEls.sig)return;dEls.sig=sig;
  const mine=a.uid===me();
  dEls.owner.replaceChildren();dEls.contact.replaceChildren();
  if(mine){
    dEls.contact.style.display="none";
    dEls.owner.append(h("div",{class:"box glass two"},
      h("button",{class:"btn soft press",onclick:async()=>{try{await Data.setSold(a.id,!a.sold);a.sold=!a.sold;await loadAds();refresh()}catch(e){toast(t(netErr(e)?"eNet":"eGen"))}}},t(a.sold?"markAvail":"markSold")),
      h("button",{class:"btn soft press",style:"color:var(--danger)",onclick:async()=>{if(!await ask(t("delQ")))return;try{await Data.deleteAd(a);S.ads=S.ads.filter(x=>x.id!==a.id);adsSig="";closeDetail();refresh();toast(t("deleted"))}catch(e){toast(t(netErr(e)?"eNet":"eGen"))}}},t("del"))));
    return;
  }
  dEls.contact.style.display="";
  const ph=cleanPhone(a.phone||""),intl=ph.replace(/^\+/,"").replace(/^00/,"").replace(/^05/,"9665");
  const msg=h("button",{class:"btn primary press",onclick:async()=>{
    msg.disabled=true;
    try{const id=await Data.startConv(a.id);await loadConvs();openChat(id)}catch(e){toast(t(netErr(e)?"eNet":"eGen"))}
    msg.disabled=false}},t("chatSeller"));
  dEls.contact.append(msg,
    h("a",{class:"btn soft press",href:"tel:"+ph},t("call")),
    h("a",{class:"btn wa press",href:"https://wa.me/"+intl,target:"_blank",rel:"noopener"},t("whatsapp")));
}
function closeDetail(){
  const d=$("#detail");if(!S.open)return;S.open=null;dEls=null;
  d.style.transform="";d.classList.remove("drag","on");d.setAttribute("aria-hidden","true");if(!S.chat)$("#tabs").classList.remove("hide");
}
swipeBack("#detail",()=>closeDetail());
async function toggleFav(id){
  const had=S.favs.includes(id);
  S.favs=had?S.favs.filter(x=>x!==id):[...S.favs,id];refresh();
  try{await(had?Data.delFav(id):Data.addFav(id))}
  catch(e){S.favs=had?[...S.favs,id]:S.favs.filter(x=>x!==id);refresh();toast(t(netErr(e)?"eNet":"eGen"))}
}

/* ================= private chat ================= */
let cEls=null;
function setChatMeta(c){
  if(!cEls)return;
  const other=c?((c.buyer_id===me()?c.seller_name:c.buyer_name)||"?"):"…";
  cEls.title.textContent=other;cEls.sub.textContent=c?c.ad_title:"";
}
async function openChat(id){
  S.chat=id;S.msgs=[];const el=$("#chat");
  const title=h("b",{dir:"auto"}),sub=h("span",{class:"note",dir:"auto"});
  const back=h("button",{class:"round glass press",onclick:closeChat,"aria-label":"back",html:svg("back")});
  if(S.lang==="ar")back.firstChild.style.transform="scaleX(-1)";
  const list=h("div",{class:"msgs"});
  const scroll=h("div",{class:"dscroll cscroll"},h("div",{class:"wrap"},list));
  const input=h("input",{maxlength:1000,placeholder:t("typeMsg"),dir:"auto",enterkeyhint:"send",autocomplete:"off"});
  const form=h("form",{class:"chatbar glass",onsubmit:e=>{e.preventDefault();sendMsg()}},input,
    h("button",{class:"round btn primary press",style:"padding:0;min-height:44px","aria-label":"send",html:svg("send")}));
  el.replaceChildren(h("div",{class:"dglow",style:vars("all")}),scroll,h("div",{class:"cbar glass"},back,h("div",{class:"ct"},title,sub)),form);
  cEls={title,sub,list,scroll,input,sig:null};
  const c=S.convs.find(x=>x.id===id);setChatMeta(c);
  el.classList.add("on");el.setAttribute("aria-hidden","false");$("#tabs").classList.add("hide");
  if(!c)Data.conv(id).then(r=>{if(r&&S.chat===id){S.convs=[r,...S.convs.filter(x=>x.id!==id)];setChatMeta(r)}}).catch(()=>{});
  loadChat();
}
async function loadChat(){
  const id=S.chat;if(!id||S.sending||!cEls)return;
  try{
    const rows=await Data.messages(id);if(S.chat!==id||S.sending)return;
    S.msgs=rows;renderChat();
    if(rows.some(m=>m.sender_id!==me()&&!m.read_at)){
      Data.markRead(id).then(()=>{S.unread[id]=0;updateBadge()}).catch(()=>{});
    }
  }catch{}
}
function renderChat(force){
  if(!cEls)return;
  const sig=S.msgs.map(m=>m.id+(m.read_at?1:0)+(m.pending?"p":"")).join();
  if(sig===cEls.sig&&!force)return;
  const sc=cEls.scroll,near=cEls.sig===null||sc.scrollHeight-sc.scrollTop-sc.clientHeight<140||force;
  cEls.sig=sig;
  const lastMine=[...S.msgs].reverse().find(m=>m.sender_id===me());
  const had=new Map([...cEls.list.children].filter(n=>n.dataset.k).map(n=>[n.dataset.k,n]));
  const pending=[...had.values()].filter(n=>n.classList.contains("pend"));
  const nodes=S.msgs.map(m=>{
    const mine=m.sender_id===me(),stamp=ago(Date.parse(m.created_at))+(mine&&m===lastMine&&m.read_at?` · ${t("seen")}`:"");
    let n=had.get(String(m.id));
    if(!n){
      /* the confirmed copy of a message already shown as pending must not pop in twice */
      const swap=!m.pending&&mine&&pending.some(p=>p.firstChild.textContent===m.body);
      n=once(h("div",{class:"bub "+(mine?"me":"them")+(swap?"":" in"),"data-k":m.id},h("span",{dir:"auto"},m.body),h("small",{})));
    }
    n.classList.toggle("pend",!!m.pending);n.lastChild.textContent=stamp;
    return n;
  });
  cEls.list.replaceChildren(...(nodes.length?nodes:[h("p",{class:"note",style:"text-align:center;margin-top:30px"},t("noMsgs"))]));
  if(near)requestAnimationFrame(()=>sc.scrollTo({top:sc.scrollHeight,behavior:cEls.first?"smooth":"auto"}));
  cEls.first=true;
}
async function sendMsg(){
  const id=S.chat,v=cEls&&cEls.input.value.trim();if(!id||!v)return;
  cEls.input.value="";S.sending++;
  const tmp={id:"tmp"+Date.now(),sender_id:me(),body:v,created_at:new Date().toISOString(),pending:true};
  S.msgs.push(tmp);renderChat(true);
  try{
    const r=await Data.send(id,v);
    if(S.chat===id){S.msgs=S.msgs.filter(m=>m!==tmp);if(r&&r[0]&&!S.msgs.some(m=>m.id===r[0].id))S.msgs.push(r[0])}
  }catch(e){
    if(S.chat===id){S.msgs=S.msgs.filter(m=>m!==tmp);if(cEls&&!cEls.input.value)cEls.input.value=v}
    toast(t(netErr(e)?"eNet":"eSend"));
  }finally{S.sending--}
  if(S.chat===id)renderChat(true);
  loadConvs();
}
function closeChat(){
  const el=$("#chat");if(!S.chat)return;S.chat=null;cEls=null;S.sending=0;
  el.style.transform="";el.classList.remove("drag","on");el.setAttribute("aria-hidden","true");if(!S.open)$("#tabs").classList.remove("hide");
  loadConvs();loadUnread();
}
swipeBack("#chat",()=>closeChat());

/* ================= new ad sheet ================= */
function closeSheet(){$("#sheet").classList.remove("on");$("#scrim").classList.remove("on");$("#sheet").style.transform=""}
$("#scrim").addEventListener("click",closeSheet);
(()=>{const s=$("#sheet"),g=$("#grab");let y0=null,dy=0;
  g.addEventListener("pointerdown",e=>{y0=e.clientY;dy=0;g.setPointerCapture(e.pointerId);s.style.transition="none"});
  g.addEventListener("pointermove",e=>{if(y0==null)return;dy=Math.max(0,e.clientY-y0);s.style.transform=`translateY(${dy}px)`});
  const end=()=>{if(y0==null)return;y0=null;s.style.transition="";if(dy>110)closeSheet();else s.style.transform=""};
  g.addEventListener("pointerup",end);g.addEventListener("pointercancel",end);
})();
function shrink(file,max,q){
  return new Promise((res,rej)=>{
    const url=URL.createObjectURL(file),im=new Image();
    im.onerror=()=>{URL.revokeObjectURL(url);rej(new Error("img"))};
    im.onload=()=>{
      const k=Math.min(1,max/Math.max(im.width,im.height)),c=document.createElement("canvas");c.width=Math.max(1,Math.round(im.width*k));c.height=Math.max(1,Math.round(im.height*k));
      const x=c.getContext("2d");x.fillStyle="#fff";x.fillRect(0,0,c.width,c.height);x.drawImage(im,0,0,c.width,c.height);URL.revokeObjectURL(url);
      c.toBlob(b=>b?res(b):rej(new Error("blob")),"image/jpeg",q)};
    im.src=url;
  });
}
async function compress(file){
  let b;for(const [m,q] of [[1100,.78],[900,.68],[720,.58],[560,.5],[400,.45]]){b=await shrink(file,m,q);if(b.size<420000)return b}
  return b;
}
let draft={items:[]},sheetLang=null;
function openAdd(){
  if(sheetLang!==S.lang)buildSheet();
  $("#sheet").classList.add("on");$("#scrim").classList.add("on");
}
function buildSheet(){
  sheetLang=S.lang;draft.items.forEach(i=>URL.revokeObjectURL(i.url));draft={items:[]};$("#sheetTitle").textContent=t("newAd");
  const photos=h("div",{class:"photos"}),err=h("div",{class:"err",role:"alert"});
  const file=h("input",{type:"file",accept:"image/*",multiple:true,hidden:true,onchange:async e=>{
    for(const f of [...e.target.files].slice(0,3-draft.items.length)){try{const blob=await compress(f);draft.items.push({blob,url:URL.createObjectURL(blob)})}catch{err.textContent=t("eImg")}}
    e.target.value="";paint()}});
  function paint(){
    photos.replaceChildren(...draft.items.map((it,i)=>h("div",{class:"ph"},h("img",{src:it.url,alt:""}),h("button",{type:"button","aria-label":t("del"),onclick:()=>{URL.revokeObjectURL(it.url);draft.items.splice(i,1);paint()}},"×"))),
      ...(draft.items.length<3?[h("button",{type:"button",class:"ph press",onclick:()=>file.click(),"aria-label":t("photos"),html:svg("camera")})]:[]),file);
  }
  paint();
  const f=(key,el)=>h("label",{class:"field"},h("span",{},t(key)),el);
  const title=h("input",{maxlength:80,dir:"auto"});
  const cat=h("select",{},Object.keys(CATS).filter(k=>k!=="all").map(k=>h("option",{value:k},t(k))));
  const city=h("select",{},CITIES.map(c=>h("option",{value:c[0]},cityName(c[0]))));
  const price=h("input",{inputmode:"numeric",maxlength:12,dir:"ltr"});
  const desc=h("textarea",{maxlength:1500,dir:"auto"});
  const phone=h("input",{inputmode:"tel",maxlength:16,dir:"ltr"});phone.value=(sess&&sess.user.phone)||"";
  const btn=h("button",{class:"btn primary block press"},t("publish"));
  $("#sbody").replaceChildren(h("form",{novalidate:true,onsubmit:async e=>{
    e.preventDefault();err.textContent="";
    const tt=title.value.trim(),ph=cleanPhone(phone.value);
    if(tt.length<3)return err.textContent=t("eTitle");
    if(!phoneOk(ph))return err.textContent=t("ePhone");
    btn.disabled=true;btn.textContent=t("publishing");
    const paths=[];
    try{
      for(const it of draft.items)paths.push(await Data.upload(it.blob));
      const ad=await Data.addAd({seller:sess.user.name||"?",title:tt,cat:cat.value,city:city.value,price:Number(latin(price.value).replace(/[^\d]/g,""))||0,descr:desc.value.trim(),phone:ph,imgs:paths});
      S.ads=[ad,...S.ads];adsSig="";
      closeSheet();sheetLang=null;S.cat="all";S.city="";S.q="";$("#q").value="";S.sort="newest";buildFilters();
      go("home");renderHome();$("#v-home").scrollTo({top:0,behavior:"smooth"});toast(t("published"));
    }catch(x){paths.forEach(p=>Data.rmImg(p));err.textContent=t(netErr(x)?"eNet":"eGen");btn.disabled=false;btn.textContent=t("publish")}
  }},
    h("div",{class:"note",style:"margin-bottom:8px"},t("photos")),photos,f("title",title),
    h("div",{class:"two"},f("category",cat),f("city",city)),f("price",price),f("details",desc),f("phoneSignup",phone),err,btn));
}

/* ================= look & language ================= */
const mq=matchMedia("(prefers-color-scheme:dark)");
function applyLook(){
  const host=document.documentElement.getAttribute("data-theme");
  const dark=S.theme==="dark"||(S.theme==="auto"&&(host?host==="dark":mq.matches));
  document.documentElement.dataset.dark=dark?"1":"0";
  document.documentElement.style.setProperty("--g",S.glass/100);
  /* keep the phone's status bar icons readable on the chosen theme */
  try{window.Capacitor?.Plugins?.SystemBars?.setStyle({style:dark?"DARK":"LIGHT"})?.catch(()=>{})}catch{}
}
mq.addEventListener("change",applyLook);
new MutationObserver(applyLook).observe(document.documentElement,{attributes:true,attributeFilter:["data-theme"]});
function applyText(){
  const r=document.documentElement;r.lang=S.lang;r.dir=S.lang==="ar"?"rtl":"ltr";
  document.querySelectorAll("[data-t]").forEach(e=>e.textContent=t(e.dataset.t));
  document.querySelectorAll("[data-ph]").forEach(e=>e.placeholder=t(e.dataset.ph));
  $("#authLang").textContent=S.lang==="ar"?"EN":"عربي";
  buildTabs();buildFilters();setAuthMode(S.authMode);moveLens();
}
function setLang(l){
  if(l===S.lang)return;
  transition(()=>{S.lang=l;ls.set("lang",l);seen.clear();applyText();refresh();if(S.chat){const id=S.chat;closeChat();openChat(id)}});
}
$("#authLang").addEventListener("click",()=>{setLang(S.lang==="ar"?"en":"ar");againLabel()});
document.addEventListener("keydown",e=>{if(e.key==="Escape"){if(S.chat)closeChat();else if($("#sheet").classList.contains("on"))closeSheet();else closeDetail()}});

/* ================= back button (Android app and browser) ================= */
{
  let depth=0,ignore=0;
  const push=()=>{try{history.pushState({o:1},"");depth++}catch{}};
  for(const sel of ["#detail","#sheet","#chat"]){
    let was=false;
    new MutationObserver(()=>{
      const on=$(sel).classList.contains("on");
      if(on&&!was)push();
      if(!on&&was&&depth>0&&!window.__popping){depth--;ignore++;try{history.back()}catch{ignore--}}
      was=on;
    }).observe($(sel),{attributes:true,attributeFilter:["class"]});
  }
  addEventListener("popstate",()=>{
    if(ignore>0){ignore--;return}
    depth=Math.max(0,depth-1);window.__popping=true;
    if(S.chat)closeChat();else if($("#sheet").classList.contains("on"))closeSheet();else closeDetail();
    setTimeout(()=>window.__popping=false,0);
  });
}

/* ================= boot ================= */
$("#searchIc").innerHTML=svg("search");
applyLook();applyText();
if(configured&&sess){
  enter();
  ensureToken().catch(()=>{});
}
if(!S.entered&&ls.get("pending"))showCode(ls.get("pending"));
