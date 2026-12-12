(()=>{
 const screens=[...document.querySelectorAll('.screen')],navs=[...document.querySelectorAll('.nav')];
 function show(id){screens.forEach(s=>s.classList.toggle('active',s.id===id));navs.forEach(n=>n.classList.toggle('active',n.dataset.show===id));window.scrollTo({top:0,behavior:'smooth'});}
 document.querySelectorAll('[data-show]').forEach(b=>b.addEventListener('click',()=>show(b.dataset.show)));
 const request=document.querySelector('#request'),error=document.querySelector('#error');
 document.querySelector('#analyze').addEventListener('click',()=>{if(!request.value.trim()){error.textContent='Ajoutez une demande client avant de continuer.';return;}error.textContent='';show('analysis');});
 const prices=[...document.querySelectorAll('.price')],total=document.querySelector('#total');
 function calc(){let s=0;prices.forEach(p=>{const v=Number(p.value);if(Number.isFinite(v)&&v>0)s+=Math.min(v,100000)});total.textContent=s.toLocaleString('fr-FR',{minimumFractionDigits:2,maximumFractionDigits:2})+' €';}
 prices.forEach(p=>p.addEventListener('input',calc));
 document.querySelector('#save').addEventListener('click',()=>document.querySelector('#saved').textContent='✓ Brouillon enregistré dans cette démo');
 async function copy(text,btn){try{await navigator.clipboard.writeText(text);const old=btn.textContent;btn.textContent='Copié ✓';setTimeout(()=>btn.textContent=old,1200)}catch(e){btn.textContent='Copie indisponible';}}
 document.querySelector('#copyReply').addEventListener('click',e=>copy(document.querySelector('#reply').value,e.currentTarget));
 document.querySelector('#copyFollow').addEventListener('click',e=>copy('Bonjour, je me permets de revenir vers vous concernant le devis transmis. N’hésitez pas à me contacter si vous avez une question.',e.currentTarget));
})();
