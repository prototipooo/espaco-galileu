'use strict';
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const wa=text=>'https://wa.me/5592984729480?text='+encodeURIComponent(text);
$$('[data-whatsapp]').forEach(a=>a.href=wa('Olá! Conheci o Espaço Galileu pelo site e gostaria de consultar um horário.'));
const motion=matchMedia('(prefers-reduced-motion: reduce)');
let paused=motion.matches;
function setMotion(){document.body.classList.toggle('paused',paused);$('#motion-toggle').textContent=paused?'Ativar animações':'Pausar animações';$('#motion-toggle').setAttribute('aria-pressed',String(paused));}
setMotion();$('#motion-toggle').onclick=()=>{paused=!paused;setMotion()};
if('IntersectionObserver' in window){document.body.classList.add('js-motion');const reveal=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');reveal.unobserve(e.target)}}),{threshold:.07});$$('.reveal').forEach(e=>reveal.observe(e));}
const menu=$('.menu-button'),nav=$('#navigation');
function closeMenu(){nav.classList.remove('open');menu.setAttribute('aria-expanded','false')}
menu.onclick=()=>{const open=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',String(open));nav.classList.toggle('open',open)};
$$('#navigation a').forEach(a=>a.addEventListener('click',closeMenu));
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()});
const services={
gel:{title:'Comprimento e desenho.',description:'Unhas em gel com diferentes formatos e decorações. Envie a referência que você gosta para conversar sobre o seu próximo atendimento.',image:'gel.webp',alt:'Unhas em gel com pontas decoradas e contornos dourados',cta:'Consultar unhas em gel',message:'Olá! Gostaria de consultar um horário para unhas em gel.'},
manutencao:{title:'Hora de renovar o gel.',description:'A manutenção faz parte do cuidado com as unhas em gel. Conte quando foi a última aplicação e envie uma foto para combinar o atendimento.',image:'manutencao.webp',alt:'Resultado de manutenção de unhas em gel de Marie Bravo',cta:'Agendar manutenção',message:'Olá! Gostaria de agendar uma manutenção de unhas em gel.'},
blindagem:{title:'Sobre a unha natural.',description:'A blindagem é feita sobre a unha natural. Converse com Marie sobre o acabamento e a decoração que você quer usar.',image:'blindagem.webp',alt:'Blindagem de unha natural com decoração branca e dourada',cta:'Consultar blindagem',message:'Olá! Gostaria de saber sobre blindagem de unha natural.'},
postica:{title:'Postiça realista.',description:'Uma opção para mudar o comprimento e o acabamento. Escolha uma referência e consulte as possibilidades para as suas unhas.',image:'postica.webp',alt:'Postiça realista, trabalho publicado por Marie Bravo',cta:'Consultar postiça realista',message:'Olá! Gostaria de consultar o atendimento de postiça realista.'},
pedicure:{title:'Atendimento para os pés.',description:'O Espaço Galileu também tem atendimento de pedicure. Consulte os horários e combine o serviço pelo WhatsApp.',image:'pedicure.jpg',alt:'Pedicure com esmaltação vermelha, trabalho do Espaço Galileu',cta:'Agendar pedicure',message:'Olá! Gostaria de agendar um atendimento de pedicure.'},
cabelo:{title:'Progressiva capilar.',description:'Para conversar sobre a progressiva, conte como está seu cabelo e quais procedimentos já fez. O espaço orienta sobre o atendimento antes do agendamento.',image:'progressiva.webp',alt:'Cabelo após progressiva capilar publicada pelo Espaço Galileu',cta:'Consultar progressiva',message:'Olá! Gostaria de consultar o atendimento de progressiva capilar.'}
};
const tabs=$$('[data-service]'),panel=$('#service-panel');
function activate(tab){const s=services[tab.dataset.service];tabs.forEach(t=>{t.setAttribute('aria-selected',String(t===tab));t.tabIndex=t===tab?0:-1});panel.setAttribute('aria-labelledby',tab.id);$('#service-title').textContent=s.title;$('#service-description').textContent=s.description;$('#service-cta').textContent=s.cta;$('#service-cta').href=wa(s.message);const img=$('#service-image');img.hidden=!s.image;$('.pedicure-visual').hidden=!!s.image;if(s.image){img.src='assets/'+s.image;img.alt=s.alt}panel.classList.remove('changing');void panel.offsetWidth;panel.classList.add('changing')}
tabs.forEach((t,i)=>{t.onclick=()=>activate(t);t.onkeydown=e=>{let next;if(['ArrowDown','ArrowRight'].includes(e.key))next=(i+1)%tabs.length;if(['ArrowUp','ArrowLeft'].includes(e.key))next=(i-1+tabs.length)%tabs.length;if(e.key==='Home')next=0;if(e.key==='End')next=tabs.length-1;if(next!==undefined){e.preventDefault();tabs[next].focus();activate(tabs[next])}}});
const gallery=$('.gallery');function updateGallery(){$('#previous').disabled=gallery.scrollLeft<5;$('#next').disabled=gallery.scrollLeft>=gallery.scrollWidth-gallery.clientWidth-5}
function step(dir){gallery.scrollBy({left:dir*(gallery.querySelector('figure').getBoundingClientRect().width+24),behavior:paused?'instant':'smooth'})}
$('#previous').onclick=()=>step(-1);$('#next').onclick=()=>step(1);gallery.addEventListener('scroll',updateGallery,{passive:true});window.addEventListener('resize',updateGallery);updateGallery();
const viewer=$('#viewer'),viewerImg=$('#viewer img'),loading=$('#viewer .loading');let origin;
$$('.photo-button').forEach(b=>b.onclick=()=>{origin=b;loading.hidden=false;loading.textContent='Carregando foto…';viewerImg.onload=()=>loading.hidden=true;viewerImg.onerror=()=>loading.textContent='Não foi possível carregar a foto.';viewerImg.src=b.dataset.photo;viewerImg.alt=b.dataset.caption;$('#viewer p').textContent=b.dataset.caption;viewer.showModal();document.body.classList.add('modal-open');if(viewerImg.complete&&viewerImg.naturalWidth)loading.hidden=true});
$('.close-viewer').onclick=()=>viewer.close();viewer.addEventListener('click',e=>{if(e.target===viewer){const r=viewer.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)viewer.close()}});viewer.addEventListener('close',()=>{document.body.classList.remove('modal-open');origin?.focus()});
$('#load-map').onclick=()=>{const box=$('#map-view'),frame=document.createElement('iframe');frame.title='Localização do Espaço Galileu, Avenida Nepal, 15, Manaus';frame.src='https://maps.google.com/maps?q='+encodeURIComponent('Avenida Nepal 15 Nova Cidade Manaus AM')+'&z=17&output=embed';frame.referrerPolicy='strict-origin-when-cross-origin';box.classList.add('loading-map');frame.onload=()=>box.classList.remove('loading-map');box.replaceChildren(frame);setTimeout(()=>box.classList.remove('loading-map'),12000)};
let framePending=false;function onScroll(){if(framePending)return;framePending=true;requestAnimationFrame(()=>{framePending=false;const hero=$('.hero'),belowHero=hero.getBoundingClientRect().bottom<100;$('.mobile-book').classList.toggle('show',belowHero);if(!paused&&innerWidth>700){$('.hero-photo').style.setProperty('--parallax',Math.min(scrollY*.045,28)+'px')}})}
window.addEventListener('scroll',onScroll,{passive:true});onScroll();
window.addEventListener('pageshow',()=>window.scrollTo({top:0,left:0,behavior:'instant'}));

