"""Synthetic test. All requests intercepted; no real study attempts or PDFs."""
import hashlib, os, tempfile
from pathlib import Path
from urllib.parse import urlparse
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1]
base='https://concurso-estudo.leoruas.workers.dev'
contest='camara-2026'
def pdf(marker):
    # Minimal synthetic 3-page PDF; no original exam content.
    parts=[b'<< /Type /Catalog /Pages 2 0 R >>',b'<< /Type /Pages /Kids [3 0 R 4 0 R 5 0 R] /Count 3 >>']
    parts += [b'<< /Type /Page /Parent 2 0 R /MediaBox [0 0 100 100] >>']*3
    result=b'%PDF-1.4\n% '+marker+b'\n'; offsets=[]
    for i, obj in enumerate(parts,1):
        offsets.append(len(result));result+=f'{i} 0 obj\n'.encode()+obj+b'\nendobj\n'
    xref=len(result)
    result+=b'xref\n0 6\n0000000000 65535 f \n'+b''.join(f'{o:010d} 00000 n \n'.encode() for o in offsets)
    return result+f'trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n{xref}\n%%EOF\n'.encode()
doc1,doc2=pdf(b'fixture A'),pdf(b'fixture B')
def q(i,doc=None):
    item=dict(id='fixture-'+str(i),concursoId=contest,subjectId='fixture',subjectName='Fixture',format='CE',statement='Enunciado sintético '+str(i),correctAnswer='C',explanation='Gabarito sintético.')
    if doc:
        name='fixture-A.pdf' if doc==doc1 else 'fixture-B.pdf'
        u='https://cdn.cebraspe.org.br/fixture/'+name
        item['officialSource']=dict(numero=i+1,presentation='inline-licensed',url=u+'#page=3',textoBaseUrl=u+'#page=1',textoBasePagina=1,contextReader=dict(sha256=hashlib.sha256(doc).hexdigest(),contextPage=1,itemPage=3,contextEndPage=2))
    return item
