/* @ds-bundle: {"format":4,"namespace":"Grimoire","components":[]} */
(function(){
  /* Câble les boutons Copier (.gr-sceau[data-copier]) et Afficher tout (.gr-lien-bouton[data-deplier]) d'un bloc .gr-prompt. */
  function cabler(racine){
    (racine||document).querySelectorAll('.gr-prompt').forEach(function(b){
      var pre=b.querySelector('pre');
      b.querySelectorAll('[data-copier]').forEach(function(btn){btn.addEventListener('click',function(){
        var t=pre.textContent; if(!btn.dataset.l)btn.dataset.l=btn.textContent; var ok=function(){btn.setAttribute('data-fait','');btn.textContent='Copié';setTimeout(function(){btn.removeAttribute('data-fait');btn.textContent=btn.dataset.l;},2200);};
        if(navigator.clipboard){navigator.clipboard.writeText(t).then(ok,function(){});}
      });});
      b.querySelectorAll('[data-deplier]').forEach(function(btn){btn.addEventListener('click',function(){
        var o=b.classList.toggle('gr-ouvert');btn.textContent=o?'Replier':'Afficher tout le prompt';});});
    });
  }
  window.Grimoire={cabler:cabler};
  if(document.readyState!=='loading')cabler();else document.addEventListener('DOMContentLoaded',function(){cabler();});
})();
