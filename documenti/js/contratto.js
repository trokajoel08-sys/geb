/* JU HUB · contratto per la realizzazione di un sito web */
(function(){
  var J=window.JU,$=J.$,$$=J.$$;
  var store=J.store('ju-contratto-v1');

  // Segnaposto dentro i testi: campi del pannello, rimandi agli articoli, parti che compaiono solo se attive
  function F(k){return '<span class="f" data-f="'+k+'" contenteditable="false"></span>'}
  function R(id){return '<span class="ref" data-ref="'+id+'" contenteditable="false"></span>'}
  function IF(c,h){return '<span data-if="'+c+'">'+h+'</span>'}
  function IFB(c,h){return '<div data-if="'+c+'">'+h+'</div>'}

  function articoli(){
    return [
      {id:'oggetto',t:'Oggetto',b:
        '<p>Il Committente affida al Prestatore, che accetta, la realizzazione del sito web della propria attività, come descritto nel preventivo n. '+F('prev_num')+' (Allegato A), che fa parte di questo contratto. Il sito comprende:</p>'+
        '<ul><li>una pagina principale con le sezioni servizi, reparti, chi siamo, recensioni, orari e indirizzo con lo stato aperto/chiuso in tempo reale, contatti con modulo di richiesta;</li>'+
        '<li>la versione per telefono, tablet e computer;</li>'+
        '<li>la pagina "Privacy e cookie" e la pagina di errore 404;</li>'+
        '<li>la mappa di Google Maps che si carica solo con il consenso del visitatore;</li>'+
        '<li>i dati per Google (nome, indirizzo, orari, contatti) e la preparazione delle foto fornite dal Committente;</li>'+
        '<li>la pubblicazione online e il collegamento al dominio del Committente.</li></ul>'},
      {id:'escluso',t:'Cosa non è compreso',b:
        '<p>Per evitare malintesi, non sono compresi nel prezzo:</p>'+
        '<ul><li>il costo di dominio e hosting (art. '+R('costi')+');</li>'+
        '<li>caselle email con il dominio;</li>'+
        '<li>servizi fotografici, video e la creazione di un logo nuovo;</li>'+
        '<li>testi in altre lingue;</li>'+
        '<li>vendita online, prenotazioni e aree riservate;</li>'+
        '<li>pubblicità a pagamento e gestione dei social;</li>'+
        '<li>consulenza legale: la pagina privacy è una base scritta con cura, che il Committente può far verificare da un professionista;</li>'+
        '<li>modifiche dopo la consegna oltre a quanto previsto agli art. '+R('modifiche')+', '+R('garanzia')+' e '+R('assistenza')+'.</li></ul>'+
        '<p>Ognuna di queste cose, se richiesta, si concorda per iscritto con un prezzo a parte prima di iniziare.</p>'},
      {id:'tempi',t:'Tempi di consegna',b:
        '<p>Il Prestatore consegna il sito entro '+F('giorni')+' giorni lavorativi dal giorno in cui riceve l\'acconto e tutti i materiali (testi, foto, informazioni). Se i materiali arrivano in ritardo, la consegna si sposta degli stessi giorni. Durante il lavoro il Prestatore mostra i progressi su un indirizzo di prova.</p>'},
      {id:'modifiche',t:'Modifiche prima della consegna',b:
        '<p>Sono compresi '+F('revisioni')+' giri di modifiche sul sito di prova. Un giro è un elenco di correzioni mandato in una volta sola. Altre modifiche, o cambiamenti a parti già approvate, costano '+F('tariffa')+' all\'ora, con un preventivo scritto prima di farle.</p>'},
      {id:'compenso',t:'Compenso e tasse',b:
        '<p>Il compenso è di '+F('lordo')+' lordi, a prezzo fisso: non cambia se il lavoro richiede più tempo del previsto. Cambia solo per le richieste in più degli art. '+R('escluso')+' e '+R('modifiche')+', concordate per iscritto.</p>'+
        '<p>È una prestazione di lavoro autonomo occasionale (art. 2222 del Codice civile) di un prestatore senza partita IVA: l\'IVA non si applica (operazione fuori campo IVA, art. 5 del D.P.R. 633/1972).</p>'+
        IFB('ritenuta','<p>Il Committente, in quanto sostituto d\'imposta, trattiene la ritenuta d\'acconto del '+F('rit')+' ('+F('ritenutaImp')+' in totale) e la versa allo Stato con il modello F24 entro il 16 del mese successivo a ogni pagamento. Entro i termini di legge consegna al Prestatore la Certificazione Unica. Al Prestatore paga quindi '+F('netto')+' in totale.</p>')+
        IFB('!ritenuta','<p>La ritenuta d\'acconto non si applica perché il Committente non è sostituto d\'imposta. Il Prestatore dichiara il compenso nella propria dichiarazione dei redditi.</p>')+
        '<p>Sulle ricevute di importo superiore a 77,47 € si applica la marca da bollo da 2,00 €, a carico del '+F('bollo')+'.</p>'},
      {id:'pagamenti',t:'Pagamenti',b:
        '<p>Il compenso si paga in due parti, con '+F('pagamento')+':</p>'+
        '<ul><li>acconto del '+F('acconto')+' alla firma di questo contratto: '+F('accontoLordo')+' lordi'+IF('ritenuta',', cioè '+F('accontoNetto')+' al Prestatore')+';</li>'+
        '<li>saldo del '+F('saldoPct')+' alla consegna, entro 7 giorni dalla messa online: '+F('saldoLordo')+' lordi'+IF('ritenuta',', cioè '+F('saldoNetto')+' al Prestatore')+'.</li></ul>'+
        '<p>IBAN del Prestatore: '+F('iban')+'. Per ogni pagamento il Prestatore rilascia una ricevuta. Il lavoro inizia quando arriva l\'acconto.</p>'},
      {id:'costi',t:'Dominio e hosting',b:
        '<p>Dominio e hosting sono intestati al Committente e pagati da lui direttamente al fornitore, così il sito resta sempre suo. Il Prestatore aiuta ad attivarli e non applica ricarichi.</p>'+
        '<p>Stima dei costi: dominio '+F('dominio')+'; hosting '+F('hosting')+'. Sono prezzi dei fornitori e possono cambiare: il Prestatore li comunica prima dell\'attivazione.</p>'},
      {id:'proprieta',t:'Proprietà del sito',b:
        '<p>Dopo il pagamento del saldo il sito è del Committente: grafica, codice e testi scritti per lui. Può usarlo, modificarlo e affidarlo ad altri. Il Prestatore consegna tutti i file e gli accessi.</p>'+
        '<p>I caratteri tipografici usati hanno licenze libere (SIL Open Font License). Il Committente garantisce di avere i diritti su foto, loghi e testi che fornisce.</p>'+
        '<p>Il Prestatore può mostrare il sito tra i propri lavori, salvo diverso accordo scritto.</p>'},
      {id:'garanzia',t:'Garanzia',b:
        '<p>Per '+F('garanzia')+' giorni dalla consegna il Prestatore corregge gratis ogni errore di funzionamento del sito. Non sono coperti: modifiche fatte da altri, problemi del fornitore di hosting, cambiamenti di servizi esterni (per esempio Google Maps).</p>'},
      {id:'assistenza',t:'Assistenza dopo la consegna',b:
        IFB('assist','<p>Il Committente attiva l\'assistenza per '+F('durata')+' mesi a '+F('canone')+' al mese ('+F('canoneTot')+' lordi in totale'+IF('ritenuta',', con la ritenuta d\'acconto dell\'art. '+R('compenso'))+'). Si paga mese per mese, entro il 10 di ogni mese.</p>'+
          '<p>Comprende fino a '+F('oreAssist')+' di lavoro al mese per aggiornare orari, testi, foto e informazioni, e il controllo che il sito funzioni. Le ore non usate non si accumulano. Il Prestatore risponde entro 2 giorni lavorativi.</p>'+
          '<p>L\'assistenza non si rinnova da sola: alla scadenza le parti decidono se continuare. Il Committente può interromperla con '+F('preavviso')+' giorni di preavviso scritto, pagando solo i mesi già iniziati.</p>')+
        IFB('!assist','<p>Il Committente non attiva l\'assistenza. Dopo la garanzia dell\'art. '+R('garanzia')+', le modifiche si fanno a '+F('tariffa')+' all\'ora, con un preventivo scritto prima di farle.</p>')},
      {id:'impegni',t:'Impegni del Committente',b:
        '<p>Il Committente fornisce informazioni vere e aggiornate, risponde alle domande del Prestatore entro 5 giorni lavorativi e controlla i contenuti prima della pubblicazione.</p>'+
        '<p>Il Committente è titolare dei dati personali raccolti dal sito (per esempio le richieste del modulo contatti) e risponde dei contenuti pubblicati.</p>'},
      {id:'recesso',t:'Interruzione del lavoro',b:
        '<p>Il Committente può interrompere il lavoro in qualsiasi momento con un messaggio scritto (art. 2227 del Codice civile). In questo caso paga solo il lavoro già fatto, calcolato a '+F('tariffa')+' all\'ora sulle ore documentate dal Prestatore. Se l\'acconto è maggiore, il Prestatore restituisce la differenza entro 15 giorni.</p>'+
        '<p>Il Prestatore può interrompere il lavoro solo per giusta causa, per esempio pagamenti non fatti o materiali non forniti per oltre 30 giorni, con le stesse regole di calcolo.</p>'},
      {id:'responsabilita',t:'Responsabilità',b:
        '<p>Il Prestatore lavora con cura e competenza. Salvo dolo o colpa grave, la sua responsabilità per danni legati al sito non supera il compenso dell\'art. '+R('compenso')+'. Il Prestatore non risponde di interruzioni dovute al fornitore di hosting o a servizi esterni.</p>'},
      {id:'riservatezza',t:'Riservatezza e dati personali',b:
        '<p>Ciascuna parte tiene riservate le informazioni dell\'altra conosciute durante il lavoro. Il Prestatore tratta i dati del Committente solo per eseguire questo contratto e per gli obblighi fiscali, secondo il Regolamento UE 2016/679, e li conserva per il tempo previsto dalla legge.</p>'},
      {id:'comunicazioni',t:'Comunicazioni e modifiche al contratto',b:
        '<p>Le comunicazioni sul lavoro valgono anche via WhatsApp o email, ai recapiti indicati sopra. Ogni modifica a questo contratto vale solo se scritta e accettata da entrambe le parti.</p>'},
      {id:'foro',t:'Legge e foro competente',b:
        '<p>Il contratto è regolato dalla legge italiana. Per ogni controversia è competente il Foro di '+F('foro')+'.</p>'}
    ];
  }

  function breve(){
    return '<ul>'+
      '<li><b>Cosa riceve:</b> il sito descritto all\'art. '+R('oggetto')+', consegnato entro '+F('giorni')+' giorni lavorativi, con '+F('revisioni')+' giri di modifiche e '+F('garanzia')+' giorni di garanzia.</li>'+
      '<li><b>Quanto paga:</b> '+F('lordo')+' lordi, prezzo fisso. Nessuna IVA'+IF('ritenuta','. Di questi, '+F('netto')+' vanno al Prestatore e '+F('ritenutaImp')+' li versa Lei allo Stato come ritenuta d\'acconto')+'.</li>'+
      '<li><b>Quando paga:</b> il '+F('acconto')+' alla firma, il resto alla consegna.</li>'+
      '<li><b>Costi ogni anno:</b> dominio e hosting, intestati a Lei e pagati direttamente al fornitore, senza ricarichi (stima: dominio '+F('dominio')+', hosting '+F('hosting')+').'+IF('assist',' Assistenza '+F('canone')+' al mese per '+F('durata')+' mesi, senza rinnovo automatico.')+'</li>'+
      '<li><b>Il sito è Suo:</b> dopo il saldo riceve tutti i file e gli accessi.</li>'+
      '<li><b>Può fermarsi quando vuole:</b> paga solo il lavoro già fatto.</li>'+
    '</ul>';
  }

  function approva(){
    return '<p>Ai sensi degli articoli 1341 e 1342 del Codice civile, il Committente dichiara di aver letto e di approvare in modo specifico gli articoli '+
      R('compenso')+' (compenso e tasse), '+R('costi')+' (dominio e hosting), '+R('proprieta')+' (proprietà del sito), '+R('recesso')+' (interruzione del lavoro), '+R('responsabilita')+' (limite di responsabilità) e '+R('foro')+' (foro competente).</p>';
  }

  function defaults(){
    return {
      f:{
        num:new Date().getFullYear()+'-001',data:J.oggi(),prev_num:new Date().getFullYear()+'-001',
        prest_nome:'Joel Troka',prest_nascita:'',prest_residenza:'',prest_cf:'',prest_tel:'+39 351 514 0562',prest_email:'trokajoel08@gmail.com',iban:'',
        comm_nome:'CEB di Bonacina Michele',comm_titolare:'Michele Bonacina',comm_sede:'Corso Europa 45, 23801 Calolziocorte (LC)',comm_piva:'01476750169',comm_contatti:'Tel. 0341 422461 · cebdibonacina@gmail.com',
        lordo:'1.300,00',acconto:50,tariffa:'35,00',ritenuta:true,rit:20,bollo:'Committente',pagamento:'bonifico bancario',
        giorni:15,revisioni:2,garanzia:60,
        assist:true,canone:'25,00',durata:12,oreAssist:'1 ora',preavviso:30,
        dominio:'circa 10–20 € all\'anno',hosting:'da 0 € (piano gratuito) a circa 60 € all\'anno, secondo il servizio scelto',
        luogo:'Calolziocorte',foro:'Lecco'
      },
      titolo:'Contratto per la realizzazione di un sito web',
      sottotitolo:'Prestazione d\'opera occasionale, articoli 2222 e seguenti del Codice civile',
      breve:breve(),
      approva:approva(),
      articoli:articoli().map(function(a){return {id:a.id,t:a.t,b:a.b}}),
      allegato:'Allegato A: preventivo n. '+new Date().getFullYear()+'-001, firmato dalle parti.',
      firme:{prestatore:null,committente:null,approvazione:null}
    };
  }

  var S=J.merge(defaults(),store.load()||{});

  // ---------- calcoli ----------
  var MONEY={lordo:1,tariffa:1,canone:1,ritenutaImp:1,netto:1,accontoLordo:1,saldoLordo:1,accontoNetto:1,saldoNetto:1,canoneTot:1};
  var PCT={acconto:1,rit:1,saldoPct:1};
  function calc(){
    var f=S.f,l=J.num(f.lordo),r=f.ritenuta?J.num(f.rit)/100:0,a=Math.min(100,Math.max(0,J.num(f.acconto)))/100;
    var aL=J.round(l*a),sL=J.round(l-aL);
    var v={};
    v.ritenutaImp=J.round(l*r);v.netto=J.round(l-v.ritenutaImp);
    v.accontoLordo=aL;v.saldoLordo=sL;
    v.accontoNetto=J.round(aL-aL*r);v.saldoNetto=J.round(sL-sL*r);
    v.saldoPct=100-a*100;
    v.canoneTot=J.round(J.num(f.canone)*J.num(f.durata));
    v.canoneNettoMese=J.round(J.num(f.canone)*(1-r));
    return v;
  }
  function value(k,v){
    var raw=(k in v)?v[k]:S.f[k];
    if(raw===''||raw==null) return '';
    if(k==='data') return J.dataLunga(raw);
    if(MONEY[k]) return J.eur(typeof raw==='number'?raw:J.num(raw));
    if(PCT[k]) return J.pct(J.num(raw));
    return String(raw);
  }
  function cond(c){var neg=c.charAt(0)==='!',k=neg?c.slice(1):c;return neg?!S.f[k]:!!S.f[k]}

  // ---------- articoli ----------
  var ICON={
    up:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m18 15-6-6-6 6"/></svg>',
    down:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>',
    del:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6"/></svg>'
  };
  function renderArticoli(){
    $('#articoli').innerHTML=S.articoli.map(function(a,i){
      return '<section class="art" data-i="'+i+'" data-id="'+J.esc(a.id)+'">'+
        '<h3><span class="n">Art. '+(i+1)+'</span><span class="tt" contenteditable data-ph="Titolo dell\'articolo">'+J.esc(a.t)+'</span></h3>'+
        '<div class="ab" contenteditable data-ph="Testo dell\'articolo">'+a.b+'</div>'+
        '<div class="art-ctl no-print">'+
          '<button class="mini" type="button" data-a="up" aria-label="Sposta su l\'articolo '+(i+1)+'" title="Sposta su">'+ICON.up+'</button>'+
          '<button class="mini" type="button" data-a="down" aria-label="Sposta giù l\'articolo '+(i+1)+'" title="Sposta giù">'+ICON.down+'</button>'+
          '<button class="mini del" type="button" data-a="del" aria-label="Elimina l\'articolo '+(i+1)+'" title="Elimina">'+ICON.del+'</button>'+
        '</div></section>';
    }).join('');
    refresh();
  }
  $('#articoli').addEventListener('input',function(e){
    var art=e.target.closest('.art');if(!art) return;
    var a=S.articoli[+art.dataset.i];
    if(e.target.classList.contains('tt')) a.t=e.target.innerText.replace(/\n/g,' ').trim();
    if(e.target.classList.contains('ab')) a.b=e.target.innerHTML;
    store.save(S);
  });
  $('#articoli').addEventListener('click',function(e){
    var b=e.target.closest('[data-a]');if(!b) return;
    var i=+b.closest('.art').dataset.i,A=S.articoli;
    if(b.dataset.a==='up'&&i>0) A.splice(i-1,0,A.splice(i,1)[0]);
    else if(b.dataset.a==='down'&&i<A.length-1) A.splice(i+1,0,A.splice(i,1)[0]);
    else if(b.dataset.a==='del'){
      if(!confirm('Eliminare l\'articolo "'+A[i].t+'"? I rimandi a questo articolo nel testo resteranno con un punto di domanda.')) return;
      A.splice(i,1);
    }
    renderArticoli();store.save(S);
  });
  $('#add-art').addEventListener('click',function(){
    S.articoli.push({id:'a'+Date.now().toString(36),t:'',b:''});
    renderArticoli();store.save(S);
    $('#articoli .art:last-child .tt').focus();
  });

  // ---------- testi liberi (titolo, riepilogo, approvazione, allegato) ----------
  function bindTesti(){
    $$('[data-bind]').forEach(function(el){el.innerText=S[el.dataset.bind]||'';J.markEmpty(el)});
    $('#breve').innerHTML=S.breve;$('#breve').contentEditable=true;
    $('#approva').innerHTML=S.approva;$('#approva').contentEditable=true;
  }
  document.addEventListener('input',function(e){
    var el=e.target.closest&&e.target.closest('[data-bind]');
    if(el){S[el.dataset.bind]=el.innerText.replace(/\n$/,'');J.markEmpty(el);store.save(S)}
  });
  $('#breve').addEventListener('input',function(){S.breve=this.innerHTML;store.save(S)});
  $('#approva').addEventListener('input',function(){S.approva=this.innerHTML;store.save(S)});

  // ---------- tabella dei costi ----------
  function tabella(v){
    var f=S.f,rows=[];
    function row(k,val,cls,txt){rows.push('<tr'+(cls?' class="'+cls+'"':'')+'><th scope="row">'+k+'</th><td'+(txt?' class="t"':'')+'>'+val+'</td></tr>')}
    row('Compenso lordo per il sito',J.eur(J.num(f.lordo)));
    row('IVA','Non applicata, prestazione occasionale','','t');
    if(f.ritenuta){
      row('Ritenuta d\'acconto '+J.pct(J.num(f.rit))+', versata dal Committente allo Stato','<span class="meno">− '+J.eur(v.ritenutaImp)+'</span>');
      row('Netto pagato al Prestatore',J.eur(v.netto),'forte');
    } else row('Totale da pagare al Prestatore',J.eur(J.num(f.lordo)),'forte');
    row('Acconto alla firma ('+J.pct(J.num(f.acconto))+')',J.eur(v.accontoLordo)+(f.ritenuta?' lordi · '+J.eur(v.accontoNetto)+' netti':''));
    row('Saldo alla consegna ('+J.pct(v.saldoPct)+')',J.eur(v.saldoLordo)+(f.ritenuta?' lordi · '+J.eur(v.saldoNetto)+' netti':''));
    if(f.assist) row('Assistenza: '+J.eur(J.num(f.canone))+' al mese per '+f.durata+' mesi (facoltativa, senza rinnovo automatico)',J.eur(v.canoneTot)+' lordi'+(f.ritenuta?' · '+J.eur(v.canoneNettoMese)+' netti al mese':''));
    row('Lavoro extra, solo se richiesto per iscritto',J.eur(J.num(f.tariffa))+' all\'ora');
    row('Dominio, pagato al fornitore',J.esc(f.dominio||'da definire'),'','t');
    row('Hosting, pagato al fornitore',J.esc(f.hosting||'da definire'),'','t');
    row('Marca da bollo sulle ricevute sopra 77,47 €','2,00 € a carico del '+J.esc(f.bollo),'','t');
    $('#soldi tbody').innerHTML=rows.join('');
  }

  // ---------- aggiornamento di tutto il documento ----------
  function refresh(){
    var v=calc();
    $$('.f[data-f]').forEach(function(el){
      var t=value(el.dataset.f,v);
      el.textContent=t;
      el.classList.toggle('vuoto',!t);
      if(!t&&!el.dataset.ph) el.dataset.ph='da compilare';
    });
    $$('[data-if]').forEach(function(el){el.hidden=!cond(el.dataset.if)});
    var pos={};S.articoli.forEach(function(a,i){pos[a.id]=i+1});
    $$('.ref[data-ref]').forEach(function(el){el.textContent=pos[el.dataset.ref]||'?'});
    tabella(v);
  }

  // ---------- pannello ----------
  function bindPannello(){
    $$('[data-k]').forEach(function(el){
      var v=S.f[el.dataset.k];
      if(el.type==='checkbox') el.checked=!!v; else el.value=v==null?'':v;
    });
  }
  $('.panel').addEventListener('input',function(e){
    var k=e.target.dataset.k;if(!k) return;
    S.f[k]=e.target.type==='checkbox'?e.target.checked:e.target.value;
    refresh();store.save(S);
  });
  $('.panel').addEventListener('change',function(e){
    if(e.target.dataset.type!=='money') return;
    S.f[e.target.dataset.k]=e.target.value=J.fmtNum(J.num(e.target.value));
    refresh();store.save(S);
  });

  // ---------- firme ----------
  var pads=[];
  $$('.sign').forEach(function(box){
    var k=box.dataset.sign;
    pads.push(J.signature(box,function(){return S.firme[k]},function(v){S.firme[k]=v;store.save(S)}));
  });

  // ---------- barra ----------
  $('#btn-pdf').addEventListener('click',function(){J.pdf('Contratto '+(S.f.num||'')+' '+(S.f.comm_nome||''))});
  $('#btn-save').addEventListener('click',function(){J.saveFile(S,'contratto-'+(S.f.num||'senza-numero'));J.say('File salvato: lo riapre con "Apri file"')});
  $('#btn-open').addEventListener('click',function(){J.openFile(function(d){S=J.merge(defaults(),d);all();store.save(S);J.say('Contratto aperto')})});
  $('#btn-reset').addEventListener('click',function(){
    if(!confirm('Ripristinare il testo del modello? Titoli, riepilogo e articoli tornano come all\'inizio. I dati del pannello e le firme restano.')) return;
    var d=defaults();
    S.titolo=d.titolo;S.sottotitolo=d.sottotitolo;S.breve=d.breve;S.approva=d.approva;S.articoli=d.articoli;S.allegato=d.allegato;
    all();store.save(S);J.say('Testo del modello ripristinato');
  });

  function all(){bindTesti();bindPannello();renderArticoli();pads.forEach(function(p){p.size()})}
  all();
  if(store.has()) $('#saved').textContent='Salvato';
})();
