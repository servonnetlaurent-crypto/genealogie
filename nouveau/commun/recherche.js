{
// Recherche par nom, sans accents ni majuscules. La liste vient de noms.js.
const q=document.getElementById('q'),res=document.getElementById('res'),{racine,fin}=document.body.dataset;
const plat=t=>t.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
q.addEventListener('input',()=>{
 const mots=plat(q.value).split(/[\s-]+/).filter(Boolean);res.textContent='';if(!mots.length)return;
 const trouves=NOMS.filter(n=>mots.every(m=>plat(n[0]).includes(m)));
 for(const [nom,dates,adresse] of trouves.slice(0,12)){
  const li=document.createElement('li'),a=document.createElement('a'),s=document.createElement('span');
  a.href=racine+adresse+'/'+fin;a.textContent=nom;s.textContent=' '+dates;li.append(a,s);res.append(li)}
 if(trouves.length>12||!trouves.length){const li=document.createElement('li');li.textContent=trouves.length?`Et ${trouves.length-12} autres : précise le prénom.`:'Aucun nom trouvé.';res.append(li)}
});
q.addEventListener('keydown',e=>{if(e.key==='Enter')res.querySelector('a')?.click();if(e.key==='Escape'){q.value='';res.textContent=''}});
}
