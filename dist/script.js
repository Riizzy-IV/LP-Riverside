const toggle=document.querySelector('.menu-toggle');
const nav=document.querySelector('#navigation');
const dialog=document.querySelector('#preview-dialog');
toggle.addEventListener('click',()=>{const open=toggle.getAttribute('aria-expanded')!=='true';toggle.setAttribute('aria-expanded',String(open));nav.classList.toggle('open',open)});
document.querySelectorAll('[data-preview]').forEach(button=>button.addEventListener('click',event=>{event.preventDefault();nav.classList.remove('open');toggle.setAttribute('aria-expanded','false');dialog.showModal()}));
document.querySelectorAll('.close,.close-dialog').forEach(button=>button.addEventListener('click',()=>dialog.close()));
dialog.addEventListener('click',event=>{if(event.target===dialog){const r=dialog.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)dialog.close()}});

document.querySelectorAll('a[href="#sobre"], a[href="#lazer"], a[href="#video-conceito"], a[href="#localizacao"], a[href="#contato"]').forEach(link=>link.addEventListener('click',()=>{nav.classList.remove('open');toggle.setAttribute('aria-expanded','false')}));

const track=document.querySelector('.gallery-track');
const cards=[...track.querySelectorAll('.gallery-card')];
const previous=document.querySelector('.gallery-arrow.previous');
const next=document.querySelector('.gallery-arrow.next');
const motion=window.matchMedia('(prefers-reduced-motion: reduce)');
function galleryStep(direction){const gap=parseFloat(getComputedStyle(track).gap)||0;track.scrollBy({left:direction*(cards[0].getBoundingClientRect().width+gap),behavior:motion.matches?'instant':'smooth'});}
previous.addEventListener('click',()=>galleryStep(-1));next.addEventListener('click',()=>galleryStep(1));
track.addEventListener('keydown',event=>{if(event.key==='ArrowRight'||event.key==='ArrowLeft'){event.preventDefault();galleryStep(event.key==='ArrowRight'?1:-1);}});
function updateGallery(){previous.disabled=track.scrollLeft<=2;next.disabled=track.scrollLeft>=track.scrollWidth-track.clientWidth-2;}
track.addEventListener('scroll',updateGallery,{passive:true});window.addEventListener('resize',updateGallery);
requestAnimationFrame(()=>{const gap=parseFloat(getComputedStyle(track).gap)||0;track.scrollLeft=cards[0].getBoundingClientRect().width+gap;updateGallery();});

const condoTabs=[...document.querySelectorAll('.condominium-tabs [role=tab]')];
function selectCondoTab(tab){condoTabs.forEach(t=>{const selected=t===tab;t.setAttribute('aria-selected',String(selected));t.tabIndex=selected?0:-1;document.getElementById(t.getAttribute('aria-controls')).hidden=!selected;});tab.focus();}
condoTabs.forEach((tab,index)=>{tab.addEventListener('click',()=>selectCondoTab(tab));tab.addEventListener('keydown',event=>{if(event.key==='ArrowRight'||event.key==='ArrowLeft'){event.preventDefault();const dir=event.key==='ArrowRight'?1:-1;selectCondoTab(condoTabs[(index+dir+condoTabs.length)%condoTabs.length]);}});});

const heroVideo=document.querySelector('.hero-image');
if(heroVideo){heroVideo.muted=true;const tryPlay=()=>heroVideo.play().catch(()=>{});tryPlay();document.addEventListener('visibilitychange',()=>{if(!document.hidden)tryPlay();});['touchstart','click'].forEach(evt=>document.addEventListener(evt,tryPlay,{once:true,passive:true}));}

const conceptPlayer=document.querySelector('.concept-player');
if(conceptPlayer){const conceptVideo=conceptPlayer.querySelector('.concept-video');const conceptPlay=conceptPlayer.querySelector('.concept-play');conceptPlay.addEventListener('click',()=>{conceptPlayer.classList.add('is-playing');conceptVideo.setAttribute('controls','');conceptVideo.play();});conceptVideo.addEventListener('ended',()=>{conceptPlayer.classList.remove('is-playing');conceptVideo.removeAttribute('controls');conceptVideo.currentTime=0;});}
