"""Mock ChatGPT UI in an about:blank page. No live requests or real messages."""
import os, re, pathlib
from playwright.sync_api import sync_playwright
ROOT=pathlib.Path(__file__).resolve().parents[1]
worker=(ROOT/'extension/worker.js').read_text()
page_action=worker[worker.index('async function pageAction('):worker.index('async function inject(')]
# Fixture-only origin/path substitution and clock acceleration for the 18-second uncertainty/rejection loop.
page_action=page_action.replace("location.origin==='https://chatgpt.com'","true").replace("location.pathname.match", "window.fixturePath.match").replace('Date.now()+18000','Date.now()+350').replace('waitChange(650)','waitChange(40)').replace('waitChange(700)','waitChange(30)')
ID='11111111-2222-4333-8444-555555555555'; URL='http://127.0.0.1:8765/c/'+ID
HTML='''<!doctype html><html><body><main id="history"></main><form><textarea id="prompt-textarea"></textarea><button type="button" id="composer-submit-button" data-testid="send-button" aria-label="Send message" disabled>Send</button></form><script>
window.clicks=0;window.behavior='accept';const e=document.querySelector('textarea'),b=document.querySelector('button');b.onclick=()=>{window.clicks++;if(window.behavior==='accept'){let p=document.createElement('p');p.dataset.messageAuthorRole='user';p.dataset.messageId='message-'+window.clicks;p.textContent=e.value;document.querySelector('main').append(p);e.value='';}else if(window.behavior==='reject'){let p=document.createElement('p');p.setAttribute('role','alert');p.textContent='You have reached your usage limit';document.body.append(p);}else if(window.behavior==='reset'){let p=document.createElement('p');p.setAttribute('role','status');p.textContent='Usage limit resets at 03:00';document.body.append(p);}};
</script></body></html>'''
with sync_playwright() as pw:
    opts={'headless':True,'args':['--no-sandbox']}
    if os.getenv('CHROMIUM_PATH'):opts['executable_path']=os.environ['CHROMIUM_PATH']
    browser=pw.chromium.launch(**opts);page=browser.new_page()
    def reset():
        page.goto('about:blank');page.set_content(HTML);page.evaluate('(id)=>window.fixturePath="/c/"+id',ID);page.evaluate('window.action=('+page_action.strip()+')')
    def run(base=None,probe=False,id=ID):return page.evaluate('([id,base,probe])=>window.action(id,"Continue",probe,base)',[id,base,probe])
    reset();assert run(probe=True)['status']=='checked';assert page.locator('textarea').input_value()==''
    r=run();assert r['status']=='waiting' and page.locator('textarea').input_value()=='Continue' and page.evaluate('clicks')==0
    page.evaluate('document.querySelector("button").disabled=false');a=run(r['baseline']);assert a['status']=='submitted' and page.evaluate('clicks')==1
    assert run(r['baseline'])['status']=='submitted' and page.evaluate('clicks')==1
    print('PASS disabled -> retry -> submitted -> no duplicate')
    reset();page.evaluate('document.querySelector("button").disabled=false;behavior="reject"');r=run();assert r['status']=='waiting' and r['detail']=='quotaRetry';page.evaluate('behavior="accept"');assert run(r['baseline'])['status']=='submitted';print('PASS explicit quota rejection -> retry')
    reset();page.evaluate('document.querySelector("button").disabled=false;behavior="reset"');r=run();assert r['status']=='unknown';print('PASS generic reset notice is not explicit rejection')
    reset();r=run();page.locator('textarea').fill('manual draft');assert run(r['baseline'])['status']=='blocked' and page.evaluate('clicks')==0;print('PASS modified draft stops')
    reset();page.locator('textarea').fill('existing');assert run()['status']=='blocked';assert page.locator('textarea').input_value()=='existing';print('PASS existing draft preserved')
    reset();assert run(id='99999999-2222-4333-8444-555555555555')['detail']=='idMismatch';print('PASS wrong chat blocked')
    reset();page.evaluate('document.querySelector("button").disabled=false;behavior="silent"');r=run();assert r['status']=='unknown' and page.evaluate('clicks')==1;print('PASS ambiguous click stops')
    reset();page.evaluate('const b=document.querySelector("button");b.id="other";b.removeAttribute("data-testid");b.setAttribute("aria-label","Nachricht senden");b.disabled=false');assert run()['status']=='submitted';print('PASS German send label')
    reset();page.evaluate('const b=document.querySelector("button");b.dataset.testid="stop-button";b.setAttribute("aria-label","Arrêter la génération");b.disabled=false');assert run()['status']=='blocked';print('PASS generating stop button')
    browser.close()
