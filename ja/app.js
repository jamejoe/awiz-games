'use strict';
const $ = (s, root=document) => root.querySelector(s);
const $$ = (s, root=document) => [...root.querySelectorAll(s)];
const header=$('#header');
const menuButton=$('.menu-toggle');
const mobileNav=$('#mobile-nav');
function setMenu(open){menuButton.setAttribute('aria-expanded',String(open));menuButton.setAttribute('aria-label',open?'メニューを閉じる':'メニューを開く');mobileNav.hidden=!open;header.classList.toggle('menu-open',open);}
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
const motionButton=$('#motion-toggle');motionButton.addEventListener('click',()=>{const paused=document.body.classList.toggle('motion-paused');motionButton.textContent=paused?'▷':'Ⅱ';motionButton.setAttribute('aria-pressed',String(paused));motionButton.setAttribute('aria-label',paused?'背景の動きを再生':'背景の動きを一時停止')});
if(reduced.matches)motionButton.hidden=true;
const screens=[{src:'../assets/shot-cart.webp',title:'町のプンシク店、今日も開店',alt:'屋台の前に立つチェ店長'},{src:'../assets/shot-merge.webp',title:'合わせて合わせて12段階の料理まで',alt:'材料を合わせるマージ盤'},{src:'../assets/shot-wreath.webp',title:'事前登録で開店祝いの花が届く',alt:'店先の開店祝いの花輪'},{src:'../assets/shot-story.webp',title:'お客さんごとに物語がある',alt:'屋台に座るお客さんたち'},{src:'../assets/shot-truck.webp',title:'よろずトラックで選んでお店を飾ろう',alt:'家具を積んだよろずトラック'}];
const featureIndexes={merge:1,decorate:4,staff:3};
function selectFeature(button){$$('.feature-tab').forEach(b=>{const active=b===button;b.classList.toggle('active',active);b.setAttribute('aria-selected',String(active));b.tabIndex=active?0:-1});const index=featureIndexes[button.dataset.feature];const screen=screens[index];$('#feature-image').src=screen.src;$('#feature-image').alt=screen.alt;$('#feature-panel').setAttribute('aria-labelledby',button.id);$('.screen-button').dataset.gallery=String(index);$('.screen-button').setAttribute('aria-label',screen.title+' を拡大')}
$$('.feature-tab').forEach((b,i,all)=>{b.addEventListener('click',()=>selectFeature(b));b.addEventListener('keydown',e=>{let next=i;if(e.key==='ArrowDown'||e.key==='ArrowRight')next=(i+1)%all.length;else if(e.key==='ArrowUp'||e.key==='ArrowLeft')next=(i-1+all.length)%all.length;else if(e.key==='Home')next=0;else if(e.key==='End')next=all.length-1;else return;e.preventDefault();all[next].focus();selectFeature(all[next])})});
const characterData={grandma:{alt:'花柄のベストで笑う町のおばあちゃん',caption:'あたたかい笑顔がうれしい、町の常連さん。'},student:{alt:'かばんを背負った眠そうな学生',caption:'長い夜のあとの、しっかりごはん。'},worker:{alt:'スーツ姿で軽食を食べる会社員',caption:'忙しい一日の合間の、おいしいひと休み。'}};
$$('[data-character]').forEach(b=>b.addEventListener('click',()=>{const key=b.dataset.character;$$('[data-character]').forEach(el=>{el.classList.toggle('selected',el===b);el.setAttribute('aria-pressed',String(el===b))});$('#character-image').src=`../assets/${key}.webp`;$('#character-image').alt=characterData[key].alt;$('#character-caption').textContent=characterData[key].caption}));
const mergeSelected=new Set();let merged=false;
$$('[data-piece]').forEach(b=>b.addEventListener('click',()=>{if(merged)return;const key=b.dataset.piece;if(mergeSelected.has(key)){mergeSelected.delete(key);b.classList.remove('selected')}else{mergeSelected.add(key);b.classList.add('selected')}if(mergeSelected.size===2){merged=true;$('#merge-result').innerHTML='<img src="../assets/food-2.webp" alt="合わせて完成したカップトッポッキ">';$('#merge-feedback').textContent='カップトッポッキ完成！ゲームではもっといろいろなメニューに出会えます。'}else{$('#merge-feedback').textContent=mergeSelected.size?'もう1本の串もタップしてね。':''}}));
$('#merge-reset').addEventListener('click',()=>{merged=false;mergeSelected.clear();$$('[data-piece]').forEach(b=>b.classList.remove('selected'));$('#merge-result').innerHTML='<span>?</span>';$('#merge-feedback').textContent='もう一度合わせてみて。'});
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
