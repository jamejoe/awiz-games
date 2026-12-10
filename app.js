'use strict';
const $ = (s, root=document) => root.querySelector(s);
const $$ = (s, root=document) => [...root.querySelectorAll(s)];
const header=$('#header');
const menuButton=$('.menu-toggle');
const mobileNav=$('#mobile-nav');
function setMenu(open){menuButton.setAttribute('aria-expanded',String(open));menuButton.setAttribute('aria-label',open?'메뉴 닫기':'메뉴 열기');mobileNav.hidden=!open;header.classList.toggle('menu-open',open);}
menuButton.addEventListener('click',()=>setMenu(menuButton.getAttribute('aria-expanded')!=='true'));
$$('a',mobileNav).forEach(a=>a.addEventListener('click',()=>setMenu(false)));
document.addEventListener('keydown',e=>{if(e.key==='Escape'){setMenu(false)}});
document.addEventListener('click',e=>{if(!header.contains(e.target)&&!mobileNav.contains(e.target))setMenu(false)});
window.addEventListener('scroll',()=>header.classList.toggle('scrolled',scrollY>90),{passive:true});
window.addEventListener('resize',()=>{if(innerWidth>760)setMenu(false)});
header.classList.toggle('scrolled',scrollY>90);
$('#year').textContent=new Date().getFullYear();
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
if(!reduced.matches&&'IntersectionObserver' in window){document.body.classList.add('js-motion');const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target)}}),{threshold:.08});$$('.section-heading,.featured-game,.world-copy,.studio-grid,.contact-layout').forEach(el=>{el.classList.add('reveal');observer.observe(el)})}
const motionButton=$('#motion-toggle');motionButton.addEventListener('click',()=>{const paused=document.body.classList.toggle('motion-paused');motionButton.textContent=paused?'▷':'Ⅱ';motionButton.setAttribute('aria-pressed',String(paused));motionButton.setAttribute('aria-label',paused?'배경 움직임 재생':'배경 움직임 일시 정지')});
if(reduced.matches)motionButton.hidden=true;
const screens=[{src:'assets/shot-cart.webp',title:'동네 분식집, 오늘도 장사 시작',alt:'포장마차 앞에 선 최사장'},{src:'assets/shot-merge.webp',title:'합치고 또 합쳐 12단계 분식까지',alt:'분식 재료를 합치는 머지 판'},{src:'assets/shot-wreath.webp',title:'사전 등록하면 개업 화환이 와요',alt:'가게 앞에 놓인 개업 화환'},{src:'assets/shot-story.webp',title:'손님마다 사연이 있어요',alt:'포장마차에 앉은 손님들'},{src:'assets/shot-truck.webp',title:'만물트럭에서 골라 내 가게를 꾸며요',alt:'가구를 싣고 온 만물트럭'}];
const featureIndexes={merge:1,decorate:4,staff:3};
function selectFeature(button){$$('.feature-tab').forEach(b=>{const active=b===button;b.classList.toggle('active',active);b.setAttribute('aria-selected',String(active));b.tabIndex=active?0:-1});const index=featureIndexes[button.dataset.feature];const screen=screens[index];$('#feature-image').src=screen.src;$('#feature-image').alt=screen.alt;$('#feature-panel').setAttribute('aria-labelledby',button.id);$('.screen-button').dataset.gallery=String(index);$('.screen-button').setAttribute('aria-label',screen.title+' 크게 보기')}
$$('.feature-tab').forEach((b,i,all)=>{b.addEventListener('click',()=>selectFeature(b));b.addEventListener('keydown',e=>{let next=i;if(e.key==='ArrowDown'||e.key==='ArrowRight')next=(i+1)%all.length;else if(e.key==='ArrowUp'||e.key==='ArrowLeft')next=(i-1+all.length)%all.length;else if(e.key==='Home')next=0;else if(e.key==='End')next=all.length-1;else return;e.preventDefault();all[next].focus();selectFeature(all[next])})});
const characterData={grandma:{alt:'꽃무늬 조끼를 입고 웃는 동네 할머니',caption:'정겨운 웃음이 반가운, 우리 동네 단골.'},student:{alt:'책가방을 메고 졸린 표정을 짓는 학생',caption:'길었던 밤 뒤에 찾아온, 든든한 한 끼.'},worker:{alt:'정장을 입고 분식을 먹는 회사원',caption:'바쁜 하루 사이, 잠깐의 맛있는 쉼표.'}};
$$('[data-character]').forEach(b=>b.addEventListener('click',()=>{const key=b.dataset.character;$$('[data-character]').forEach(el=>{el.classList.toggle('selected',el===b);el.setAttribute('aria-pressed',String(el===b))});$('#character-image').src=`assets/${key}.webp`;$('#character-image').alt=characterData[key].alt;$('#character-caption').textContent=characterData[key].caption}));
const mergeSelected=new Set();let merged=false;
$$('[data-piece]').forEach(b=>b.addEventListener('click',()=>{if(merged)return;const key=b.dataset.piece;if(mergeSelected.has(key)){mergeSelected.delete(key);b.classList.remove('selected')}else{mergeSelected.add(key);b.classList.add('selected')}if(mergeSelected.size===2){merged=true;$('#merge-result').innerHTML='<img src="assets/food-2.webp" alt="합쳐서 완성한 컵 떡볶이">';$('#merge-feedback').textContent='컵 떡볶이 완성! 게임에서는 더 다양한 메뉴를 만날 수 있어요.'}else{$('#merge-feedback').textContent=mergeSelected.size?'다른 떡꼬치도 눌러 주세요.':''}}));
$('#merge-reset').addEventListener('click',()=>{merged=false;mergeSelected.clear();$$('[data-piece]').forEach(b=>b.classList.remove('selected'));$('#merge-result').innerHTML='<span>?</span>';$('#merge-feedback').textContent='다시 합쳐 보세요.'});
const lightbox=$('#lightbox');let currentScreen=0;let returnFocus=null;
function updateLightbox(index){currentScreen=(index+screens.length)%screens.length;const screen=screens[currentScreen];$('#lightbox-image').src=screen.src;$('#lightbox-image').alt=screen.alt;$('#lightbox-caption').textContent=`${String(currentScreen+1).padStart(2,'0')} / ${String(screens.length).padStart(2,"0")} · ${screen.title}`;}
function openDialog(dialog){returnFocus=document.activeElement;dialog.showModal();document.body.classList.add('modal-open')}
document.addEventListener('click',e=>{const button=e.target.closest('[data-gallery]');if(button){updateLightbox(Number(button.dataset.gallery));openDialog(lightbox)}});
$('.lightbox-prev').addEventListener('click',()=>updateLightbox(currentScreen-1));$('.lightbox-next').addEventListener('click',()=>updateLightbox(currentScreen+1));
lightbox.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'){e.preventDefault();updateLightbox(currentScreen-1)}if(e.key==='ArrowRight'){e.preventDefault();updateLightbox(currentScreen+1)}});
$$('dialog').forEach(dialog=>{dialog.addEventListener('close',()=>{document.body.classList.remove('modal-open');returnFocus?.focus()});dialog.addEventListener('click',e=>{if(e.target===dialog){const box=dialog.getBoundingClientRect();if(e.clientX<box.left||e.clientX>box.right||e.clientY<box.top||e.clientY>box.bottom)dialog.close()}});$$('[data-close]',dialog).forEach(b=>b.addEventListener('click',()=>dialog.close()))});
$$('[data-release]').forEach(b=>b.addEventListener('click',()=>openDialog($('#release-dialog'))));
const track=$('#gallery-track');function scrollGallery(direction){const amount=$('.gallery-card',track).getBoundingClientRect().width+24;const end=track.scrollWidth-track.clientWidth;if(end<5){updateLightbox(direction>0?0:3);openDialog(lightbox);return}if(direction>0&&track.scrollLeft>=end-5)track.scrollTo({left:0,behavior:reduced.matches?'instant':'smooth'});else if(direction<0&&track.scrollLeft<=5)track.scrollTo({left:end,behavior:reduced.matches?'instant':'smooth'});else track.scrollBy({left:direction*amount,behavior:reduced.matches?'instant':'smooth'})}
$('#gallery-prev').addEventListener('click',()=>scrollGallery(-1));$('#gallery-next').addEventListener('click',()=>scrollGallery(1));
