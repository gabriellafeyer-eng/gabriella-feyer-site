(function(){
  var header=document.querySelector('.site-header');
  function onScroll(){header&&header.classList.toggle('scrolled',window.scrollY>30)}
  window.addEventListener('scroll',onScroll,{passive:true});onScroll();

  // menu plein écran
  var overlay=document.getElementById('menu');
  var openers=document.querySelectorAll('[data-menu-open]');
  var closer=document.querySelector('[data-menu-close]');
  function setMenu(o){if(!overlay)return;overlay.classList.toggle('open',o);overlay.setAttribute('aria-hidden',!o);document.body.style.overflow=o?'hidden':'';openers.forEach(function(b){b.setAttribute('aria-expanded',o)});if(o&&closer)closer.focus()}
  openers.forEach(function(b){b.addEventListener('click',function(){setMenu(true)})});
  closer&&closer.addEventListener('click',function(){setMenu(false)});
  overlay&&overlay.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){setMenu(false)})});
  document.addEventListener('keydown',function(e){if(e.key==='Escape')setMenu(false)});

  // diaporama
  var slides=document.querySelectorAll('.hero .slide'),dots=document.querySelectorAll('.hero .dots button'),i=0,t;
  function show(n){slides[i]&&slides[i].classList.remove('on');dots[i]&&dots[i].classList.remove('on');i=(n+slides.length)%slides.length;slides[i].classList.add('on');dots[i]&&dots[i].classList.add('on')}
  function play(){clearInterval(t);if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches)t=setInterval(function(){show(i+1)},5500)}
  if(slides.length){show(0);play();dots.forEach(function(d,k){d.addEventListener('click',function(){show(k);play()})})}

  // apparition au défilement
  var els=document.querySelectorAll('.rv');
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px'});
    els.forEach(function(el){io.observe(el)});
  }else{els.forEach(function(el){el.classList.add('in')})}
})();
