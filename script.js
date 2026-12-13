// Add the approved business email here when available. No CRM or backend is needed.
const CONTACT_EMAIL = '';
const menu = document.querySelector('.menu-toggle');
const nav = document.getElementById('nav');
function closeMenu(){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');}
menu.addEventListener('click',()=>{menu.setAttribute('aria-expanded',String(nav.classList.toggle('open')));});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){closeMenu();menu.focus();}});
const dialog=document.getElementById('contact-dialog');
document.querySelectorAll('.contact-trigger').forEach(button=>button.addEventListener('click',()=>dialog.showModal()));
dialog.querySelector('.close-dialog').addEventListener('click',()=>dialog.close());
document.getElementById('contact-form').addEventListener('submit',e=>{e.preventDefault();dialog.querySelector('.form-note').textContent='This is a prototype. No message was sent or stored.';});
const track=document.getElementById('expertise-track');
const arrows=[...document.querySelectorAll('.carousel-arrow')];
function updateArrows(){arrows[0].disabled=track.scrollLeft<2;arrows[1].disabled=track.scrollLeft+track.clientWidth>=track.scrollWidth-2;}
arrows.forEach(b=>b.addEventListener('click',()=>{const step=track.firstElementChild.getBoundingClientRect().width+12;track.scrollBy({left:Number(b.dataset.direction)*step,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});}));
track.addEventListener('scroll',updateArrows,{passive:true});window.addEventListener('resize',updateArrows);updateArrows();

document.querySelectorAll('.mobile-disclosure').forEach(button=>button.addEventListener('click',()=>{const open=button.getAttribute('aria-expanded')!=='true';button.setAttribute('aria-expanded',String(open));button.getAttribute('aria-controls').split(' ').forEach(id=>document.getElementById(id).classList.toggle('expanded',open));}));
