(function(){
if(window._v160AdMob)return;window._v160AdMob=1;
const F='maheshkundhare1825@gmail.com',K='glimfy_admob_tm',DK='glimfy_apk_update_v164_hide',CD=18e4,BOOT_GRACE=6e4;
const APK_URL='https://glimfy.vercel.app/glimfy-v160-release-signed.apk?v=164';
const BLK_PNG='data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=';
const P={publisherId:'pub-6033256839426062',appId:'ca-app-pub-6033256839426062~2217807361',banner:'ca-app-pub-6033256839426062/6426671801',interstitial:'ca-app-pub-6033256839426062/2106126722',rewarded:'ca-app-pub-6033256839426062/4794025935'};
const T={banner:'ca-app-pub-3940256099942544/6300978111',interstitial:'ca-app-pub-3940256099942544/1033173712',rewarded:'ca-app-pub-3940256099942544/5224354917'};
let init=0,bVis=0,lastI=0,bootMs=Date.now(),navClicks=0,extraVids=[],trackedUid='';
const isF=()=>{try{const e=(typeof currentUser!='undefined'&&currentUser&&currentUser.email)||(typeof fbAuth!='undefined'&&fbAuth&&fbAuth.currentUser&&fbAuth.currentUser.email)||(window.firebase&&firebase.auth&&firebase.auth().currentUser&&firebase.auth().currentUser.email)||'';return e.toLowerCase()==F;}catch(_){return!1;}};
const getUid=()=>{try{return(typeof currentUser!='undefined'&&currentUser&&currentUser.uid)||(typeof fbAuth!='undefined'&&fbAuth&&fbAuth.currentUser&&fbAuth.currentUser.uid)||(window.firebase&&firebase.auth&&firebase.auth().currentUser&&firebase.auth().currentUser.uid)||'';}catch(_){return'';}};
const isT=()=>{try{return localStorage.getItem(K)=='1';}catch(_){return!1;}};
const ids=()=>isT()?T:P;
const plug=()=>{try{return window.Capacitor&&Capacitor.isNativePlatform&&Capacitor.isNativePlatform()&&Capacitor.Plugins&&Capacitor.Plugins.AdMob||null;}catch(_){return null;}};
const busy=()=>{try{return['chatroomActiveView','chatroomView','createModal','glimfyReelStudioModal','storyViewerOverlay'].some(id=>{const el=document.getElementById(id);return el&&!el.classList.contains('hidden')&&el.style.display!='none';});}catch(_){return!1;}};
async function initAd(){const p=plug();if(!p||init)return!1;try{await p.initialize({requestTrackingAuthorization:!1,initializeForTesting:isT()});return init=1,!0;}catch(_){return!1;}}
async function showBanner(){const p=plug();if(!p)return{ok:!1,reason:'web'};if(!init)await initAd();try{await p.showBanner({adId:ids().banner,adSize:'BANNER',position:'BOTTOM_CENTER',margin:64,isTesting:isT()});bVis=1;return{ok:!0};}catch(e){return{ok:!1,reason:String(e&&e.message||e)};}}
async function hideBanner(){const p=plug();if(!p)return{ok:!1};try{await p.hideBanner();bVis=0;return{ok:!0};}catch(e){return{ok:!1,reason:String(e&&e.message||e)};}}
async function showInter(force){const p=plug();if(!p)return{ok:!1,reason:'web'};if(!force&&(busy()||(Date.now()-bootMs)<BOOT_GRACE||(Date.now()-lastI)<CD))return{ok:!1,reason:'cooldown'};if(!init)await initAd();try{await p.prepareInterstitial({adId:ids().interstitial,isTesting:isT()});await p.showInterstitial();lastI=Date.now();return{ok:!0};}catch(e){return{ok:!1,reason:String(e&&e.message||e)};}}
async function showReward(cb){const p=plug();if(!p)return{ok:!1,reason:'web'};if(!init)await initAd();try{await p.prepareRewardVideoAd({adId:ids().rewarded,isTesting:isT()});const r=await p.showRewardVideoAd();if(typeof cb=='function')try{cb(r);}catch(_){}return{ok:!0,reward:r};}catch(e){return{ok:!1,reason:String(e&&e.message||e)};}}
function hookAuthFetch(){
  if(window._v161AuthFetch||typeof window.fetch!='function')return;window._v161AuthFetch=1;
  const orig=window.fetch.bind(window);
  window.fetch=async function(input,init){
    try{
      const url=typeof input=='string'?input:(input&&input.url)||'';
      if(/^(\/api\/(r2-presign|push)|https:\/\/glimfy\.vercel\.app\/api\/(r2-presign|push))(\?|$)/.test(url)){
        const u=(typeof fbAuth!='undefined'&&fbAuth&&fbAuth.currentUser)||(window.firebase&&typeof firebase.auth=='function'&&firebase.auth().currentUser)||null;
        if(u&&typeof u.getIdToken=='function'){
          const tok=await u.getIdToken();
          if(tok){init=Object.assign({},init);const h=new Headers(init.headers||(input&&input.headers)||undefined);if(!h.has('Authorization'))h.set('Authorization','Bearer '+tok);init.headers=h;}
        }
      }
    }catch(_){}
    return orig(input,init);
  };
}
function setupSmartPermissions(){
  if(window._v163PermInit)return;window._v163PermInit=1;
  const KEY='glimfy_perm_card_v163';
  const pickGalleryInput=()=>{
    const isVis=id=>{const el=document.getElementById(id);return !!(el&&!el.classList.contains('hidden')&&el.style.display!='none');};
    if(isVis('glimfyReelStudioModal'))return document.getElementById('rsGalleryFileInput');
    if(isVis('addStoryModal'))return document.getElementById('storyMediaFileInput');
    if(isVis('createModal'))return document.getElementById('createFileInput')||document.getElementById('createCamGalleryInput');
    return document.getElementById('rsGalleryFileInput')||document.getElementById('createFileInput')||document.getElementById('storyMediaFileInput');
  };
  const openGallery=()=>{
    const inp=pickGalleryInput();if(!inp)return;
    inp.removeAttribute('capture');
    inp.click();
  };
  const ensureCamPlay=()=>{
    setTimeout(()=>{['createCamVideoEl','rsCamVideo','liveCamVideo'].forEach(id=>{const v=document.getElementById(id);if(v&&v.srcObject){v.muted=!0;v.playsInline=!0;v.play().catch(()=>{});}});},250);
  };
  const showPermCard=(title,desc,btnTxt,onAllow,showGalleryBtn)=>{
    const old=document.getElementById('v163PermModal');if(old)old.remove();
    const d=document.createElement('div');d.id='v163PermModal';
    d.style.cssText='position:fixed;inset:0;z-index:2147483645;background:rgba(2,6,23,.78);backdrop-filter:blur(6px);display:flex;align-items:center;justify-content:center;padding:18px';
    d.innerHTML='<div style="width:100%;max-width:340px;background:#0f172a;border:1px solid rgba(56,189,248,.4);border-radius:20px;padding:18px;color:#fff;font-family:system-ui,sans-serif;text-align:center;box-shadow:0 20px 50px rgba(0,0,0,.7)"><div style="display:flex;justify-content:flex-end;margin:-6px -4px 2px 0"><button id="v163PermX" type="button" style="background:rgba(255,255,255,.1);border:none;color:#cbd5e1;width:28px;height:28px;border-radius:999px;font-weight:900;cursor:pointer">✕</button></div><div style="font-size:16px;font-weight:900;margin-bottom:6px">'+title+'</div><div id="v163PermDesc" style="font-size:12.5px;color:#cbd5e1;line-height:1.45;margin-bottom:14px">'+desc+'</div><div style="display:flex;flex-direction:column;gap:8px"><button id="v163PermAllow" type="button" style="width:100%;padding:11px 14px;border:none;border-radius:12px;background:linear-gradient(135deg,#38bdf8,#ec4899);color:#fff;font-size:13px;font-weight:900;cursor:pointer">'+btnTxt+'</button>'+(showGalleryBtn?'<button id="v163PermGal" type="button" style="width:100%;padding:10px 14px;border:1px solid rgba(56,189,248,.4);border-radius:12px;background:rgba(56,189,248,.14);color:#e0f2fe;font-size:12.5px;font-weight:800;cursor:pointer">🖼️ Upload from Gallery</button>':'')+'<button id="v163PermSkip" type="button" style="width:100%;padding:8px 14px;border:none;border-radius:12px;background:transparent;color:#94a3b8;font-size:12px;font-weight:700;cursor:pointer">Later</button></div></div>';
    document.body.appendChild(d);
    const close=()=>{try{localStorage.setItem(KEY,String(Date.now()));}catch(_){}d.remove();};
    d.querySelector('#v163PermX').onclick=close;
    d.querySelector('#v163PermSkip').onclick=close;
    const gb=d.querySelector('#v163PermGal');if(gb)gb.onclick=()=>{close();openGallery();};
    d.querySelector('#v163PermAllow').onclick=async()=>{
      try{const res=await onAllow();if(res==='ok'){close();return;}}catch(_){}
      const descEl=d.querySelector('#v163PermDesc');
      if(descEl)descEl.innerHTML=plug()?'Ya junya APK madhe Camera permission nahi — nava APK install kara kinva <b style="color:#38bdf8">Gallery</b> madhun upload kara.':'Browser/Phone Settings madhun Glimfy sathi <b style="color:#38bdf8">Camera</b> Allow kara.';
    };
  };
  let origGum=null;
  if(navigator.mediaDevices&&typeof navigator.mediaDevices.getUserMedia=='function'&&!navigator.mediaDevices._v163Wrapped){
    navigator.mediaDevices._v163Wrapped=1;
    origGum=navigator.mediaDevices.getUserMedia.bind(navigator.mediaDevices);
    navigator.mediaDevices.getUserMedia=async function(constraints){
      try{
        const s=await origGum(constraints);
        ensureCamPlay();
        return s;
      }catch(err){
        if(constraints&&constraints.video&&constraints.audio){
          try{
            const s2=await origGum({video:constraints.video,audio:!1});
            ensureCamPlay();
            return s2;
          }catch(_){}
        }
        showPermCard('📷 Allow Glimfy Camera','Glimfy in-app camera (Reels, Posts & Stories) sathi Camera permission Allow kara.','✅ Allow Camera',async()=>{
          const s=await origGum({video:!0,audio:!0}).catch(()=>origGum({video:!0,audio:!1}));
          if(s){s.getTracks().forEach(t=>t.stop());return'ok';}
        },!0);
        throw err;
      }
    };
  }
  setTimeout(()=>{
    try{
      const last=Number(localStorage.getItem(KEY)||0);
      if(Date.now()-last<7*864e5)return;
      const notifGranted=typeof Notification!='undefined'&&Notification.permission=='granted';
      if(notifGranted)return;
      showPermCard('🔔 Allow Glimfy Permissions','Likes, Comments, Messages aani Glimfy in-app Camera sathi permission Allow kara.','✅ Allow Permissions',async()=>{
        let ok=!1;
        if(typeof Notification!='undefined'&&typeof Notification.requestPermission=='function'){
          try{const r=await Notification.requestPermission();if(r=='granted')ok=!0;}catch(_){}
        }
        if(origGum){
          try{const s=await origGum({video:!0,audio:!1});s.getTracks().forEach(t=>t.stop());ok=!0;}catch(_){}
        }
        return ok?'ok':'blocked';
      },!1);
    }catch(_){}
  },1500);
}
function guardCameraAndModalAudio(){
  if(window._v161CamAudioGuard)return;window._v161CamAudioGuard=1;
  const MODALS=['glimfyReelStudioModal','createModal','addStoryModal','storyViewerOverlay','videoWatchModal','chatroomActiveView','ytPreRollModal'];
  const modalOpen=()=>MODALS.some(id=>{const el=document.getElementById(id);return !!(el&&!el.classList.contains('hidden')&&el.style.display!='none');});
  const killReels=()=>{
    document.querySelectorAll('#reelsFeedWrap video,.reel-video-el').forEach(v=>{try{v.pause();v.muted=!0;v.volume=0;}catch(_){}});
    document.querySelectorAll('#reelsFeedWrap .reel-slide.is-playing').forEach(s=>s.classList.remove('is-playing'));
    document.querySelectorAll('audio').forEach(a=>{if(!a.closest('#glimfyReelStudioModal')&&!a.closest('#createModal'))try{a.pause();}catch(_){}});
    if(typeof window.silenceAllReelsNow=='function')try{window.silenceAllReelsNow();}catch(_){}
  };
  document.addEventListener('play',e=>{
    const t=e&&e.target;if(!t)return;
    if(t.tagName=='VIDEO'&&(t.classList.contains('reel-video-el')||t.closest('#reelsFeedWrap'))&&modalOpen()){try{t.pause();t.muted=!0;t.volume=0;}catch(_){}}
  },!0);
  document.addEventListener('loadedmetadata',e=>{
    const v=e&&e.target;if(v&&v.tagName=='VIDEO'&&/cam/i.test(v.id||'')){v.muted=!0;v.playsInline=!0;v.play().catch(()=>{});}
  },!0);
  const watch=()=>{if(modalOpen())killReels();};
  if(window.MutationObserver)new MutationObserver(watch).observe(document.body||document.documentElement,{attributes:!0,attributeFilter:['class','style'],subtree:!0});
  setInterval(watch,700);
}
function trackClientVersion(){
  const uid=getUid();if(!uid||trackedUid==uid||typeof fbDb=='undefined'||!fbDb)return;
  trackedUid=uid;
  fbDb.collection('users').doc(uid).set({appClient:plug()?'native-apk-v160':'web-pwa',lastAppClientAt:Date.now()},{merge:!0}).catch(()=>{});
}
function fixAndroidReelsVideo(){
  if(window._v160ReelsFix)return;window._v160ReelsFix=1;
  if(plug()){const dm=Number(navigator.deviceMemory||0),cc=Number(navigator.hardwareConcurrency||0),realLow=(dm>0&&dm<=3)||(cc>0&&cc<=4);window.glimfyV150Env=Object.assign(window.glimfyV150Env||{},{isLowEndDevice:realLow,isNativeAndroid:!0});}
  const st=document.createElement('style');
  st.textContent='video::-webkit-media-controls-start-playback-button{display:none!important}video.reel-video-el{background:#070a14!important;opacity:0.999!important;filter:brightness(1.001)!important}';
  document.head.appendChild(st);
  const isCam=v=>v&&(v.id=='rsCamVideo'||v.id=='createCamVideoEl'||v.id=='liveCamVideo'||/cam/i.test(v.id||''));const patch=root=>{(root||document).querySelectorAll('video').forEach(v=>{if(isCam(v)){v.removeAttribute('poster');v.muted=!0;v.playsInline=!0;v.autoplay=!0;if(v.srcObject&&v.paused)v.play().catch(()=>{});return;}const p=v.getAttribute('poster');if(!p||p.startsWith('data:image/svg')){v.setAttribute('poster',BLK_PNG);v.dataset.v160BlankPoster='1';}else if(p!==BLK_PNG){delete v.dataset.v160BlankPoster;}});};
  patch(document);
  if(window.MutationObserver)new MutationObserver(ms=>{for(const m of ms){if(m.addedNodes&&m.addedNodes.length){patch(document);break;}}}).observe(document.body||document.documentElement,{childList:!0,subtree:!0});
}
function fixBlankCachedPosts(){
  if(window._v165HydrateInit)return;window._v165HydrateInit=1;
  const run=()=>{
    try{
      if(typeof app=='undefined'||!Array.isArray(app.posts)||!app.posts.length)return;
      const byId=new Map();
      app.posts.forEach(p=>{if(p&&p.id&&p.mediaData&&String(p.mediaData).length>20)byId.set(String(p.id),p);});
      if(!byId.size)return;
      document.querySelectorAll('article.glimfy-post-card-fast').forEach(art=>{
        if(art.querySelector('img[alt="Post"]'))return;
        const b=art.querySelector('[data-like-post]');
        const pid=b&&b.getAttribute('data-like-post');
        if(!pid)return;
        const p=byId.get(String(pid));
        if(!p||!p.mediaData)return;
        const wrap=document.createElement('div');
        wrap.setAttribute('data-dbltap-post',pid);
        wrap.className='glimfy-post-dbltap-wrap w-full bg-black overflow-hidden border-y border-slate-800/60 select-none';
        wrap.style.cssText='position:relative;touch-action:manipulation;';
        const img=document.createElement('img');
        img.src=p.mediaData;
        img.alt='Post';
        img.decoding='async';
        img.className='w-full max-h-[500px] object-cover bg-slate-900';
        img.style.cssText='width:100%;max-height:520px;object-fit:cover;display:block;background:#111827;'+(p.filterCss?'filter:'+p.filterCss+';':'');
        wrap.appendChild(img);
        if(art.firstElementChild&&art.firstElementChild.nextSibling)art.insertBefore(wrap,art.firstElementChild.nextSibling);
        else art.appendChild(wrap);
      });
    }catch(_){}
  };
  let ticks=0;
  const iv=setInterval(()=>{run();if(++ticks>=15)clearInterval(iv);},1200);
  window.addEventListener('scroll',()=>{if(!window._v165Scr){window._v165Scr=1;setTimeout(()=>{window._v165Scr=0;run();},350);}},{passive:!0});
}
function loadAllLongVideos(){
  if(window._v160AllVidsHooked)return;
  if(typeof fbDb=='undefined'||!fbDb||typeof window._glimfyApplyMergedFeed!='function'||typeof window._glimfyNormalizeFeedDoc!='function'){setTimeout(loadAllLongVideos,1200);return;}
  window._v160AllVidsHooked=1;
  const origMerge=window._glimfyApplyMergedFeed;
  window._glimfyApplyMergedFeed=function(){if(extraVids.length&&typeof app!='undefined'){const base=Array.isArray(app._globalFeedItems)?app._globalFeedItems:[];const seen=new Set(base.map(x=>x&&x.docId).filter(Boolean));extraVids.forEach(v=>{if(v&&v.docId&&!seen.has(v.docId)){seen.add(v.docId);base.push(v);}});app._globalFeedItems=base;}return origMerge.apply(this,arguments);};
  Promise.all([fbDb.collection('feed_items').where('feedType','==','video').limit(60).get().catch(()=>null),fbDb.collection('feed_items').where('type','==','video').limit(60).get().catch(()=>null)]).then(snaps=>{const seen=new Set(),found=[];snaps.forEach(s=>{if(!s)return;s.forEach(doc=>{if(seen.has(doc.id))return;seen.add(doc.id);const n=window._glimfyNormalizeFeedDoc(doc);if(n){n.feedType='video';found.push(n);}});});if(found.length){extraVids=found;try{window._glimfyApplyMergedFeed();}catch(_){}}}).catch(()=>{});
}
function showApkPrompt(){
  if((!plug()&&!/Android/i.test(navigator.userAgent||''))||document.getElementById('v160ApkBar'))return;
  try{const h=Number(localStorage.getItem(DK)||0);if(h&&(Date.now()-h)<30*864e5)return;}catch(_){}
  const bar=document.createElement('div');bar.id='v160ApkBar';
  bar.style.cssText='position:fixed;left:12px;right:12px;bottom:74px;z-index:9995;display:flex;align-items:center;justify-content:space-between;gap:10px;padding:11px 13px;border-radius:16px;background:linear-gradient(135deg,#1e1b4b,#0f172a);border:1px solid #38bdf8;box-shadow:0 12px 30px rgba(0,0,0,0.65);color:#fff;font-family:system-ui,sans-serif;font-size:12px';
  bar.innerHTML=`<div style="min-width:0"><div style="font-weight:800;font-size:12.5px;color:#e0f2fe">Glimfy New Update Ready</div><div style="font-size:10.5px;color:#93c5fd">In-App Camera, Fast Reels & Notifications (7 MB)</div></div><div style="display:flex;align-items:center;gap:8px;flex-shrink:0"><a id="v160ApkDl" href="${APK_URL}" target="_blank" rel="noopener" download="Glimfy-App.apk" style="padding:7px 12px;border-radius:99px;background:linear-gradient(135deg,#38bdf8,#ec4899);color:#fff;font-weight:800;font-size:11px;text-decoration:none">Update</a><button type="button" id="v160ApkX" aria-label="Close" style="width:26px;height:26px;border-radius:99px;background:rgba(255,255,255,0.12);border:none;color:#e2e8f0;font-size:14px;font-weight:800;cursor:pointer;display:flex;align-items:center;justify-content:center">✕</button></div>`;
  document.body.appendChild(bar);
  const dismiss=()=>{try{localStorage.setItem(DK,String(Date.now()));}catch(_){}bar.remove();};
  bar.querySelector('#v160ApkX').onclick=dismiss;
  bar.querySelector('#v160ApkDl').onclick=()=>{try{localStorage.setItem(DK,String(Date.now()));}catch(_){}setTimeout(()=>bar.remove(),800);};
}
function render(){
  if(!isF())return;
  const upi=document.getElementById('adminPaneUpi');
  if(upi&&upi.parentElement&&!document.getElementById('v159FounderFinanceBtn')){const ab=document.createElement('button');ab.id='v159FounderFinanceBtn';ab.type='button';ab.style.cssText='width:100%;padding:10px 12px;border-radius:13px;background:linear-gradient(135deg,#059669,#0284c7);color:#fff;font-weight:900;font-size:12px;border:none;cursor:pointer';ab.textContent='🌐 Global Finance & International Ambassadors';ab.onclick=()=>{if(window.glimfyInternationalAmbassador&&window.glimfyInternationalAmbassador.openFounderGlobalFinanceDashboard)window.glimfyInternationalAmbassador.openFounderGlobalFinanceDashboard();};upi.parentElement.insertBefore(ab,upi);}
  const old=document.getElementById('v160AdBox');if(old)old.remove();
  const pane=document.getElementById('adminPaneAds');if(!pane)return;
  const nat=!!plug(),tm=isT(),d=document.createElement('div');d.id='v160AdBox';
  d.style.cssText='margin-bottom:12px;padding:12px;border-radius:14px;background:#0f172a;border:1px solid #38bdf8;color:#e2e8f0;font-size:11px';
  d.innerHTML=`<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px"><b style="color:#7dd3fc">Google AdMob Bridge (V160)</b><span style="padding:2px 8px;border-radius:99px;background:${nat?'#064e3b':'#78350f'};color:${nat?'#6ee7b7':'#fde68a'};font-size:10px;font-weight:800">${nat?'NATIVE READY':'WEB STANDBY'}</span></div><div style="font-size:10px;color:#94a3b8">App ID: <b style="color:#fff">${P.appId}</b> • Auto-Ads: <b style="color:#6ee7b7">ON</b></div><div id="v160ApkStats" style="margin-top:6px;padding:6px 8px;border-radius:8px;background:#1e293b;font-size:10px;color:#cbd5e1">Checking Updated APK Users...</div><button type="button" id="v160Tm" style="width:100%;margin-top:8px;padding:8px;border-radius:10px;background:${tm?'#f59e0b':'#1e293b'};color:${tm?'#000':'#fff'};font-weight:800;border:none">${tm?'Test Mode: ON (Sample Ads)':'Live Mode (Tap for Safe Test Mode)'}</button>${nat?`<div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px;margin-top:8px"><button type="button" id="v160B" style="padding:7px 4px;border-radius:8px;background:#0284c7;color:#fff;font-weight:800;font-size:10px;border:none">${bVis?'Hide Banner':'Test Banner'}</button><button type="button" id="v160I" style="padding:7px 4px;border-radius:8px;background:#7c3aed;color:#fff;font-weight:800;font-size:10px;border:none">Interstitial</button><button type="button" id="v160R" style="padding:7px 4px;border-radius:8px;background:#059669;color:#fff;font-weight:800;font-size:10px;border:none">Rewarded</button></div>`:''}<div id="v160St" style="margin-top:6px;font-size:10px;color:#93c5fd"></div>`;
  pane.insertBefore(d,pane.firstChild);
  if(typeof fbDb!='undefined'&&fbDb){Promise.all([fbDb.collection('users').where('appClient','==','native-apk-v160').get().catch(()=>null),fbDb.collection('users').where('appClient','==','web-pwa').get().catch(()=>null)]).then(([a,w])=>{const el=document.getElementById('v160ApkStats');if(el)el.innerHTML=`New APK Users: <b style="color:#6ee7b7">${a?a.size:0}</b> • Old Web/PWA: <b style="color:#fde68a">${w?w.size:0}</b>`;});}
  const st=m=>{const el=document.getElementById('v160St');if(el)el.textContent=m;};
  d.querySelector('#v160Tm').onclick=()=>{try{localStorage.setItem(K,isT()?'0':'1');}catch(_){}render();};
  const b=d.querySelector('#v160B');if(b)b.onclick=async()=>{st('Loading Banner...');const r=bVis?await hideBanner():await showBanner();render();st(r.ok?(bVis?'Banner Active':'Banner Hidden'):('Err: '+r.reason));};
  const i=d.querySelector('#v160I');if(i)i.onclick=async()=>{st('Loading Interstitial...');const r=await showInter(1);st(r.ok?'Interstitial Shown':('Err: '+r.reason));};
  const rw=d.querySelector('#v160R');if(rw)rw.onclick=async()=>{st('Loading Rewarded...');const r=await showReward();st(r.ok?'Rewarded Done':('Err: '+r.reason));};
}
function wireAutoAds(){if(!plug())return;setTimeout(()=>{if(!busy()&&!bVis)showBanner();},6000);setInterval(()=>{if(busy()&&bVis)hideBanner();},3000);document.addEventListener('click',e=>{const t=e.target&&e.target.closest&&e.target.closest('nav button,[data-tab],#closeVideoWatchBtn');if(!t)return;navClicks++;if(navClicks>=4&&!busy()){navClicks=0;showInter(0);}},true);}
window.glimfyAdMob={PROD_IDS:P,TEST_IDS:T,initNativeAdMob:initAd,showBanner,hideBanner,showInterstitialIfReady:showInter,showRewarded:showReward,render,loadAllLongVideos,fixAndroidReelsVideo,trackClientVersion};
function fixSearchFocusOutline(){
  if(document.getElementById('v166CleanFocusStyle'))return;
  const s=document.createElement('style');
  s.id='v166CleanFocusStyle';
  s.textContent='input:focus,input:focus-visible,textarea:focus,textarea:focus-visible,select:focus,select:focus-visible{outline:none !important;box-shadow:none !important;-webkit-tap-highlight-color:transparent !important;}#userSearchInput,#reelsSearchInput,#videosSearchInput{outline:none !important;border:none !important;box-shadow:none !important;-webkit-appearance:none !important;appearance:none !important;}#homeSearchDrawerWrap>div:focus-within{border-color:rgba(148,163,184,0.35) !important;box-shadow:none !important;}input[type="search"]::-webkit-search-decoration,input[type="search"]::-webkit-search-cancel-button{-webkit-appearance:none;appearance:none;}';
  (document.head||document.documentElement).appendChild(s);
}
fixSearchFocusOutline();
function boot(){fixSearchFocusOutline();hookAuthFetch();fixAndroidReelsVideo();guardCameraAndModalAudio();setupSmartPermissions();loadAllLongVideos();fixBlankCachedPosts();setTimeout(trackClientVersion,2500);setTimeout(trackClientVersion,6500);if(plug()){initAd();wireAutoAds();}setTimeout(showApkPrompt,3000);const ab=document.getElementById('adminTabAdsBtn');if(ab)ab.addEventListener('click',()=>setTimeout(render,60));const md=document.getElementById('founderAdminModal');if(md&&window.MutationObserver)new MutationObserver(()=>{if(!md.classList.contains('hidden'))render();}).observe(md,{attributes:!0,attributeFilter:['class']});setTimeout(render,1800);setTimeout(render,4500);}
document.readyState=='loading'?document.addEventListener('DOMContentLoaded',()=>setTimeout(boot,250)):setTimeout(boot,250);
})();
