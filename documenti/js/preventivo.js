/* JU HUB · preventivo modificabile */
(function(){
  var J=window.JU,$=J.$,$$=J.$$;
  var store=J.store('ju-preventivo-v1');
  var anno=new Date().getFullYear();

  var NOTA_OCC='Prestazione di lavoro autonomo occasionale (art. 2222 del Codice civile) di un prestatore senza partita IVA: operazione fuori campo IVA ai sensi dell\'art. 5 del D.P.R. 633/1972. Se il cliente è sostituto d\'imposta trattiene la ritenuta d\'acconto e la versa allo Stato. Marca da bollo da 2,00 € sulle ricevute sopra 77,47 €.';
  var NOTA_FORF='Operazione in franchigia da IVA ai sensi dell\'art. 1, commi 54–89, Legge 190/2014 (regime forfettario). Operazione non soggetta a ritenuta d\'acconto ai sensi dell\'art. 1, comma 67, Legge 190/2014.';

  function defaults(){
    return {
      doc:{titolo:'Preventivo',numero:anno+'-001',data:J.oggi(),validita:'30 giorni',
        oggetto:'Realizzazione del sito web di Ferramenta CEB'},
      from:{nome:'Joel Troka',dettagli:'Lavoratore autonomo occasionale, senza partita IVA\nTel. e WhatsApp +39 351 514 0562 · trokajoel08@gmail.com'},
      to:{nome:'CEB di Bonacina Michele',dettagli:'Corso Europa 45\n23801 Calolziocorte (LC)\nP. IVA 01476750169\ncebdibonacina@gmail.com'},
      extra:{titolo:'',testo:''},
      items:[
        {desc:'Progettazione grafica e sviluppo del sito',det:'Sito su misura di una pagina, adatto a telefono, tablet e computer. Stato aperto/chiuso in tempo reale, indice delle sezioni, modulo contatti.',qty:'1',unit:'a corpo',price:'900,00',disc:'0'},
        {desc:'Testi e foto',det:'Raccolta delle informazioni, scrittura dei testi, preparazione delle foto del negozio.',qty:'1',unit:'a corpo',price:'150,00',disc:'0'},
        {desc:'Pagina privacy e cookie',det:'Informativa privacy, mappa di Google caricata solo con il consenso del visitatore.',qty:'1',unit:'a corpo',price:'100,00',disc:'0'},
        {desc:'Pubblicazione online',det:'Messa online, collegamento del dominio, Google Search Console, link nella scheda Google Maps.',qty:'1',unit:'a corpo',price:'150,00',disc:'0'},
        {desc:'Assistenza e modifiche (facoltativa)',det:'Piccole modifiche a testi, orari e foto, fino a 1 ora al mese. Senza rinnovo automatico.',qty:'12',unit:'mesi',price:'25,00',disc:'0'}
      ],
      iva:0,ritenuta:true,ritPerc:20,bollo:true,mostraSconto:false,
      note:'',
      condizioni:'Pagamento: 50% all\'accettazione, 50% alla consegna, con bonifico.\nTempi: 15 giorni lavorativi dall\'acconto e dalla ricezione dei materiali.\nDominio e hosting esclusi: intestati al cliente e pagati da lui al fornitore, senza ricarichi.\nPrezzo fisso: cambia solo per richieste in più concordate per iscritto.',
      notaFiscale:NOTA_OCC,
      luogo:'Calolziocorte',
      firme:{titoloFornitore:'Il prestatore',titoloCliente:'Per accettazione, il cliente',nomeFornitore:'Joel Troka',nomeCliente:'',fornitore:null,cliente:null},
      piede:'',
      logo:null
    };
  }
  var S=J.merge(defaults(),store.load()||{});
  function save(){store.save(S)}

  // ---------- campi liberi ----------
  function get(path){return path.split('.').reduce(function(o,k){return o==null?o:o[k]},S)}
  function set(path,v){var ks=path.split('.'),o=S;for(var i=0;i<ks.length-1;i++)o=o[ks[i]];o[ks[ks.length-1]]=v}
  function bindFields(){
    $$('[data-bind]').forEach(function(el){
      var v=get(el.dataset.bind);
      if(el.tagName==='INPUT') el.value=v||''; else el.innerText=v||'';
      J.markEmpty(el);
    });
  }
  document.addEventListener('input',function(e){
    var el=e.target.closest&&e.target.closest('[data-bind]');
    if(!el) return;
    set(el.dataset.bind,el.tagName==='INPUT'?el.value:el.innerText.replace(/\n$/,''));
    J.markEmpty(el);
    if(el.dataset.bind==='doc.data') placeDate();
    save();
  });
  function placeDate(){
    $('#place-date').textContent=J.dataLunga(S.doc.data);
    $('#date-text').textContent=J.dataBreve(S.doc.data);
  }

  // ---------- voci ----------
  var ICON={
    up:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m18 15-6-6-6 6"/></svg>',
    down:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>',
    dup:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="8" y="8" width="14" height="14" rx="2"/><path d="M4 16V4h12"/></svg>',
    del:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6"/></svg>'
  };
  function lineTotal(it){return J.round(J.num(it.qty)*J.num(it.price)*(1-J.num(it.disc)/100))}
  function renderRows(){
    $('#rows').innerHTML=S.items.map(function(it,i){
      var n=i+1;
      return '<tr data-i="'+i+'">'+
        '<td class="c-idx">'+n+'</td>'+
        '<td><div class="desc pre" contenteditable data-f="desc" data-ph="Descrizione">'+J.esc(it.desc)+'</div>'+
        '<div class="det pre" contenteditable data-f="det" data-ph="Dettagli (facoltativo)">'+J.esc(it.det)+'</div></td>'+
        '<td><input inputmode="decimal" data-f="qty" value="'+J.esc(it.qty)+'" aria-label="Quantità della riga '+n+'"></td>'+
        '<td><input class="u" data-f="unit" value="'+J.esc(it.unit)+'" aria-label="Unità di misura della riga '+n+'"></td>'+
        '<td><input inputmode="decimal" data-f="price" value="'+J.esc(J.fmtNum(J.num(it.price)))+'" aria-label="Prezzo unitario della riga '+n+' in euro"></td>'+
        '<td class="disc"><input inputmode="decimal" data-f="disc" value="'+J.esc(it.disc)+'" aria-label="Sconto in percentuale della riga '+n+'"></td>'+
        '<td class="n tot" data-tot>'+J.eur(lineTotal(it))+'</td>'+
        '<td class="act"><div class="rowctl">'+
          '<button class="mini" type="button" data-a="up" title="Sposta su" aria-label="Sposta su la riga '+n+'">'+ICON.up+'</button>'+
          '<button class="mini" type="button" data-a="down" title="Sposta giù" aria-label="Sposta giù la riga '+n+'">'+ICON.down+'</button>'+
          '<button class="mini" type="button" data-a="dup" title="Duplica" aria-label="Duplica la riga '+n+'">'+ICON.dup+'</button>'+
          '<button class="mini del" type="button" data-a="del" title="Elimina" aria-label="Elimina la riga '+n+'">'+ICON.del+'</button>'+
        '</div></td></tr>';
    }).join('');
    $$('#rows [contenteditable]').forEach(J.markEmpty);
    renderTotals();
  }
  $('#rows').addEventListener('input',function(e){
    var f=e.target.dataset.f;if(!f) return;
    var tr=e.target.closest('tr'),i=+tr.dataset.i;
    S.items[i][f]=e.target.tagName==='INPUT'?e.target.value:e.target.innerText.replace(/\n$/,'');
    if(e.target.tagName!=='INPUT') J.markEmpty(e.target);
    $('[data-tot]',tr).textContent=J.eur(lineTotal(S.items[i]));
    renderTotals();save();
  });
  $('#rows').addEventListener('change',function(e){
    if(e.target.dataset.f!=='price') return;
    var i=+e.target.closest('tr').dataset.i;
    S.items[i].price=e.target.value=J.fmtNum(J.num(e.target.value));save();
  });
  $('#rows').addEventListener('click',function(e){
    var b=e.target.closest('[data-a]');if(!b) return;
    var i=+b.closest('tr').dataset.i,a=b.dataset.a,it=S.items;
    if(a==='up'&&i>0) it.splice(i-1,0,it.splice(i,1)[0]);
    else if(a==='down'&&i<it.length-1) it.splice(i+1,0,it.splice(i,1)[0]);
    else if(a==='dup') it.splice(i+1,0,JSON.parse(JSON.stringify(it[i])));
    else if(a==='del'){if(it.length===1) it[0]={desc:'',det:'',qty:'1',unit:'',price:'0',disc:'0'}; else it.splice(i,1)}
    renderRows();save();
  });
  function addRow(){
    S.items.push({desc:'',det:'',qty:'1',unit:'pz',price:'0',disc:'0'});
    renderRows();save();
    $('#rows tr:last-child .desc').focus();
  }
  $('#add-row').addEventListener('click',addRow);
  $('#btn-add').addEventListener('click',addRow);

  // ---------- totali ----------
  function renderTotals(){
    var sub=J.round(S.items.reduce(function(a,it){return a+lineTotal(it)},0));
    var ivaP=J.num(S.iva),iva=J.round(sub*ivaP/100);
    var rit=S.ritenuta?J.round(sub*J.num(S.ritPerc)/100):0;
    var bollo=S.bollo?2:0;
    var tot=J.round(sub+iva+bollo);
    var h='<div><span>'+(ivaP?'Imponibile':'Compenso')+'</span><span>'+J.eur(sub)+'</span></div>';
    h+=ivaP?'<div><span>IVA '+J.pct(ivaP)+'</span><span>'+J.eur(iva)+'</span></div>':'<div><span>IVA</span><span>non applicata</span></div>';
    if(bollo) h+='<div><span>Marca da bollo</span><span>'+J.eur(bollo)+'</span></div>';
    h+='<div class="grand"><span>Totale</span><span>'+J.eur(tot)+'</span></div>';
    if(rit){
      h+='<div class="minus"><span>Ritenuta d\'acconto '+J.pct(J.num(S.ritPerc))+'</span><span>− '+J.eur(rit)+'</span></div>';
      h+='<div class="pay"><span>Netto a pagare</span><span>'+J.eur(J.round(tot-rit))+'</span></div>';
    }
    $('#totals').innerHTML=h;
    var anyDisc=S.items.some(function(it){return J.num(it.disc)!==0});
    $('#items').classList.toggle('nodisc',!S.mostraSconto&&!anyDisc);
  }

  // ---------- impostazioni ----------
  function bindSettings(){
    $$('[data-set]').forEach(function(el){
      var k=el.dataset.set;
      if(el.type==='checkbox') el.checked=!!S[k]; else el.value=S[k];
    });
  }
  $('.panel').addEventListener('input',function(e){
    var k=e.target.dataset.set;if(!k) return;
    S[k]=e.target.type==='checkbox'?e.target.checked:e.target.value;
    renderTotals();save();
  });
  function subtotal(){return S.items.reduce(function(a,it){return a+lineTotal(it)},0)}
  $('#btn-occ').addEventListener('click',function(){
    S.iva=0;S.ritenuta=true;S.ritPerc=20;S.bollo=subtotal()>77.47;S.notaFiscale=NOTA_OCC;
    bindSettings();bindFields();renderTotals();save();J.say('Prestazione occasionale impostata');
  });
  $('#btn-forf').addEventListener('click',function(){
    S.iva=0;S.ritenuta=false;S.bollo=subtotal()>77.47;
    S.notaFiscale=NOTA_FORF+(S.bollo?' Imposta di bollo assolta sull\'originale.':'');
    bindSettings();bindFields();renderTotals();save();J.say('Regime forfettario impostato');
  });

  // ---------- logo ----------
  function renderLogo(){
    $('#logo-slot').innerHTML=S.logo?'<img src="'+S.logo+'" alt="Logo">':'<span class="ju">JU <b>HUB</b></span>';
  }
  $('#btn-logo').addEventListener('click',function(){
    var i=document.createElement('input');i.type='file';i.accept='image/*';
    i.onchange=function(){var f=i.files[0];if(f) J.shrink(f,480,function(d){S.logo=d;renderLogo();save()})};
    i.click();
  });
  $('#btn-logo-del').addEventListener('click',function(){S.logo=null;renderLogo();save()});

  // ---------- firme ----------
  var pads=[];
  $$('.sign').forEach(function(box){
    var k=box.dataset.sign;
    pads.push(J.signature(box,function(){return S.firme[k]},function(v){S.firme[k]=v;save()}));
  });

  // ---------- barra ----------
  $('#btn-pdf').addEventListener('click',function(){J.pdf('Preventivo '+(S.doc.numero||'')+' '+(S.to.nome||''))});
  $('#btn-save').addEventListener('click',function(){J.saveFile(S,'preventivo-'+(S.doc.numero||'senza-numero'));J.say('File salvato: lo riapri con "Apri file"')});
  $('#btn-open').addEventListener('click',function(){J.openFile(function(d){S=J.merge(defaults(),d);renderAll();save();J.say('Preventivo aperto')})});
  $('#btn-new').addEventListener('click',function(){
    if(!confirm('Iniziare un nuovo preventivo? Quello attuale verrà sostituito. Se ti serve, prima usa "Salva file".')) return;
    var keep={from:S.from,logo:S.logo,iva:S.iva,ritenuta:S.ritenuta,ritPerc:S.ritPerc,bollo:S.bollo,notaFiscale:S.notaFiscale,
      firme:{nomeFornitore:S.firme.nomeFornitore,fornitore:S.firme.fornitore}};
    S=defaults();
    S.items=[{desc:'',det:'',qty:'1',unit:'pz',price:'0',disc:'0'}];
    S.to={nome:'',dettagli:''};S.doc.oggetto='';S.condizioni='';
    S=J.merge(S,keep);
    renderAll();save();J.say('Nuovo preventivo: intestazione, tasse e firma restano');
  });

  function renderAll(){bindFields();bindSettings();renderLogo();renderRows();placeDate();pads.forEach(function(p){p.size()})}
  renderAll();
  if(store.has()) $('#saved').textContent='Salvato';
})();
