/* Website only: Android download button, or the "add to home screen" hint on iPhone */
(()=>{
  if(window.Capacitor)return;
  const ios=/iPhone|iPad|iPod/.test(navigator.userAgent)||(navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1);
  if(ios&&(navigator.standalone||matchMedia("(display-mode: standalone)").matches))return;
  const text=ios
    ?{ar:"للتثبيت على الآيفون: من Safari اضغط زر المشاركة ثم «إضافة إلى الشاشة الرئيسية»",en:"Install on iPhone: in Safari tap Share, then Add to Home Screen"}
    :{ar:"⬇ تطبيق أندرويد",en:"⬇ Android app"};
  const el=document.createElement(ios?"p":"a");
  el.id="getApp";
  if(ios){el.className="note";el.style.marginTop="14px"}
  else{el.className="langfab glass press";el.href="Bayah.apk";el.setAttribute("download","Bayah.apk");el.style.cssText="inset-inline-start:14px;inset-inline-end:auto;text-decoration:none;color:var(--ink)"}
  const label=()=>el.textContent=text[document.documentElement.lang==="en"?"en":"ar"];
  label();
  new MutationObserver(label).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});
  document.querySelector(ios?"#auth .authbox":"#auth").append(el);
})();
