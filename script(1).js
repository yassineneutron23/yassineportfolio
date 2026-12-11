(function(){
var d=document,nav=d.getElementById('nav'),b=d.getElementById('burger');
function ready(){d.body.classList.add('ready')}
if(d.readyState==='complete')setTimeout(ready,1000);else addEventListener('load',function(){setTimeout(ready,1000)});
setTimeout(ready,3000);
b.onclick=function(){var o=nav.classList.toggle('open');b.setAttribute('aria-expanded',o);b.textContent=o?'Close':'Menu'};
d.querySelectorAll('#menu a').forEach(function(a){a.addEventListener('click',function(){nav.classList.remove('open');b.setAttribute('aria-expanded','false');b.textContent='Menu'})});
var io=new IntersectionObserver(function(e){e.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}})},{threshold:.12});
d.querySelectorAll('.rv').forEach(function(e,i){e.style.transitionDelay=(i%3)*90+'ms';io.observe(e)});
var fl=[].slice.call(d.querySelectorAll('[data-p]')),ph=d.querySelector('.phil'),t=false,rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
function tick(){t=false;var y=scrollY;nav.classList.toggle('solid',y>40);if(rm)return;
fl.forEach(function(f){f.style.translate='0 '+(y*f.dataset.p)+'px'});
if(ph){var r=ph.getBoundingClientRect();ph.style.setProperty('--py',(r.top*-.15)+'px')}}
addEventListener('scroll',function(){if(!t){t=true;requestAnimationFrame(tick)}},{passive:true});tick();
d.getElementById('yr').textContent=new Date().getFullYear();
})();
