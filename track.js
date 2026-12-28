/* Anonymous visit statistics for alicemottemunoz.com (GoatCounter events).
   No cookies, no personal data: only counts of what is opened, seen and clicked. */
(function(){
  function page(p){p=(p||'').split('/').pop().replace(/\.html$/,'');return (!p||p==='index')?'home':p}
  var P=page(location.pathname), sent={}, n=0, q=[];
  function ev(name,once){
    if(once){if(sent[name])return;sent[name]=1}
    if(n++>60)return;
    name=name.replace(/\s+/g,' ').slice(0,120);
    if(window.goatcounter&&window.goatcounter.count){try{window.goatcounter.count({path:name,title:name,event:true})}catch(e){}}
    else q.push(name);
  }
  var tries=0,t=setInterval(function(){
    if(window.goatcounter&&window.goatcounter.count){clearInterval(t);var a=q;q=[];a.forEach(function(x){n--;ev(x)})}
    else if(++tries>40)clearInterval(t);
  },400);

  /* where the visit started, and each step from page to page */
  try{
    var r=document.referrer?new URL(document.referrer):null;
    if(r&&r.host===location.host){var from=page(r.pathname);if(from!==P)ev('step: '+from+' → '+P)}
    else ev('start: '+P);
  }catch(e){}

  /* titles in English, read before the page is translated */
  var T=new Map();
  function label(el){
    if(T.has(el))return T.get(el);
    var x=el.querySelector&&(el.querySelector('.ti')||el.querySelector('h2,h3'));
    var s=x?x.textContent:'';
    if(!s){var im=el.tagName==='IMG'?el:el.querySelector&&el.querySelector('img');
      if(im)s=(im.getAttribute('src')||'').split('/').pop().replace(/\.[a-z]+$/,'')}
    s=(s||el.id||'').trim();T.set(el,s);return s;
  }
  var works=[].slice.call(document.querySelectorAll('figure.work')),
      secs=[].slice.call(document.querySelectorAll('section[id],[id^="s-"]'));
  works.forEach(label);

  /* sections reached, and artworks looked at for two seconds or more */
  if('IntersectionObserver' in window){
    var so=new IntersectionObserver(function(es){es.forEach(function(e){
      if(e.isIntersecting){ev('reached: '+P+' / '+e.target.id.replace(/^s-|^sec-/,''),true);so.unobserve(e.target)}})},{threshold:0.15});
    secs.forEach(function(s){if(s.id)so.observe(s)});
    var timers=new Map(), order=0;
    var wo=new IntersectionObserver(function(es){es.forEach(function(e){
      var el=e.target;
      if(e.isIntersecting&&!timers.has(el)){timers.set(el,setTimeout(function(){
        order++;ev('looked: '+P+' / '+label(el),true);
        if(order===1)ev('looked first: '+P+' / '+label(el),true);
        wo.unobserve(el)},2000))}
      else if(!e.isIntersecting&&timers.has(el)){clearTimeout(timers.get(el));timers.delete(el)}
    })},{threshold:0.6});
    works.forEach(function(w){wo.observe(w)});
  }

  /* how far down the page */
  var marks=[50,90];
  addEventListener('scroll',function(){
    var h=document.documentElement,d=h.scrollHeight-innerHeight;if(d<400)return;
    var pc=(h.scrollTop||document.body.scrollTop)/d*100;
    while(marks.length&&pc>=marks[0])ev('scrolled '+marks.shift()+'%: '+P,true);
  },{passive:true});

  /* clicks */
  var first=true;
  document.addEventListener('click',function(e){
    var a=e.target.closest&&e.target.closest('a,button'),name='';
    if(a){
      var href=a.getAttribute('href')||'';
      if(a.closest('.lang-bar')){var l=a.getAttribute('data-lang')||a.getAttribute('lang')||'';name=l?'language: '+l:'language menu'}
      else if(a.closest('header.top nav'))name='menu: '+page(href.split(/[?#]/)[0])+' (from '+P+')';
      else if(a.classList.contains('hw')){var all=[].slice.call(document.querySelectorAll('a.hw'));
        name='picture row '+(all.indexOf(a)+1)+' ('+P+'): '+label(a)}
      else if(a.classList.contains('mv-card'))name='series card: '+page(href.split(/[?#]/)[0]);
      else if(a.classList.contains('enq')){name='enquire: '+(a.getAttribute('data-work')||'')}
      else if(/^mailto:/.test(href))name='contact: email ('+P+')';
      else if(/instagram\.com/.test(href))name='contact: instagram ('+P+')';
      else if(/^https?:/.test(href)&&href.indexOf(location.host)<0)name='outside link: '+href.replace(/^https?:\/\/(www\.)?/,'').split(/[/?#]/)[0];
      else if(href&&href.charAt(0)!=='#')name='link: '+P+' → '+page(href.split(/[?#]/)[0]);
    }else{
      var im=e.target.closest&&e.target.closest('figure.work');
      if(im)name='tapped artwork: '+P+' / '+label(im);
    }
    if(!name)return;
    ev(name);
    if(first){first=false;ev('first click: '+P+' / '+name)}
  },true);
})();
