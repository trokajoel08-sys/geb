(function(){
  // Ritiro del consenso alla mappa di Google Maps
  var btn=document.querySelector('[data-map-revoke]'), out=document.querySelector('[data-map-state]');
  function given(){try{return localStorage.getItem('ceb-map')==='1'}catch(e){return false}}
  function show(){out.textContent=given()?'Consenso attivo: la mappa si carica in automatico':'Nessun consenso: la mappa si carica solo se la apri'}
  btn.addEventListener('click',function(){try{localStorage.removeItem('ceb-map')}catch(e){} show()});
  show();
  var y=document.querySelector('[data-year]'); if(y) y.textContent=new Date().getFullYear();
})();
