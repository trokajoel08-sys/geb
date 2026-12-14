/* JU HUB · funzioni comuni ai documenti (preventivo, contratto) */
(function(){
  var JU={};

  JU.$=function(s,r){return (r||document).querySelector(s)};
  JU.$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
  JU.esc=function(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};

  // Importi: un solo formato, 1.234,50 €
  JU.round=function(n){return Math.round(n*100)/100};
  JU.num=function(v){
    var t=String(v==null?'':v).trim().replace(/\s|€/g,'');
    if(t.indexOf(',')>-1) t=t.replace(/\./g,'').replace(',','.');
    var n=parseFloat(t);return isFinite(n)?n:0;
  };
  JU.fmtNum=function(n){
    var neg=n<0,a=Math.abs(JU.round(n)).toFixed(2).split('.');
    return (neg?'−':'')+a[0].replace(/\B(?=(\d{3})+(?!\d))/g,'.')+','+a[1];
  };
  JU.eur=function(n){return JU.fmtNum(n)+' €'};
  JU.pct=function(n){return String(JU.round(n)).replace('.',',')+'%'};
  JU.dataLunga=function(iso){var d=iso?new Date(iso+'T12:00:00'):null;return d&&!isNaN(d)?d.toLocaleDateString('it-IT',{day:'numeric',month:'long',year:'numeric'}):''};
  JU.dataBreve=function(iso){var d=iso?new Date(iso+'T12:00:00'):null;return d&&!isNaN(d)?d.toLocaleDateString('it-IT',{day:'2-digit',month:'2-digit',year:'numeric'}):''};
  JU.oggi=function(){var d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};

  // Avvisi brevi
  var toastT;
  JU.say=function(t){
    var el=JU.$('#toast');if(!el) return;
    el.textContent=t;el.classList.add('on');clearTimeout(toastT);
    toastT=setTimeout(function(){el.classList.remove('on')},2400);
  };

  // Unione profonda: i dati salvati sopra il modello
  JU.merge=function merge(base,over){
    for(var k in over){
      if(over[k]&&typeof over[k]==='object'&&!Array.isArray(over[k])&&base[k]&&typeof base[k]==='object'&&!Array.isArray(base[k])) merge(base[k],over[k]);
      else base[k]=over[k];
    }
    return base;
  };

  // Salvataggio automatico nel browser
  JU.store=function(key){
    var t;
    return {
      load:function(){try{return JSON.parse(localStorage.getItem(key))}catch(e){return null}},
      has:function(){try{return !!localStorage.getItem(key)}catch(e){return false}},
      save:function(data){
        var s=JU.$('#saved');if(s) s.textContent='…';
        clearTimeout(t);
        t=setTimeout(function(){
          try{localStorage.setItem(key,JSON.stringify(data));if(s) s.textContent='Salvato'}
          catch(e){if(s) s.textContent='Non salvato';JU.say('Memoria del browser piena: usa "Salva file" e togli le immagini caricate')}
        },300);
      }
    };
  };

  // Testo vuoto: nascosto nel PDF
  JU.markEmpty=function(el){
    if(!el||el.tagName==='INPUT') return;
    var empty=!el.innerText.trim();
    el.classList.toggle('is-empty',empty);
    var blk=el.closest('[data-hide-empty]');if(blk) blk.classList.toggle('is-empty',empty);
  };

  // Incolla solo testo semplice nei campi modificabili
  document.addEventListener('paste',function(e){
    var el=e.target.closest&&e.target.closest('[contenteditable]');
    if(!el) return;
    e.preventDefault();
    var t=(e.clipboardData||window.clipboardData).getData('text/plain');
    document.execCommand('insertText',false,t);
  });

  // Immagini (logo, firme): ridotte prima di salvarle
  JU.shrink=function(file,max,cb){
    var r=new FileReader();
    r.onload=function(){
      var img=new Image();
      img.onload=function(){
        var s=Math.min(1,max/Math.max(img.width,img.height)),c=document.createElement('canvas');
        c.width=Math.round(img.width*s);c.height=Math.round(img.height*s);
        c.getContext('2d').drawImage(img,0,0,c.width,c.height);
        cb(c.toDataURL('image/png'));
      };
      img.src=r.result;
    };
    r.readAsDataURL(file);
  };

  // Firma con mouse o dito. get() restituisce l'immagine salvata, set(dataURL|null) la salva.
  var picker=null;
  JU.signature=function(box,get,set){
    var canvas=JU.$('canvas',box),hint=JU.$('.pad-hint',box),sig=JU.$('.sig-img',box),ctx=canvas.getContext('2d');
    var drawing=false,last=null;
    function paint(){
      var r=canvas.getBoundingClientRect();
      ctx.clearRect(0,0,r.width,r.height);
      var v=get();
      hint.style.display=v?'none':'';
      sig.hidden=!v;if(v) sig.src=v;else sig.removeAttribute('src');
      if(!v) return;
      var img=new Image();
      img.onload=function(){
        var s=Math.min(r.width/img.width,r.height/img.height),w=img.width*s,h=img.height*s;
        ctx.drawImage(img,0,(r.height-h)/2,w,h);
      };
      img.src=v;
    }
    function size(){
      var r=canvas.getBoundingClientRect(),dpr=Math.max(2,window.devicePixelRatio||1);
      if(!r.width) return;
      canvas.width=Math.round(r.width*dpr);canvas.height=Math.round(r.height*dpr);
      ctx.setTransform(dpr,0,0,dpr,0,0);
      ctx.lineWidth=2;ctx.lineCap='round';ctx.lineJoin='round';ctx.strokeStyle='#16140F';ctx.fillStyle='#16140F';
      paint();
    }
    function pos(e){var r=canvas.getBoundingClientRect();return {x:e.clientX-r.left,y:e.clientY-r.top}}
    canvas.addEventListener('pointerdown',function(e){
      drawing=true;last=pos(e);canvas.setPointerCapture(e.pointerId);hint.style.display='none';
      ctx.beginPath();ctx.arc(last.x,last.y,1,0,Math.PI*2);ctx.fill();
    });
    canvas.addEventListener('pointermove',function(e){
      if(!drawing) return;
      var p=pos(e);ctx.beginPath();ctx.moveTo(last.x,last.y);ctx.lineTo(p.x,p.y);ctx.stroke();last=p;
    });
    function end(){
      if(!drawing) return;drawing=false;
      var v=canvas.toDataURL('image/png');set(v);sig.src=v;sig.hidden=false;
    }
    canvas.addEventListener('pointerup',end);canvas.addEventListener('pointercancel',end);
    box.addEventListener('click',function(e){
      var b=e.target.closest('[data-act]');if(!b) return;
      if(b.dataset.act==='clear'){set(null);paint()}
      if(b.dataset.act==='upload'){
        if(!picker){picker=document.createElement('input');picker.type='file';picker.accept='image/*';picker.className='sr';picker.tabIndex=-1;document.body.appendChild(picker)}
        picker.onchange=function(){var f=picker.files[0];if(!f) return;JU.shrink(f,800,function(d){set(d);paint()});picker.value=''};
        picker.click();
      }
    });
    var rT;window.addEventListener('resize',function(){clearTimeout(rT);rT=setTimeout(size,150)});
    size();
    return {size:size,paint:paint};
  };

  // File .json da salvare e riaprire
  JU.saveFile=function(data,name){
    var blob=new Blob([JSON.stringify(data,null,2)],{type:'application/json'});
    var a=document.createElement('a');
    a.href=URL.createObjectURL(blob);a.download=name.replace(/[^\w.-]+/g,'-')+'.json';
    document.body.appendChild(a);a.click();a.remove();
    setTimeout(function(){URL.revokeObjectURL(a.href)},1000);
  };
  JU.openFile=function(cb){
    var i=document.createElement('input');i.type='file';i.accept='.json,application/json';
    i.onchange=function(){
      var f=i.files[0];if(!f) return;
      var r=new FileReader();
      r.onload=function(){try{cb(JSON.parse(r.result))}catch(e){JU.say('Questo file non si può aprire: non è un documento salvato da qui')}};
      r.readAsText(f);
    };
    i.click();
  };

  // PDF: stampa del browser, con il nome del file già pronto
  JU.pdf=function(name){
    if(document.activeElement) document.activeElement.blur();
    var old=document.title;
    document.title=name.replace(/[\\/:*?"<>|]+/g,'').trim();
    window.print();
    setTimeout(function(){document.title=old},500);
  };

  window.JU=JU;
})();
