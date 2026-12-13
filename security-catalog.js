window.DF_SECURITY_CATALOG={updated:"2026-12-12",policy:"Constructeur officiel uniquement; nouveaux/actuels prioritaires; fin de vie exclue des choix courants",brands:{Ajax:{video:{label:"Ajax vidéo",ranges:["Baseline","Superior"],cameraFamilies:["BulletCam HLVF","DomeCam HLVF","TurretCam HLVF","Superior BulletCam HLVF","Superior DomeCam HLVF","Superior TurretCam HLVF"],nvrFamilies:["NVR H2D","Superior NVR H2D AI"],features:["IA objets","Personnes","Véhicules","Animaux selon modèle","Éclairage hybride","PoE selon modèle"],accessories:["JunctionBox compatible selon caméra","Support/montage selon fiche constructeur","Stockage selon modèle"],status:"Actuel / nouveau selon référence"},alarm:{label:"Ajax intrusion",ranges:["Baseline Jeweller","Superior Jeweller/Fibra","Hybrid"],hubFamilies:["Hub 2","Hub 2 Plus","Superior Hub G3","Superior Hub Hybrid","Superior Hub Hybrid 2","Superior MegaHub"],detectors:["Ouverture","Mouvement","Mouvement + photo","Bris de glace","Rideau / périmétrique selon gamme"],accessories:["Clavier","Sirène intérieure","Sirène extérieure","Répéteur"]}},Hikvision:{video:{label:"Hikvision vidéo",ranges:["Pro AcuSense","Pro ColorVu","DeepinView","Wi-Fi / SolarVu"],features:["AcuSense","Personnes","Véhicules","ColorVu selon modèle","AI-ISP selon modèle"],accessories:["Boîte de jonction Hikvision selon référence","Support mural/plafond selon référence"],status:"Actuel selon catalogue constructeur"},alarm:{label:"Hikvision intrusion",ranges:["AX PRO","AX HYBRID PRO G2"],detectors:["Contact magnétique","Contact choc magnétique","PIR","PIR rideau","Dual-Tech","PIR caméra","Bris de glace"],accessories:["Clavier","Sirène","Répéteur","Bouton urgence"]}},Dahua:{video:{label:"Dahua vidéo",ranges:["WizSense","WizMind","WITHS"],features:["SMD / IA selon gamme","Personnes","Véhicules","AcuPick selon modèle","WizColor selon modèle","Smart Dual Light selon modèle"],accessories:["PFA / boîte de jonction compatible selon Camera Accessories Selection","Support mural/plafond selon référence"],status:"Actuel selon catalogue constructeur"},alarm:{label:"Dahua AirShield",ranges:["AirShield"],hubFamilies:["ARC3800H-FW2","ARC3800H-W2"],detectors:["PIR","PIR-Cam","Triple-Tech","Entrées filaires via modules"],accessories:["Clavier","Sirène","Répéteur","Télécommande"]}},EZVIZ:{video:{label:"EZVIZ vidéo",ranges:["PoE","Wi-Fi","Batterie / solaire","Double / multi-objectif"],cameraFamilies:["H5 PoE","H8c Pro","H9c Dual","HB30 Dual","HB8 Lite"],features:["IA personne/véhicule selon modèle","Suivi intelligent selon modèle","Vision nocturne couleur selon modèle","Dissuasion active selon modèle"]},alarm:{label:"EZVIZ maison connectée",ranges:["A3-R200"],hubFamilies:["A3-R200"],detectors:["T2C ouverture/fermeture","T1C mouvement PIR"],accessories:["T9C sirène","T3C bouton"]}},Comelit:{video:{label:"Comelit vidéo",ranges:["Advance","NEXT IP","Wi-Fi"],features:["Analyse vidéo selon modèle","Personnes/véhicules selon modèle","Détection faciale selon modèle","PoE selon modèle"],accessories:["JBA compatible selon référence","Support WMA/CMA/PMA/AMA selon référence"],status:"Actuel si disponibilité constructeur; fin de stock exclu par défaut"},alarm:{label:"Comelit intrusion",ranges:["VEDO"],hubFamilies:["VEDO 34","VEDO 68","VEDO 200"],accessories:["Claviers VEDO","Lecteurs proximité","Badges","Modules"]}},Autre:{video:{label:"Autre / référence libre",ranges:["À définir"],features:[]},alarm:{label:"Autre / référence libre",ranges:["À définir"],features:[]}}}};
(function(){
  const $=s=>document.querySelector(s);
  function esc(s){return String(s||'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
  function catalogRows(){
    const C=window.DF_SECURITY_CATALOG?.brands||{}; const rows=[];
    Object.entries(C).forEach(([brand,b])=>['video','alarm'].forEach(kind=>{
      const x=b[kind]; if(!x)return;
      const families=[...(x.cameraFamilies||[]),...(x.nvrFamilies||[]),...(x.hubFamilies||[]),...(x.detectors||[]),...(x.ranges||[])];
      families.forEach(name=>rows.push({brand,kind,name,features:x.features||[],accessories:x.accessories||[],status:x.status||'À vérifier'}));
    })); return rows;
  }
  function addQuote(lines){
    const box=$('#quoteItems'); if(!box)return;
    lines.forEach(label=>{
      const row=document.createElement('div'); row.className='quote-item';
      row.innerHTML='<input class="desc" aria-label="Prestation"><input class="price" type="number" min="0" step="0.01" placeholder="0,00" aria-label="Prix"><button type="button" class="remove-item">×</button>';
      row.querySelector('.desc').value=label; row.querySelector('.remove-item').onclick=()=>row.remove(); box.appendChild(row);
    });
  }
  function buildUI(){
    const home=$('#home .card'); if(!home)return;
    const wrap=document.createElement('section'); wrap.className='df-fast card';
    wrap.innerHTML=`<p class="eyebrow">ACCÈS RAPIDE MATÉRIEL</p><h2>Trouvez sans chercher partout</h2>
    <div class="df-tabs"><button type="button" data-mode="need" class="active">Besoin client</button><button type="button" data-mode="range">Marque / gamme</button><button type="button" data-mode="ref">Référence exacte</button></div>
    <div id="dfFastNeed"><label>Décrivez le besoin<input id="dfNeed" placeholder="Ex. 6 caméras extérieures Ajax avec détection personne/véhicule"></label></div>
    <div id="dfFastRange" hidden><label>Marque ou gamme<input id="dfRange" placeholder="Ex. Ajax Superior, Hikvision AcuSense…"></label></div>
    <div id="dfFastRef" hidden><label>Référence constructeur exacte<input id="dfRef" autocapitalize="characters" placeholder="Ex. DS-2CD2T43G2-2LI"></label></div>
    <button id="dfFastSearch" type="button" class="primary wide">Rechercher</button><div id="dfFastResults" class="df-fast-results" aria-live="polite"></div>`;
    home.parentNode.insertBefore(wrap,home);
    let mode='need';
    wrap.querySelectorAll('.df-tabs button').forEach(b=>b.onclick=()=>{mode=b.dataset.mode;wrap.querySelectorAll('.df-tabs button').forEach(x=>x.classList.toggle('active',x===b));$('#dfFastNeed').hidden=mode!=='need';$('#dfFastRange').hidden=mode!=='range';$('#dfFastRef').hidden=mode!=='ref';});
    $('#dfFastSearch').onclick=()=>{
      const q=(mode==='ref'?$('#dfRef').value:mode==='range'?$('#dfRange').value:$('#dfNeed').value).trim(); const out=$('#dfFastResults');
      if(!q){out.innerHTML='<p class="error">Saisissez une demande, une gamme ou une référence.</p>';return;}
      const norm=s=>String(s).toLowerCase().replace(/[^a-z0-9]/g,''); const nq=norm(q); let rows=catalogRows();
      if(mode==='ref') rows=rows.filter(r=>norm(r.name)===nq||norm(r.name).includes(nq)||nq.includes(norm(r.name)));
      else rows=rows.filter(r=>norm(r.brand+' '+r.name+' '+r.features.join(' ')).includes(nq)||q.toLowerCase().split(/\s+/).some(w=>w.length>3&&norm(r.brand+' '+r.name+' '+r.features.join(' ')).includes(norm(w))));
      rows=rows.slice(0,8);
      if(!rows.length){out.innerHTML='<div class="compatibility-status">Aucune correspondance vérifiée dans le catalogue local. Ne pas substituer une référence au hasard. Utilisez le mode avancé ou vérifiez la fiche constructeur.</div>';return;}
      out.innerHTML=rows.map((r,i)=>`<article class="df-product"><div><b>${esc(r.brand)} · ${esc(r.name)}</b><small>${esc(r.kind==='video'?'Vidéo':'Alarme')} · ${esc(r.status)}</small></div><p>${esc(r.features.join(' · ')||'Caractéristiques à confirmer')}</p><p><strong>Associés :</strong> ${esc(r.accessories.join(' · ')||'À vérifier sur la fiche constructeur')}</p><label><input type="checkbox" class="df-pick" data-i="${i}" checked> Ajouter à la proposition</label></article>`).join('')+'<div class="df-actions"><button type="button" id="dfAccept" class="primary">Tout accepter</button><button type="button" id="dfToQuote" class="secondary">Ajouter au devis</button></div>';
      const chosen=()=>[...out.querySelectorAll('.df-pick:checked')].map(x=>rows[Number(x.dataset.i)]);
      $('#dfAccept').onclick=()=>out.querySelectorAll('.df-pick').forEach(x=>x.checked=true);
      $('#dfToQuote').onclick=()=>{const c=chosen(); const lines=[]; c.forEach(r=>{lines.push(r.brand+' - '+r.name); r.accessories.forEach(a=>lines.push(r.brand+' - '+a));}); addQuote([...new Set(lines)]); const qbtn=document.querySelector('[data-show="quote"]'); if(qbtn)qbtn.click();};
    };
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',buildUI);else buildUI();
})();
;(function(){
 const css='.df-fast{border:2px solid #facc15}.df-tabs{display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px;margin:10px 0 14px}.df-tabs button{border:1px solid #d1d5db;background:#fff;border-radius:10px;padding:10px 6px;font-weight:800}.df-tabs button.active{background:#111827;color:#fff}.df-fast input{width:100%;box-sizing:border-box}.df-product{border:1px solid #e5e7eb;border-radius:12px;padding:12px;margin-top:10px;background:#fff}.df-product small{display:block;color:#6b7280;margin-top:3px}.df-product p{margin:7px 0;font-size:13px}.df-actions{display:flex;gap:8px;margin-top:12px}.df-actions>*{flex:1}@media(max-width:520px){.df-tabs{grid-template-columns:1fr}.df-actions{flex-direction:column}}';
 const s=document.createElement('style');s.textContent=css;document.head.appendChild(s);
})();
