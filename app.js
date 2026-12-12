(()=>{
 const screens=[...document.querySelectorAll('.screen')],navs=[...document.querySelectorAll('.nav')];
 function show(id){screens.forEach(s=>s.classList.toggle('active',s.id===id));navs.forEach(n=>n.classList.toggle('active',n.dataset.show===id));window.scrollTo({top:0,behavior:'smooth'});}
 document.querySelectorAll('[data-show]').forEach(b=>b.addEventListener('click',()=>show(b.dataset.show)));
 const request=document.querySelector('#request'),error=document.querySelector('#error'),analyze=document.querySelector('#analyze');
 const needTitle=document.querySelector('#analysis .accent h2');
 const stats=document.querySelector('#analysis .stats');
 const missingList=document.querySelector('#analysis ul');
 const reply=document.querySelector('#reply');
 function renderAnalysis(data){
   needTitle.textContent=data.summary||'Demande client analysée';
   stats.innerHTML='';
   (data.tasks||[]).slice(0,4).forEach(task=>{const d=document.createElement('div');const b=document.createElement('b');b.textContent='✓';const s=document.createElement('small');s.textContent=task;d.append(b,s);stats.appendChild(d);});
   if(!stats.children.length){const d=document.createElement('div');d.innerHTML='<b>✓</b><small>Demande analysée</small>';stats.appendChild(d);}
   missingList.innerHTML='';
   (data.missing_information||[]).forEach(item=>{const li=document.createElement('li');li.textContent=item;missingList.appendChild(li);});
   if(!missingList.children.length){const li=document.createElement('li');li.textContent='Aucune information manquante évidente. Vérifiez néanmoins les éléments techniques sur place.';missingList.appendChild(li);}
   reply.value=data.reply||'Merci pour votre demande. Je reviens vers vous après vérification des éléments techniques.';
 }
 analyze.addEventListener('click',async()=>{
   const message=request.value.trim();
   if(!message){error.textContent='Ajoutez une demande client avant de continuer.';return;}
   error.textContent=''; analyze.disabled=true; const old=analyze.textContent; analyze.textContent='Analyse en cours…';
   try{
     const res=await fetch('/api/analyze',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({message})});
     const data=await res.json();
     if(!res.ok) throw new Error(data.error||'Analyse indisponible');
     renderAnalysis(data); show('analysis');
   }catch(e){error.textContent=e.message||'Impossible de lancer l’analyse. Réessayez.';}
   finally{analyze.disabled=false;analyze.textContent=old;}
 });
 const prices=[...document.querySelectorAll('.price')],total=document.querySelector('#total');
 function calc(){let s=0;prices.forEach(p=>{const v=Number(p.value);if(Number.isFinite(v)&&v>0)s+=Math.min(v,100000)});total.textContent=s.toLocaleString('fr-FR',{minimumFractionDigits:2,maximumFractionDigits:2})+' €';}
 prices.forEach(p=>p.addEventListener('input',calc));
 document.querySelector('#save').addEventListener('click',()=>document.querySelector('#saved').textContent='✓ Brouillon enregistré dans cette démo');
 async function copy(text,btn){try{await navigator.clipboard.writeText(text);const old=btn.textContent;btn.textContent='Copié ✓';setTimeout(()=>btn.textContent=old,1200)}catch(e){btn.textContent='Copie indisponible';}}
 document.querySelector('#copyReply').addEventListener('click',e=>copy(reply.value,e.currentTarget));
 document.querySelector('#copyFollow').addEventListener('click',e=>copy('Bonjour, je me permets de revenir vers vous concernant le devis transmis. N’hésitez pas à me contacter si vous avez une question.',e.currentTarget));
})();