// Real finishes: a photograph selector with optional automatic rotation.
const finishes=[
{image:'blindagem.webp',label:'Francesinha com detalhes dourados',alt:'Blindagem de unha natural com pontas brancas e detalhes dourados'},
{image:'nude.webp',label:'Nude com acabamento quadrado',alt:'Unhas nude com acabamento quadrado, feitas no Espaço Galileu'},
{image:'cor.webp',label:'Esmaltação rosa e brilho',alt:'Esmaltação rosa publicada pelo Espaço Galileu'},
{image:'postica.webp',label:'Postiça realista em azul',alt:'Postiça realista com esmaltação azul e detalhes dourados'}
];
const finishButtons=$$('[data-finish]'),heroPicture=$('.hero-photo'),heroImage=$('.hero-photo>img'),photoToggle=$('.hero-motion');
let currentFinish=0,photoPaused=false,photoTimer,photoVersion=0,heroInView=true;
function photoState(){const stop=paused||photoPaused||!heroInView||document.hidden;heroPicture.classList.toggle('hold',stop);photoToggle.textContent=photoPaused?'Ativar fotos':'Pausar fotos';photoToggle.setAttribute('aria-label',photoPaused?'Ativar troca de fotos':'Pausar troca de fotos');photoToggle.setAttribute('aria-pressed',String(photoPaused));clearTimeout(photoTimer);if(!stop)photoTimer=setTimeout(()=>showFinish((currentFinish+1)%finishes.length),6500)}
async function showFinish(index){const version=++photoVersion,s=finishes[index],preload=new Image();preload.src='assets/'+s.image;try{await preload.decode()}catch{return}if(version!==photoVersion)return;heroPicture.classList.add('switching');setTimeout(()=>{if(version!==photoVersion)return;currentFinish=index;heroImage.src=preload.src;heroImage.alt=s.alt;$('.hero-photo figcaption span').textContent=s.label;finishButtons.forEach((b,i)=>{b.classList.toggle('active',i===index);b.setAttribute('aria-pressed',String(i===index))});heroPicture.classList.remove('switching');const progress=$('.photo-progress span');progress.style.animation='none';void progress.offsetWidth;progress.style.animation='';photoState()},paused?0:240)}
finishButtons.forEach((b,i)=>b.onclick=()=>{photoPaused=true;showFinish(i);photoState()});
photoToggle.onclick=()=>{photoPaused=!photoPaused;photoState()};
$('#motion-toggle').addEventListener('click',photoState);
motion.addEventListener('change',e=>{paused=e.matches;setMotion();photoState()});
document.addEventListener('visibilitychange',photoState);
if('IntersectionObserver' in window)new IntersectionObserver(es=>{heroInView=es[0].isIntersecting;photoState()},{threshold:.15}).observe($('.hero'));
photoState();
window.addEventListener('scroll',()=>{const length=document.documentElement.scrollHeight-innerHeight;$('.header').style.setProperty('--read-progress',(length?scrollY/length*100:0)+'%')},{passive:true});
gallery.addEventListener('scroll',()=>{const items=$$('.gallery figure'),width=items[0].getBoundingClientRect().width,position=Math.min(items.length,Math.round(gallery.scrollLeft/(width+24))+1);$('.gallery-status').textContent=position+' / '+items.length+' · trabalhos do espaço'},{passive:true});
