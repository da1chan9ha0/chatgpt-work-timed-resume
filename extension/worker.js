const ALARM='work-resume';
const key='job';
const ACTIVE=new Set(['scheduled','waiting','running']);
function targetId(url){try{const u=new URL(url);if(u.origin!=='https://chatgpt.com')return null;return u.pathname.match(/\/c\/([\da-f]{8}(?:-[\da-f]{4}){3}-[\da-f]{12})\/?$/i)?.[1].toLowerCase()||null;}catch{return null;}}
async function findTab(id){const tabs=(await chrome.tabs.query({url:'https://chatgpt.com/*'})).filter(t=>targetId(t.url)===id);if(tabs.length!==1)throw Error(tabs.length?'multiTabs':'noTab');return tabs[0];}
// Executed only in the explicitly selected chat tab. No network or private API.
async function pageAction(id,message,probe,baseline){
 const result=(status,detail)=>({status,detail});
 const valid=()=>location.origin==='https://chatgpt.com'&&location.pathname.match(/\/c\/([\da-f]{8}(?:-[\da-f]{4}){3}-[\da-f]{12})\/?$/i)?.[1].toLowerCase()===id;
 const visible=e=>!!e&&e.isConnected&&e.getClientRects().length>0&&getComputedStyle(e).visibility!=='hidden'&&getComputedStyle(e).display!=='none';
 const all=(root,s)=>[...root.querySelectorAll(s)].filter(visible);
 const unique=s=>{const a=all(document,s);return a.length===1?a[0]:null;};
 const composer=()=>unique('#prompt-textarea, [data-composer-input] [contenteditable="true"], textarea[name="prompt-textarea"], form[data-chatgpt-composer] [contenteditable="true"][role="textbox"]');
 const isStop=b=>/stop|cancel|停止|取消|中止|停止する|detener|cancelar|abbrechen|stoppen|arrêter|annuler/i.test([b.id,b.getAttribute('data-testid'),b.getAttribute('aria-label'),b.title].join(' '));
 const stop=()=>all(document,'button[data-testid="stop-button"],button[data-testid="composer-stop-button"],button[aria-label="Stop generating"],button[aria-label="停止生成"],button[aria-label="停止產生"],button[aria-label="生成を停止"],button[aria-label="Detener generación"],button[aria-label="Generierung stoppen"],button[aria-label="Arrêter la génération"],button#composer-submit-button').some(isStop);
 const read=e=>e?(e instanceof HTMLTextAreaElement?e.value:e.innerText||e.textContent||'').replace(/\u200b/g,'').trim():'';
 const disabled=b=>b.matches(':disabled,[aria-disabled="true"], [inert]')||!!b.closest('[inert]');
 const scope=e=>e.closest('form')||e.closest('[data-composer-input]')?.parentElement||null;
 const sendSel='button[data-testid="send-button"],button[data-testid="composer-send-button"],button[aria-label="Send message"],button[aria-label="Send prompt"],button[aria-label="Send"],button[aria-label="发送消息"],button[aria-label="发送提示"],button[aria-label="发送"],button[aria-label="傳送"],button[aria-label="傳送訊息"],button[aria-label="送信"],button[aria-label="メッセージを送信"],button[aria-label="Enviar"],button[aria-label="Enviar mensaje"],button[aria-label="Senden"],button[aria-label="Nachricht senden"],button[aria-label="Envoyer"],button[aria-label="Envoyer le message"]';
 const isOther=b=>/voice|dictat|microphone|audio|语音|麦克风|听写|語音|麥克風|聽寫|音声|マイク|音声入力|voz|micrófono|sprache|mikrofon|voix|micro/i.test([b.id,b.getAttribute('data-testid'),b.getAttribute('aria-label'),b.title].join(' '));
 const findSend=e=>{
  const root=scope(e);
  const exact=all(document,sendSel).filter(b=>!isStop(b)&&!isOther(b));
  // ID alone is not enough: exclude voice/stop, and require explicit submit semantics or a send label.
  const idButtons=all(document,'button#composer-submit-button').filter(b=>!isStop(b)&&!isOther(b)&&(b.matches(sendSel)||b.getAttribute('type')==='submit'||/send|发送|傳送|送信|enviar|senden|envoyer/i.test([b.getAttribute('aria-label'),b.title,b.getAttribute('data-testid')].join(' '))||((root&&root.contains(b))&&!!read(e)&&b.querySelector('svg')&&(!b.getAttribute('aria-label')&&!b.getAttribute('data-testid')&&!b.title))));
  const found=[...new Set([...exact,...idButtons])];
  const local=root?found.filter(b=>root.contains(b)):[];
  if(local.length===1)return {button:local[0],why:'composer'};
  if(local.length>1||found.length>1)return {button:null,why:'ambiguous'};
  return {button:found.length===1?found[0]:null,why:found.length?'document':'missing'};
 };
 const describe=b=>b?`id=${b.id||'-'}, testid=${b.getAttribute('data-testid')||'-'}, label=${b.getAttribute('aria-label')||'-'}, disabled=${disabled(b)}`:'none';
 const waitChange=ms=>new Promise(resolve=>{let timer;const obs=new MutationObserver(done);function done(){obs.disconnect();clearTimeout(timer);resolve();}obs.observe(document.documentElement,{subtree:true,childList:true,attributes:true,attributeFilter:['disabled','aria-disabled','aria-label','data-testid','class','id']});timer=setTimeout(done,ms);});

 const norm=t=>String(t||'').replace(/\u200b/g,'').trim();
 const hash=t=>{let h=2166136261;for(let i=0;i<t.length;i++)h=Math.imul(h^t.charCodeAt(i),16777619);return (h>>>0).toString(16);};
 const messages=()=>{const a=[...document.querySelectorAll('[data-message-author-role="user"]')];const last=a.at(-1);return {count:a.length,last:last?hash((last.getAttribute('data-message-id')||'')+'|'+read(last)):'',matching:a.filter(x=>read(x)===message.trim()).length,lastMatches:!!last&&read(last)===message.trim()};};
 const same=(a,b)=>a.count===b.count&&a.last===b.last&&a.matching===b.matching;
 const accepted=(a,b)=>a.count>b.count&&a.matching>b.matching&&a.lastMatches;
 // Only a newly appearing explicit quota rejection is safe evidence to retry after a click.
 const quota=/(?:you(?:'ve| have)?\s+(?:reached|hit|exceeded).{0,65}(?:usage|rate|message|quota|limit)|(?:usage|rate|message|quota).{0,25}(?:limit|cap).{0,30}(?:reached|exceeded|hit)|out of (?:usage|credits)|(?:已达到|已達到|已达|已達|超过|超過|超出).{0,30}(?:上限|限制|额度|額度)|(?:用量|额度|額度).{0,15}(?:耗尽|耗盡|不足)|利用.{0,20}(?:上限|制限).{0,15}(?:達し|超え)|(?:l[ií]mite|cuota).{0,30}(?:alcanzad|superad|agotad)|(?:Kontingent|Limit|Nutzungslimit).{0,30}(?:erreicht|überschritten|aufgebraucht)|(?:limite|quota).{0,35}(?:atteint|dépassé|épuisé))/i;
 const alerts=()=>{const out=new Map();for(const x of all(document,'[role="alert"], [role="status"], [data-testid*="toast"], [data-testid*="error"], [data-testid*="banner"]')){const t=norm(x.innerText||x.textContent);if(t&&t.length<=1500&&quota.test(t))out.set(hash(t),(out.get(hash(t))||0)+1);}return out;};
 const freshQuota=(before,after)=>[...after].some(([k,n])=>n>(before.get(k)||0));
 const wrap=(status,detail,base,extra={})=>({status,detail,baseline:base,...extra});
 if(!valid())return result('blocked','idMismatch');
 const e=composer();
 if(!e)return result('blocked','noComposer');
 const current=messages();
 if(probe){if(stop())return result('blocked','busy');if(read(e))return result('blocked','draft');return result('checked','probeOk');}
 if(baseline&&accepted(current,baseline))return wrap('submitted','newMessage',baseline);
 if(baseline&&!same(current,baseline))return wrap('blocked','historyChanged',baseline);
 if(stop())return wrap('blocked','busy',baseline||current);
 const base=baseline||current;
 if(baseline){if(read(e)!==message.trim())return wrap('blocked','draftChanged',base);}
 else {
  if(read(e))return wrap('blocked','draft',base);
  if(disabled(e)||(!(e instanceof HTMLTextAreaElement)&&!e.isContentEditable))return wrap('waiting','notEditable',null);
  if(!valid()||composer()!==e||stop())return wrap('blocked','pageChanged',base);
  e.focus();
  if(e instanceof HTMLTextAreaElement){Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype,'value').set.call(e,message);e.dispatchEvent(new Event('input',{bubbles:true}));}
  else {document.execCommand('insertText',false,message);}
  if(read(e)!==message.trim())return wrap('blocked','inputFailed',base);
 }
 // Give the UI a short opportunity to reflect the input. Persistent alarms handle longer waits.
 await waitChange(700);
 if(!valid()||composer()!==e||read(e)!==message.trim()||stop()||!same(messages(),base))return wrap('blocked','preflight',base);
 const found=findSend(e),b=found.button,last=found.why+'; '+describe(b);
 if(!b||disabled(b))return wrap('waiting','sendUnavailable|'+last,base);
 const before=alerts();
 if(!valid()||composer()!==e||read(e)!==message.trim()||stop()||!same(messages(),base)||findSend(e).button!==b||disabled(b))return wrap('blocked','preflight',base);
 b.click();
 const verifyUntil=Date.now()+18000;
 let rejected=false;
 do {
  if(!valid())return wrap('unknown','afterClickChanged',base,{clicked:true});
  const now=messages();
  if(accepted(now,base))return wrap('submitted','newMessage',base,{clicked:true});
  if(!same(now,base))return wrap('unknown','afterClickChanged',base,{clicked:true});
  const after=composer();
  if(stop()||(after&&!read(after)))return wrap('clicked','clickedVerify',base,{clicked:true});
  if(after!==e||read(after)!==message.trim())return wrap('unknown','afterClickChanged',base,{clicked:true});
  rejected=rejected||freshQuota(before,alerts());
  await waitChange(650);
 }while(Date.now()<verifyUntil);
 if(rejected&&valid()&&composer()===e&&read(e)===message.trim()&&same(messages(),base)&&!stop())return wrap('waiting','quotaRetry',base,{clicked:true});
 return wrap('unknown','uncertainClick|'+last,base,{clicked:true});
}
async function inject(id,message,probe,baseline=null){const tab=await findTab(id);const r=await chrome.scripting.executeScript({target:{tabId:tab.id},func:pageAction,args:[id,message,probe,baseline]});if(!r[0]?.result)throw Error('noResult');return r[0].result;}
let chain=Promise.resolve();function serial(fn){const p=chain.then(fn,fn);chain=p.catch(()=>{});return p;}
const get=async()=> (await chrome.storage.local.get(key)).job||null;
const save=async j=>{await chrome.storage.local.set({job:j});return j;};
const alarm=when=>chrome.alarms.create(ALARM,{when});
async function run(){
 let job=await get();if(!job||!ACTIVE.has(job.status))return job;
 if(job.status==='running'){await chrome.alarms.clear(ALARM);return save({...job,status:'unknown',detail:'interruptedRun',finished:Date.now()});}
 const next=job.nextRetry||job.when;
 if(Date.now()<next){await alarm(next);return job;}
 if(Date.now()>=job.deadline){await chrome.alarms.clear(ALARM);return save({...job,status:'expired',detail:'deadline',finished:Date.now()});}
 job=await save({...job,status:'running',checks:(job.checks||0)+1,detail:'checking'});
 try{
  const r=await inject(job.id,job.message,false,job.baseline||null);
  const updated={...job,...r,clicks:(job.clicks||0)+(r.clicked?1:0),lastCheck:Date.now()};
  if(r.status==='waiting'){
   const nextRetry=Math.min(Date.now()+job.interval*60000,job.deadline);
   const done=await save({...updated,nextRetry});await alarm(nextRetry);return done;
  }
  await chrome.alarms.clear(ALARM);return save({...updated,finished:Date.now()});
 }catch(e){await chrome.alarms.clear(ALARM);return save({...job,status:'unknown',detail:'runError|'+String(e.message||e),finished:Date.now()});}
}
async function restoreAlarm(){const j=await get();if(j&&ACTIVE.has(j.status)){if(j.status==='running')return run();const when=j.nextRetry||j.when;if(when<=Date.now())return run();await alarm(when);} }
chrome.alarms.onAlarm.addListener(a=>{if(a.name===ALARM)serial(run).catch(console.error);});
chrome.runtime.onStartup.addListener(()=>serial(restoreAlarm).catch(console.error));
chrome.runtime.onInstalled.addListener(()=>serial(async()=>{const j=await get();if(j&&ACTIVE.has(j.status)&&j.schema!==2){await chrome.alarms.clear(ALARM);await save({...j,status:'cancelled',detail:'upgrade'});}else await restoreAlarm();}).catch(console.error));
chrome.runtime.onMessage.addListener((m,s,reply)=>{if(s.id!==chrome.runtime.id)return false;serial(async()=>{
 if(m.type==='probe'){const id=targetId(m.url);if(!id)throw Error('invalidUrl');return inject(id,'',true);}
 if(m.type==='schedule'||m.type==='now'){
  const id=targetId(m.url),when=m.type==='now'?Date.now():Number(m.when),message=String(m.message||'').trim(),interval=Number(m.interval),hours=Number(m.hours);
  if(!id||!Number.isFinite(when)||(m.type!=='now'&&when<Date.now()+10000)||!message||message.length>1000||/[\r\n]/.test(message)||!Number.isInteger(interval)||interval<1||interval>30||!Number.isFinite(hours)||hours<1||hours>48)throw Error('invalidFields');
  const old=await get();if(old&&ACTIVE.has(old.status))throw Error('activePlan');
  const check=await inject(id,'',true);if(check.status!=='checked')throw Error(check.detail);
  const job=await save({schema:2,id,url:m.url,when,message,interval,hours,deadline:when+hours*3600000,nextRetry:when,checks:0,clicks:0,baseline:null,status:'scheduled',detail:'waitStart'});await chrome.alarms.clear(ALARM);
  if(m.type==='now') {await alarm(Date.now()+1000);return job;}
  await alarm(when);return job;
 }
 if(m.type==='cancel'){await chrome.alarms.clear(ALARM);const job=await get();if(job&&ACTIVE.has(job.status))return save({...job,status:'cancelled',detail:'cancelDetail',finished:Date.now()});return job;}
 if(m.type==='status')return get();throw Error('unknownAction');
 }).then(value=>reply({ok:true,value}),e=>reply({ok:false,error:String(e.message||e)}));return true;});
