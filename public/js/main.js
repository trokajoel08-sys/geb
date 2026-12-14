(function(){
  // Orari: Lun–Ven 7:30–12:00, 13:45–17:45 (ora italiana)
  var SLOTS=[[450,720],[825,1065]];
  var DAYS=['domenica','lunedì','martedì','mercoledì','giovedì','venerdì','sabato'];
  function fmt(m){return Math.floor(m/60)+':'+String(m%60).padStart(2,'0')}
  function nowRome(){
    var p=new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Rome',weekday:'short',hour:'2-digit',minute:'2-digit',hour12:false}).formatToParts(new Date());
    var o={};p.forEach(function(x){o[x.type]=x.value});
    var d=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].indexOf(o.weekday);
    return {day:d,min:(parseInt(o.hour,10)%24)*60+parseInt(o.minute,10)};
  }
  function nextOpen(day,min){
    for(var i=0;i<8;i++){
      var d=(day+i)%7; if(d===0||d===6) continue;
      for(var s=0;s<SLOTS.length;s++){ if(i>0||SLOTS[s][0]>min) return {i:i,d:d,t:SLOTS[s][0]}; }
    }
  }
  function update(){
    var n=nowRome(),open=false,main,sub;
    if(n.day>=1&&n.day<=5){
      for(var s=0;s<SLOTS.length;s++){ if(n.min>=SLOTS[s][0]&&n.min<SLOTS[s][1]){open=true;main='Aperto ora';sub='Chiude alle '+fmt(SLOTS[s][1]);} }
    }
    if(!open){
      var x=nextOpen(n.day,n.min);
      main='Chiuso ora';
      sub= x.i===0 ? 'Riapre oggi alle '+fmt(x.t) : x.i===1 ? 'Riapre domani alle '+fmt(x.t) : 'Riapre '+DAYS[x.d]+' alle '+fmt(x.t);
    }
    document.querySelectorAll('[data-status]').forEach(function(el){
      el.dataset.open=open; el.dataset.weekend=(n.day===0||n.day===6);
      el.querySelector('[data-status-text]').textContent=main; el.querySelector('[data-status-sub]').textContent=sub;
    });
    var m=document.querySelector('[data-mstat]'); m.dataset.open=open; m.querySelector('[data-status-text]').textContent=main+' · '+sub;
    document.querySelectorAll('.week tr').forEach(function(tr){tr.classList.toggle('today',tr.dataset.day.split(',').indexOf(String(n.day))>-1)});
  }
  update(); setInterval(update,60000);
  document.querySelector('[data-year]').textContent=new Date().getFullYear();

  // Linguette: sezione corrente
  var tabs=document.querySelectorAll('.tabs a');
  var obs=new IntersectionObserver(function(es){
    es.forEach(function(e){ if(e.isIntersecting){ tabs.forEach(function(t){t.setAttribute('aria-current',t.dataset.tab===e.target.id?'true':'false')}); } });
  },{rootMargin:'-45% 0px -50% 0px'});
  ['servizi','reparti','negozio','recensioni','orari','richiesta'].forEach(function(id){obs.observe(document.getElementById(id))});

  // Toast
  var toast=document.getElementById('toast'),tt;
  function say(t){toast.textContent=t;toast.classList.add('on');clearTimeout(tt);tt=setTimeout(function(){toast.classList.remove('on')},2400)}

  // Copia indirizzo
  document.querySelectorAll('[data-copy]').forEach(function(b){
    b.addEventListener('click',function(){
      var v=b.dataset.copy;
      (navigator.clipboard?navigator.clipboard.writeText(v):Promise.reject()).then(function(){say('Indirizzo copiato')},function(){say(v)});
    });
  });

  // Modulo -> email
  var f=document.getElementById('req-form');
  f.addEventListener('submit',function(e){
    e.preventDefault();
    var ok=true;
    function chk(name,test,msg){
      var el=f.elements[name],err=f.querySelector('[data-err="'+name+'"]');
      var bad=!test(el.value.trim()); el.setAttribute('aria-invalid',bad); err.textContent=bad?msg:''; if(bad&&ok){el.focus();ok=false}
    }
    chk('nome',function(v){return v.length>1},'Scrivi il tuo nome');
    chk('tel',function(v){return v.replace(/\D/g,'').length>=6},'Serve un numero per richiamarti');
    chk('msg',function(v){return v.length>3},'Scrivi cosa ti serve');
    if(!ok) return;
    var tipo=f.elements.tipo.value;
    var body='Nome: '+f.elements.nome.value.trim()+'\nTelefono: '+f.elements.tel.value.trim()+'\nRichiesta: '+tipo+'\n\n'+f.elements.msg.value.trim();
    location.href='mailto:cebdibonacina@gmail.com?subject='+encodeURIComponent('Richiesta dal sito: '+tipo)+'&body='+encodeURIComponent(body);
    say('Email pronta nel tuo programma di posta');
  });

  // Mappa Google: si carica solo dopo il clic (niente cookie di terze parti prima del consenso)
  var map=document.querySelector('[data-map]');
  function loadMap(){
    if(!map||map.querySelector('iframe')) return;
    var f=document.createElement('iframe');
    f.title='Mappa: CEB Ferramenta, Corso Europa 45, Calolziocorte';
    f.referrerPolicy='no-referrer-when-downgrade';
    f.src='https://maps.google.com/maps?q=Corso%20Europa%2045%2C%20Calolziocorte&z=16&output=embed';
    map.appendChild(f);
    try{localStorage.setItem('ceb-map','1')}catch(e){}
  }
  if(map){
    map.querySelector('[data-map-load]').addEventListener('click',loadMap);
    try{if(localStorage.getItem('ceb-map')==='1') loadMap()}catch(e){}
  }
})();
