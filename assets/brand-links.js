(()=>{
 const scene=document.querySelector('.hero'),wave=document.querySelector('.wave-world');
 const names=['Moskovskaya','Stolichnaya','Sibirskaya'];
 scene.querySelectorAll('.bottle').forEach((el,i)=>{
   const link=document.createElement('a');
   link.className='brand-route';link.setAttribute('aria-label',names[i]);
   const page=i===1?'stolichnaya':'brands';
   const hash=i===1?'':'#'+names[i].toLowerCase();
   link.href=page+'.html'+hash;
   link.dataset.hrefEn=page+'-en.html'+hash;
   el.append(link);
 });
 scene.addEventListener('pointermove',e=>{
   if(e.pointerType==='mouse'&&!document.body.classList.contains('motion-paused'))wave.style.setProperty('--depth',8*(.5-e.clientX/innerWidth)+'px');
 });
 scene.addEventListener('pointerleave',()=>wave.style.removeProperty('--depth'));
})();
