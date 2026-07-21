(function(){
  var button=document.getElementById('openAppBtn');
  var hint=document.getElementById('openHint');
  if(!button)return;
  button.addEventListener('click',function(){
    hint.hidden=true;
    var left=false;
    var onVisibility=function(){if(document.hidden)left=true;};
    document.addEventListener('visibilitychange',onVisibility,{once:true});
    window.location.href='jlbot://game/open';
    window.setTimeout(function(){
      if(!left){hint.hidden=false;hint.scrollIntoView({behavior:'smooth',block:'nearest'});}
    },1600);
  });
})();
