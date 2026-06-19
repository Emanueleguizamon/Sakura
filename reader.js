const params=new URLSearchParams(window.location.search);
const volume=params.get('tomo')==='2'?'2':'1';
const volumeData={
  '1':{total:24,folder:'tomo1',pdf:'assets/tomo1.pdf',titles:{es:'Tomo 1 · El primer día que no quería llegar',en:'Volume 1 · The first day that never should have arrived',jp:'第1巻 · 来てほしくなかった最初の日'}},
  '2':{total:19,folder:'tomo2',pdf:'assets/tomo2.pdf',titles:{es:'Tomo 2 · El segundo día',en:'Volume 2 · The second day',jp:'第2巻 · 二日目'}}
};
const cfg=volumeData[volume];
let total=cfg.total;
let current=1;
let readerLang=localStorage.getItem('sakura-lang')||'es';
const img=document.getElementById('mangaPage');
const counter=document.getElementById('pageCounter');
const select=document.getElementById('pageSelect');
const subtitle=document.getElementById('readerSubtitle');
const pdfDownload=document.getElementById('pdfDownload');
document.getElementById('tabTomo'+volume)?.classList.add('active');
pdfDownload.href=cfg.pdf;
const readerTranslations={
  es:{back:'← Volver al sitio',prev:'◀ Anterior',next:'Siguiente ▶',page:'Página',fullscreen:'Pantalla completa',jump:'Ir a página',download:'Descargar PDF'},
  en:{back:'← Back to site',prev:'◀ Previous',next:'Next ▶',page:'Page',fullscreen:'Fullscreen',jump:'Go to page',download:'Download PDF'},
  jp:{back:'← サイトへ戻る',prev:'◀ 前へ',next:'次へ ▶',page:'ページ',fullscreen:'全画面',jump:'ページへ移動',download:'PDFをダウンロード'}
};
function buildSelect(){select.innerHTML='';for(let i=1;i<=total;i++){const o=document.createElement('option');o.value=i;select.appendChild(o)}}
function applyReaderLanguage(lang){
  readerLang=lang;
  const t=readerTranslations[lang]||readerTranslations.es;
  document.documentElement.lang=lang==='jp'?'ja':lang;
  document.querySelectorAll('[data-i18n]').forEach(el=>{const key=el.dataset.i18n;if(t[key])el.innerHTML=t[key];});
  document.querySelectorAll('[data-lang]').forEach(btn=>btn.classList.toggle('active',btn.dataset.lang===lang));
  document.getElementById('prevTop').textContent=t.prev;
  document.getElementById('prevBottom').textContent=t.prev;
  document.getElementById('nextTop').textContent=t.next;
  document.getElementById('nextBottom').textContent=t.next;
  pdfDownload.textContent=t.download;
  subtitle.textContent=cfg.titles[lang]||cfg.titles.es;
  [...select.options].forEach((o,idx)=>o.textContent=`${t.page} ${idx+1}`);
  localStorage.setItem('sakura-lang',lang);
  updateCounter();
}
function updateCounter(){const t=readerTranslations[readerLang]||readerTranslations.es;counter.textContent=`${t.page} ${current} / ${total}`;}
function showPage(n){current=Math.min(total,Math.max(1,n));const num=String(current).padStart(2,'0');img.src=`assets/manga/${cfg.folder}/pagina-${num}.jpg`;img.alt=`${readerTranslations[readerLang].page} ${current} · Tomo ${volume}`;updateCounter();select.value=current;window.scrollTo({top:0,behavior:'smooth'})}
['prevTop','prevBottom'].forEach(id=>document.getElementById(id).onclick=()=>showPage(current-1));
['nextTop','nextBottom'].forEach(id=>document.getElementById(id).onclick=()=>showPage(current+1));
select.onchange=()=>showPage(Number(select.value));
document.getElementById('fullscreenBtn').onclick=()=>{if(img.requestFullscreen)img.requestFullscreen()};
document.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')showPage(current-1);if(e.key==='ArrowRight')showPage(current+1)});
document.querySelectorAll('[data-lang]').forEach(btn=>btn.addEventListener('click',()=>applyReaderLanguage(btn.dataset.lang)));
buildSelect();applyReaderLanguage(readerLang);showPage(1);
