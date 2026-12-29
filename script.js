const b=document.body,btn=document.getElementById('menuBtn'),dr=document.getElementById('drawer');
function side(o){b.classList.toggle('open',o);btn.setAttribute('aria-expanded',o);dr.inert=!o;(o?dr.querySelector('button'):btn).focus()}
dr.inert=true;btn.onclick=()=>side(true);
document.querySelectorAll('[data-close]').forEach(e=>e.onclick=()=>side(false));
addEventListener('keydown',e=>{if(e.key==='Escape'&&b.classList.contains('open'))side(false)});
const stars=[...document.querySelectorAll('form button[type=button]')];let rating=0;
stars.forEach((s,i)=>{s.textContent='\u2606';s.setAttribute('aria-label',(i+1)+' star');s.onclick=()=>{rating=i+1;stars.forEach((x,j)=>x.textContent=j<rating?'\u2605':'\u2606')}});
document.querySelectorAll('form').forEach(f=>f.onsubmit=e=>{e.preventDefault();
let t=[...f.querySelectorAll('input,textarea,select')].map(x=>(x.placeholder||x.name||x.type)+': '+x.value).join('\n');
if(rating)t+='\nRating: '+rating+'/5';
location.href='mailto:hello@spiceroutekitchen.in?subject=Website message&body='+encodeURIComponent(t)});