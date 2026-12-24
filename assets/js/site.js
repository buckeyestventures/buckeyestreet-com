(function(){
  var header=document.querySelector('.site-header.tabbar');
  var logo=document.querySelector('.masthead-logo');
  var barLogo=header&&header.querySelector('.bar-logo');
  if(!header||!barLogo)return;
  if(document.body.classList.contains('page-inner')||!logo){
    barLogo.removeAttribute('aria-hidden');barLogo.removeAttribute('tabindex');
    return;
  }
  var state=null;
  function set(on){
    if(on===state)return; state=on;
    header.classList.toggle('is-scrolled',on);
    if(on){barLogo.removeAttribute('aria-hidden');barLogo.removeAttribute('tabindex');}
    else{barLogo.setAttribute('aria-hidden','true');barLogo.setAttribute('tabindex','-1');}
  }
  function check(){
    var hb=header.getBoundingClientRect().bottom;
    set(logo.getBoundingClientRect().bottom<=hb+1);
  }
  window.addEventListener('scroll',check,{passive:true});
  window.addEventListener('resize',check,{passive:true});
  window.addEventListener('load',check);
  check();
})();
