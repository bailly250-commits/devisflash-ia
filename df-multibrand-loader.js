/* Charge les donnees multi-marques puis connecte la recherche exacte. */
(function(){
 const files=['df-multibrand-data.js','df-multibrand-connector.js'];let i=0;
 function next(){if(i>=files.length)return;const s=document.createElement('script');s.src=files[i++];s.onload=next;s.onerror=next;document.head.appendChild(s)}next();
})();
