/* DevisFlash - connecteur moteur multi-marques */
(function(){
 function norm(v){return String(v||'').trim().toUpperCase().replace(/[\s_]+/g,' ')}
 function esc(s){return String(s||'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
 function searchExact(q){const db=window.DF_MULTI_BRAND_DATA;if(!db||!Array.isArray(db.products))return[];const n=norm(q);return db.products.filter(p=>norm(p.ref)===n)}
 function renderProduct(p){const compat=(p.compatibility||[]).length?'<p><strong>Compatibles :</strong> '+esc(p.compatibility.join(' · '))+'</p>':(p.compatibilityNote?'<p><strong>Compatibilité :</strong> '+esc(p.compatibilityNote)+'</p>':'');return '<article class="df-product"><div><b>'+esc(p.brand)+' · '+esc(p.ref)+'</b><small>'+esc(p.family||p.type||'Produit constructeur')+'</small></div><p>'+esc(p.name||'')+'</p><p>'+esc((p.features||[]).join(' · '))+'</p>'+compat+'<label><input type="checkbox" class="df-pick-multi" checked> Ajouter à la proposition</label></article>'}
 function attach(){
  const btn=document.querySelector('#dfFastSearch'),field=document.querySelector('#dfRef'),out=document.querySelector('#dfFastResults');
  if(!btn||!field||!out||btn.dataset.multibrand==='1')return;
  btn.dataset.multibrand='1';
  btn.addEventListener('click',function(e){
   if(document.querySelector('#dfFastRef')?.hidden!==false)return;
   const q=field.value.trim();if(!q)return;
   const rows=searchExact(q);
   if(!rows.length)return; // laisse le moteur existant afficher son message si absent
   e.stopImmediatePropagation();e.preventDefault();
   out.innerHTML=rows.map(renderProduct).join('')+'<div class="df-actions"><button type="button" id="dfMultiQuote" class="secondary">Ajouter au devis</button></div>';
   document.querySelector('#dfMultiQuote')?.addEventListener('click',()=>{const box=document.querySelector('#quoteItems');if(box){rows.forEach(p=>{const row=document.createElement('div');row.className='quote-item';row.innerHTML='<input class="desc" aria-label="Prestation"><input class="price" type="number" min="0" step="0.01" placeholder="0,00" aria-label="Prix"><button type="button" class="remove-item">×</button>';row.querySelector('.desc').value=p.brand+' - '+p.ref+' - '+p.name;row.querySelector('.remove-item').onclick=()=>row.remove();box.appendChild(row)})}document.querySelector('[data-show="quote"]')?.click()});
  },true);
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>setTimeout(attach,0));else setTimeout(attach,0);
})();