bank=[q(0,doc1),q(1,doc1),q(2,doc2),q(3)]
# Metadata-only audited item; fallback derived from the same validated original.
bank[1]['officialSource'].pop('textoBaseUrl')
bank[1]['officialSource'].pop('textoBasePagina')
def file(doc):return dict(name='fixture.pdf',mimeType='application/pdf',buffer=doc)
with sync_playwright() as p:
    engine=getattr(p,os.environ.get('BROWSER_ENGINE','webkit'))
    options={'headless':True}
    if os.environ.get('BROWSER_EXECUTABLE'):options['executable_path']=os.environ['BROWSER_EXECUTABLE']
    profile=tempfile.TemporaryDirectory(prefix='migo-context-reader-fixture-')
    browser=engine.launch_persistent_context(profile.name,viewport={'width':390,'height':820},**options)
    page=browser.new_page()
    posted=[]; outside=[]; authenticated=True
    def route(r):
        u=urlparse(r.request.url); path=u.path
        if u.netloc!=urlparse(base).netloc:
            outside.append(r.request.url);return r.abort()
        if path=='/v1/session':return r.fulfill(status=200 if authenticated else 401,json={})
        if path.endswith('/study/unified'):return r.fulfill(json={'adaptive':{'asOf':'2027-01-01','exposedQuestionIds':[]}})
        if path.endswith('/study/camara-official') or path.endswith('/study/cgu-catalog'):return r.fulfill(json={'version':1,'concursoId':contest,'questions':[]})
        if path=='/v1/study/quiz':
            attempts=(r.request.post_data_json or {}).get('attempts',[])
            posted.extend(attempts)
            assert all(a['mode']=='reteste' for a in attempts)
            return r.fulfill(json={'ok':True,'attemptIds':[a['id'] for a in attempts]})
        if path.startswith('/v1/'):
            assert r.request.method=='GET';return r.fulfill(json={})
        if path=='/manifest.json':return r.fulfill(json=[])
        if path=='/data/questoes-publicas.json':return r.fulfill(json={'version':1,'contests':[{'id':contest,'nome':'Câmara fictícia'}],'questions':bank})
        if path=='/data/avaliacao-reservada-camara-2026.json':return r.fulfill(json={'schemaVersion':1,'contestId':contest,'reservedQuestionIds':[]})
        if path=='/data/catalogo-materias-por-concurso.json':return r.fulfill(json={'contests':[{'concursoId':contest,'subjects':[]}]})
        f=root/path.lstrip('/')
        return r.fulfill(path=f) if f.is_file() else r.fulfill(status=404)
    page.route('**/*',route)
    page.goto(base+'/questoes.html#concurso='+contest+'&correcao=final&questoes='+','.join(i['id'] for i in bank))
    page.get_by_role('button',name='Iniciar bateria independente (4)').click()
    reader=page.locator('#qs-context-reader');frame=reader.locator('iframe')
    def number(i):page.get_by_text(f'Questão {i} / 4',exact=True).wait_for()
    def page_hash(i):
        page.wait_for_function(f"document.querySelector('#qs-context-reader iframe').src.endsWith('#page={i}')")
    def answer_next():
        page.locator('input[name=qs-answer][value=C]').check()
        page.locator('#qs-answer-form button[type=submit]').click()
        page.locator('#qs-pending').wait_for()
        assert not page.locator('#qs-feedback').is_visible()
        page.locator('#qs-next').click()
    number(1);reader.wait_for();assert frame.is_hidden()
    reader.locator('input[type=file]').set_input_files(file(doc2))
    reader.get_by_text('Este PDF não corresponde',exact=False).wait_for()
    assert frame.is_hidden() and len(posted)==0
    reader.locator('input[type=file]').set_input_files(file(doc1));page_hash(1)
    reader.get_by_role('button',name='Texto seguinte').click();page_hash(2)
    reader.get_by_role('button',name='Página do item').click();page_hash(3)
    answer_next();number(2);page_hash(1)
    assert reader.get_by_text('Abrir texto-base no caderno original').get_attribute('href').endswith('#page=1')
    answer_next();number(3);assert frame.is_hidden()
    assert not reader.get_by_role('checkbox').is_checked()
    reader.get_by_role('checkbox').check()
    reader.locator('input[type=file]').set_input_files(file(doc2));page_hash(1)
    reader.get_by_text('Cópia local guardada neste navegador.',exact=False).wait_for()
    page.reload();number(3);page_hash(1)
    assert reader.get_by_role('checkbox').is_checked()
    reader.get_by_role('button',name='Remover PDF local').click();assert frame.is_hidden()
    reader.get_by_text('PDF removido deste navegador.').wait_for()
    page.reload();number(3);reader.get_by_text('Aguardando o PDF original.',exact=False).wait_for();assert frame.is_hidden()
    # Inject corrupt cached bytes under the expected hash in this disposable fixture only.
    page.evaluate("(key)=>new Promise((resolve,reject)=>{const req=indexedDB.open('camara-local-pdf-reader-v1',1);req.onsuccess=()=>{const db=req.result;const tx=db.transaction('originals','readwrite');tx.objectStore('originals').put(new Blob(['%PDF-not-the-right-PDF'],{type:'application/pdf'}),key);tx.oncomplete=()=>{db.close();resolve()};tx.onerror=reject;};req.onerror=reject;})",hashlib.sha256(doc2).hexdigest())
    page.reload();number(3);reader.get_by_text('Cache não conferido;',exact=False).wait_for();assert frame.is_hidden()
    answer_next();number(4);assert reader.is_hidden()
    answer_next();page.locator('#qs-summary').wait_for();assert reader.is_hidden()
    assert len({a['id'] for a in posted})==4
    assert not [u for u in outside if 'cdn.cebraspe' in u]
    # No authorized private data with logged-out state, wrong documented source or unverified text:
    page.evaluate("(q)=>window.quizContextReader.show(document.querySelector('#qs-context-reader'),q,false,x=>new URL(x))",bank[0])
    assert reader.is_hidden()
    bad=q(7,doc1);bad['officialSource']['textoBaseUrl']='https://example.test/unrelated.pdf#page=1'
    page.evaluate("(q)=>window.quizContextReader.show(document.querySelector('#qs-context-reader'),q,true,x=>new URL(x))",bad)
    assert reader.is_hidden()
    bad_page=q(70,doc1);bad_page['officialSource']['url']=bad_page['officialSource']['url'].replace('#page=3','#page=2')
    page.evaluate("(q)=>window.quizContextReader.show(document.querySelector('#qs-context-reader'),q,true,x=>new URL(x))",bad_page)
    assert reader.is_hidden()
    unsafe=q(8,doc1);unsafe['officialSource']['contextReader']['authorizedText']={'text':'<strong>texto não autorizado</strong>','verified':True}
    page.evaluate("(q)=>window.quizContextReader.show(document.querySelector('#qs-context-reader'),q,true,x=>new URL(x))",unsafe)
    assert not reader.get_by_text('Texto-base autorizado e conferido').is_visible()
    safe=q(9,doc1);safe['officialSource']['contextReader']['authorizedText']={'text':'<strong>texto autorizado sintético</strong>','verified':True,'authorized':True}
    page.evaluate("(q)=>window.quizContextReader.show(document.querySelector('#qs-context-reader'),q,true,x=>new URL(x))",safe)
    assert reader.locator('.qs-reader-text').text_content()=='<strong>texto autorizado sintético</strong>'
    assert reader.locator('.qs-reader-text strong').count()==0
    browser.close();profile.cleanup()
    print('PASS: synthetic independent items; local hash verification, shared-book navigation, cross-document isolation, reload, removal, correction deferred, no PDF upload')
